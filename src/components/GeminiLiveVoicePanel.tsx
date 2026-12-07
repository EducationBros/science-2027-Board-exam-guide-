import React, { useEffect, useRef, useState } from 'react';
import { Mic, MicOff, PhoneCall, PhoneOff, Loader2, Volume2, Send, AlertTriangle } from 'lucide-react';
import { TutorContext } from './GeminiTutorDrawer';

interface GeminiLiveVoicePanelProps {
  context: TutorContext;
  initialPrompt?: string | null;
}

interface LiveTranscriptLine {
  id: string;
  speaker: 'You' | 'Gemini Live';
  text: string;
}

function float32ToPcm16Base64(float32: Float32Array): string {
  const buffer = new ArrayBuffer(float32.length * 2);
  const view = new DataView(buffer);
  for (let i = 0; i < float32.length; i++) {
    const s = Math.max(-1, Math.min(1, float32[i]));
    view.setInt16(i * 2, s < 0 ? s * 0x8000 : s * 0x7fff, true);
  }
  const bytes = new Uint8Array(buffer);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToFloat32Pcm(base64: string): Float32Array {
  const binary = atob(base64);
  const len = binary.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  const view = new DataView(bytes.buffer);
  const samples = new Float32Array(Math.floor(len / 2));
  for (let i = 0; i < samples.length; i++) {
    samples[i] = view.getInt16(i * 2, true) / 32768;
  }
  return samples;
}

export const GeminiLiveVoicePanel: React.FC<GeminiLiveVoicePanelProps> = ({
  context,
  initialPrompt,
}) => {
  const [status, setStatus] = useState<'idle' | 'connecting' | 'live' | 'error'>('idle');
  const [voiceName, setVoiceName] = useState<'Zephyr' | 'Kore' | 'Puck' | 'Charon'>('Zephyr');
  const [muted, setMuted] = useState(false);
  const [micAvailable, setMicAvailable] = useState(true);
  const [micNotice, setMicNotice] = useState<string | null>(null);
  const [micLevel, setMicLevel] = useState(0);
  const [typedTurn, setTypedTurn] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [transcripts, setTranscripts] = useState<LiveTranscriptLine[]>([]);

  const wsRef = useRef<WebSocket | null>(null);
  const inputCtxRef = useRef<AudioContext | null>(null);
  const outputCtxRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const activeSourcesRef = useRef<AudioBufferSourceNode[]>([]);
  const mutedRef = useRef<boolean>(false);

  useEffect(() => {
    mutedRef.current = muted;
  }, [muted]);

  // Push mid-session context updates if user navigates chapters while Live is active
  useEffect(() => {
    if (status === 'live' && wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ contextUpdate: context }));
    }
  }, [context, status]);

  const clearPlaybackQueue = () => {
    for (const src of activeSourcesRef.current) {
      try {
        src.stop();
      } catch {
        // ignore
      }
    }
    activeSourcesRef.current = [];
    if (outputCtxRef.current) {
      nextStartTimeRef.current = outputCtxRef.current.currentTime;
    } else {
      nextStartTimeRef.current = 0;
    }
  };

  const stopSession = () => {
    clearPlaybackQueue();
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (inputCtxRef.current) {
      void inputCtxRef.current.close();
      inputCtxRef.current = null;
    }
    if (outputCtxRef.current) {
      void outputCtxRef.current.close();
      outputCtxRef.current = null;
    }
    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch {
        // ignore
      }
      wsRef.current = null;
    }
    setMicLevel(0);
    setMicAvailable(true);
    setStatus('idle');
  };

  useEffect(() => {
    return () => {
      stopSession();
    };
  }, []);

  const scheduleAudioChunk = (base64Pcm: string) => {
    const outCtx = outputCtxRef.current;
    if (!outCtx) return;

    const floatSamples = base64ToFloat32Pcm(base64Pcm);
    if (floatSamples.length === 0) return;

    const audioBuffer = outCtx.createBuffer(1, floatSamples.length, 24000);
    audioBuffer.getChannelData(0).set(floatSamples);

    const source = outCtx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(outCtx.destination);

    const startTime = Math.max(outCtx.currentTime, nextStartTimeRef.current);
    source.start(startTime);
    nextStartTimeRef.current = startTime + audioBuffer.duration;

    activeSourcesRef.current.push(source);
    source.onended = () => {
      activeSourcesRef.current = activeSourcesRef.current.filter((s) => s !== source);
    };
  };

  const appendTranscript = (speaker: 'You' | 'Gemini Live', text: string) => {
    const clean = text.trim();
    if (!clean) return;
    setTranscripts((prev) => {
      const last = prev[prev.length - 1];
      if (last && last.speaker === speaker) {
        return [
          ...prev.slice(0, -1),
          { ...last, text: `${last.text} ${clean}`.trim() },
        ];
      }
      return [...prev, { id: `${Date.now()}-${Math.random()}`, speaker, text: clean }];
    });
  };

  const startLiveSession = async (autoPrompt?: string) => {
    if (status === 'connecting' || status === 'live') return;
    setErrorMsg(null);
    setMicNotice(null);
    setStatus('connecting');

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

      const outputCtx = new AudioCtx({ sampleRate: 24000 });
      if (outputCtx.state === 'suspended') {
        await outputCtx.resume();
      }
      outputCtxRef.current = outputCtx;
      nextStartTimeRef.current = outputCtx.currentTime;

      let stream: MediaStream | null = null;
      let inputCtx: AudioContext | null = null;

      if (navigator.mediaDevices && typeof navigator.mediaDevices.getUserMedia === 'function') {
        try {
          stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          streamRef.current = stream;
          inputCtx = new AudioCtx({ sampleRate: 16000 });
          if (inputCtx.state === 'suspended') {
            await inputCtx.resume();
          }
          inputCtxRef.current = inputCtx;
          setMicAvailable(true);
        } catch (micErr: unknown) {
          setMicAvailable(false);
          const micMsg = micErr instanceof Error ? micErr.message : 'Microphone access blocked.';
          setMicNotice(
            `Microphone unavailable (${micMsg}). Connected in Listen & Type mode—allow microphone access in browser settings or type below to talk with Gemini Live voice.`
          );
        }
      } else {
        setMicAvailable(false);
        setMicNotice(
          'Microphone API unavailable in this frame. Connected in Listen & Type mode—type below to hear Gemini Live voice responses.'
        );
      }

      const params = new URLSearchParams({
        voice: voiceName,
        activeView: context.activeView || 'notes',
      });
      if (context.chapterNumber) params.set('chapterNumber', String(context.chapterNumber));
      if (context.chapterTitle) params.set('chapterTitle', context.chapterTitle);
      if (context.chapterUnit) params.set('chapterUnit', context.chapterUnit);
      if (context.mockSubject) params.set('mockSubject', context.mockSubject);

      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const ws = new WebSocket(`${protocol}//${window.location.host}/live?${params.toString()}`);
      wsRef.current = ws;

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data) as {
            ready?: boolean;
            audio?: string;
            interrupted?: boolean;
            inputTranscript?: string;
            outputTranscript?: string;
            error?: string;
            closed?: boolean;
          };

          if (msg.ready) {
            setStatus('live');
            const starter =
              autoPrompt ||
              (context.chapterNumber
                ? `Greet me warmly and ask me a quick oral check-in question on Chapter ${context.chapterNumber}: ${context.chapterTitle}.`
                : 'Greet me warmly and ask which Class 10 Science Board topic or section I want to revise aloud.');
            ws.send(JSON.stringify({ text: starter }));
          }
          if (msg.audio) {
            scheduleAudioChunk(msg.audio);
          }
          if (msg.interrupted) {
            clearPlaybackQueue();
          }
          if (msg.inputTranscript) {
            appendTranscript('You', msg.inputTranscript);
          }
          if (msg.outputTranscript) {
            appendTranscript('Gemini Live', msg.outputTranscript);
          }
          if (msg.error) {
            setErrorMsg(msg.error);
            setStatus('error');
          }
          if (msg.closed) {
            stopSession();
          }
        } catch {
          // ignore malformed messages
        }
      };

      ws.onerror = () => {
        setErrorMsg('Live WebSocket connection error. Please try reconnecting.');
        setStatus('error');
      };

      ws.onclose = () => {
        if (wsRef.current === ws) {
          stopSession();
        }
      };

      if (stream && inputCtx) {
        const source = inputCtx.createMediaStreamSource(stream);
        const processor = inputCtx.createScriptProcessor(4096, 1, 1);
        processorRef.current = processor;

        processor.onaudioprocess = (e) => {
          if (mutedRef.current || ws.readyState !== WebSocket.OPEN) {
            setMicLevel(0);
            return;
          }
          const channel = e.inputBuffer.getChannelData(0);
          let sumSq = 0;
          for (let i = 0; i < channel.length; i++) {
            sumSq += channel[i] * channel[i];
          }
          const rms = Math.sqrt(sumSq / channel.length);
          setMicLevel(Math.min(100, Math.round(rms * 420)));

          const base64 = float32ToPcm16Base64(channel);
          ws.send(JSON.stringify({ audio: base64 }));
        };

        source.connect(processor);
        processor.connect(inputCtx.destination);
      }
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : 'Live voice session setup failed.';
      setErrorMsg(msg);
      stopSession();
      setStatus('error');
    }
  };

  const sendOralPrompt = (text: string) => {
    if (status === 'live' && wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ text }));
      appendTranscript('You', text);
    } else {
      void startLiveSession(text);
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Live Control Card */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-800 space-y-3 bg-slate-50/75 dark:bg-slate-900/75">
        <div className="flex items-center justify-between gap-2">
          <div className="space-y-0.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
              <Volume2 className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" />
              <span>Real-Time Gemini Live Voice</span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              Hands-free oral viva & instant doubt solving (16kHz mic · 24kHz voice).
            </p>
          </div>

          <select
            value={voiceName}
            disabled={status === 'live' || status === 'connecting'}
            onChange={(e) => setVoiceName(e.target.value as typeof voiceName)}
            className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-2 py-1 text-xs text-slate-900 dark:text-slate-100 disabled:opacity-50"
          >
            <option value="Zephyr">Zephyr</option>
            <option value="Kore">Kore</option>
            <option value="Puck">Puck</option>
            <option value="Charon">Charon</option>
          </select>
        </div>

        <div className="flex items-center gap-2">
          {status === 'live' ? (
            <>
              {micAvailable ? (
                <button
                  type="button"
                  onClick={() => setMuted((m) => !m)}
                  className={`flex-1 inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                    muted
                      ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40 text-amber-800 dark:text-amber-300'
                      : 'border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-100'
                  }`}
                >
                  {muted ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />}
                  <span>{muted ? 'Mic Muted' : 'Mic Active'}</span>
                </button>
              ) : (
                <div className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold border border-amber-400/70 bg-amber-50/75 dark:bg-amber-950/35 text-amber-800 dark:text-amber-300">
                  <MicOff className="w-3.5 h-3.5" />
                  <span>Listen & Type Mode</span>
                </div>
              )}
              <button
                type="button"
                onClick={stopSession}
                className="flex-1 inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold bg-rose-600 hover:bg-rose-700 text-white transition-colors cursor-pointer"
              >
                <PhoneOff className="w-3.5 h-3.5" />
                <span>End Voice</span>
              </button>
            </>
          ) : (
            <button
              type="button"
              disabled={status === 'connecting'}
              onClick={() => void startLiveSession(initialPrompt ?? undefined)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-sky-600 hover:bg-sky-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 transition-colors disabled:opacity-60 cursor-pointer"
            >
              {status === 'connecting' ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Connecting Live Voice...</span>
                </>
              ) : (
                <>
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Start Live Voice Conversation</span>
                </>
              )}
            </button>
          )}
        </div>

        {/* Mic Input Level Bar */}
        {status === 'live' && micAvailable && (
          <div className="space-y-1">
            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>Voice Input Level</span>
              <span className="font-mono tabular-nums">{muted ? 'Muted' : `${micLevel}%`}</span>
            </div>
            <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-emerald-500 transition-all duration-75"
                style={{ width: `${muted ? 0 : micLevel}%` }}
              />
            </div>
          </div>
        )}

        {micNotice && (
          <div className="rounded-lg border border-amber-300 dark:border-amber-600/60 bg-amber-50/90 dark:bg-amber-950/35 p-2.5 text-[11px] text-amber-900 dark:text-amber-200 flex items-start gap-2">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
            <span>{micNotice}</span>
          </div>
        )}

        {errorMsg && (
          <div className="rounded-lg border border-rose-300 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/40 p-2.5 text-xs text-rose-700 dark:text-rose-300">
            {errorMsg}
          </div>
        )}
      </div>

      {/* Live Speech Transcription Feed */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {transcripts.length === 0 ? (
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/60 p-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed space-y-2">
            <p className="font-semibold text-slate-900 dark:text-slate-100">
              Ready for Conversational Board Prep
            </p>
            <p>
              Tap “Start Live Voice Conversation” and speak naturally—ask for rapid oral quizzes, speak out your 3-mark answer for instant spoken feedback, or clarify tricky physics ray diagrams.
            </p>
          </div>
        ) : (
          transcripts.map((line) => (
            <div
              key={line.id}
              className={`flex ${line.speaker === 'You' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed ${
                  line.speaker === 'You'
                    ? 'bg-sky-600 dark:bg-cyan-500 text-white dark:text-slate-950 font-medium'
                    : 'bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100'
                }`}
              >
                <div className="text-[10px] opacity-75 font-semibold mb-0.5">{line.speaker}</div>
                {line.text}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Quick Oral Starters & Typed Turn Input */}
      <div className="p-3.5 border-t border-slate-200 dark:border-slate-800 space-y-2.5">
        <div className="flex flex-wrap gap-1.5">
          {[
            'Quiz me orally with 3 rapid-fire questions',
            'Walk me through a 5-mark Board answer structure',
            'Test me on NCERT colour changes & equations',
          ].map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => sendOralPrompt(q)}
              className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:border-sky-400 dark:hover:border-cyan-500 text-[11px] font-medium text-slate-700 dark:text-slate-200 transition-colors cursor-pointer"
            >
              {q}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            const trimmed = typedTurn.trim();
            if (!trimmed) return;
            setTypedTurn('');
            sendOralPrompt(trimmed);
          }}
          className="flex items-center gap-2"
        >
          <input
            type="text"
            value={typedTurn}
            onChange={(e) => setTypedTurn(e.target.value)}
            placeholder={
              micAvailable
                ? 'Or type a formula / answer for Gemini Live to read aloud...'
                : 'Type your answer or question to hear Gemini Live respond...'
            }
            className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
          <button
            type="submit"
            disabled={!typedTurn.trim()}
            className="p-2 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 disabled:opacity-50 transition-colors cursor-pointer"
            aria-label="Send to Live Voice"
          >
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
