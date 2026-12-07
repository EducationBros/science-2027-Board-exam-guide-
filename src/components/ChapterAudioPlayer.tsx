import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Volume2,
  Play,
  Pause,
  Sparkles,
  Music,
  FileText,
  ChevronDown,
  ChevronUp,
  Loader2,
  Download,
} from 'lucide-react';
import { ChapterData } from '../types/curriculum';
import { ambientEngine, SoundscapePreset } from '../utils/ambientAudio';

interface ChapterAudioPlayerProps {
  chapter: ChapterData;
}

type VoiceOption = 'Kore' | 'Puck' | 'Charon' | 'Zephyr';
type NarrationScope = 'full-notes' | 'quick-recap';

function cleanForSpeech(text: string): string {
  return text
    .replace(/→/g, ' produces ')
    .replace(/⇌/g, ' is in equilibrium with ')
    .replace(/↓/g, ' precipitate ')
    .replace(/↑/g, ' gas evolved ')
    .replace(/—Δ→/g, ' on heating yields ')
    .replace(/—elec→/g, ' on electrolysis yields ')
    .replace(/—conc\. H₂SO₄, 443K→/g, ' with concentrated sulphuric acid at 443 Kelvin yields ')
    .replace(/—Sunlight\/Chlorophyll→/g, ' in sunlight and chlorophyll yields ')
    .replace(/H₂O/g, 'water')
    .replace(/CO₂/g, 'carbon dioxide')
    .replace(/H₂/g, 'hydrogen')
    .replace(/O₂/g, 'oxygen')
    .replace(/O₃/g, 'ozone')
    .replace(/Cl₂/g, 'chlorine')
    .replace(/NO₂/g, 'nitrogen dioxide')
    .replace(/SO₂/g, 'sulphur dioxide')
    .replace(/SO₃/g, 'sulphur trioxide')
    .replace(/NaOH/g, 'sodium hydroxide')
    .replace(/NaCl/g, 'sodium chloride')
    .replace(/CaCO₃/g, 'calcium carbonate')
    .replace(/Ca\(OH\)₂/g, 'calcium hydroxide')
    .replace(/HCl/g, 'hydrochloric acid')
    .replace(/H₂SO₄/g, 'sulphuric acid')
    .replace(/CuSO₄/g, 'copper sulphate')
    .replace(/FeSO₄/g, 'ferrous sulphate')
    .replace(/Al₂O₃/g, 'aluminium oxide')
    .replace(/Fe₂O₃/g, 'ferric oxide')
    .replace(/\|/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

function buildHighYieldNarrationScript(chapter: ChapterData): string {
  const intro = `Chapter ${chapter.id}: ${chapter.title}. ${chapter.unit}, 2027 CBSE Board Revision.`;

  const bigPic = `First, the 60-Second Big Picture. ${chapter.bigPicture.join(' ')}`;

  const highYield = chapter.keySections
    .map((sec) => `${sec.heading}. ${sec.bullets.join(' ')}`)
    .join('\n\n');

  const activities =
    chapter.ncertActivities.length > 0
      ? `Key NCERT Activities for Board Competency Questions. ${chapter.ncertActivities
          .map(
            (a) =>
              `${a.activityId}, ${a.title}. Observation: ${a.observation} Board takeaway: ${a.boardTakeaway}`
          )
          .join(' ')}`
      : '';

  const traps =
    chapter.boardTraps.length > 0
      ? `Watch out for these common Board examiner traps. ${chapter.boardTraps
          .map((t) => `${t.title}. ${t.content}`)
          .join(' ')}`
      : '';

  const equations =
    chapter.equationsAndFormulas.length > 0
      ? `Core Equations and Formulas. ${chapter.equationsAndFormulas
          .map((eq) => `${eq.label}: ${eq.expression}. Note: ${eq.unitOrNote}.`)
          .join(' ')}`
      : '';

  const recap = `Finally, your 30-Second Easy Recap. ${chapter.recap30Sec.join(' ')}`;

  return cleanForSpeech(
    [intro, bigPic, 'Now, One-Page High-Yield Notes.', highYield, activities, traps, equations, recap]
      .filter(Boolean)
      .join('\n\n')
  );
}

export const ChapterAudioPlayer: React.FC<ChapterAudioPlayerProps> = ({ chapter }) => {
  const [selectedVoice, setSelectedVoice] = useState<VoiceOption>('Kore');
  const [narrationScope, setNarrationScope] = useState<NarrationScope>('full-notes');
  const [isGenerating, setIsGenerating] = useState(false);
  const [audioCache, setAudioCache] = useState<Record<string, string>>({});
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);

  const [ambientOn, setAmbientOn] = useState(false);
  const [ambientPreset, setAmbientPreset] = useState<SoundscapePreset>('lofi');
  const [ambientVolume, setAmbientVolume] = useState(0.28);

  const [showTranscript, setShowTranscript] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const activeScript = useMemo(() => {
    return narrationScope === 'full-notes'
      ? buildHighYieldNarrationScript(chapter)
      : chapter.audioTranscript;
  }, [chapter, narrationScope]);

  const cacheKey = `${chapter.id}-${selectedVoice}-${narrationScope}`;
  const cachedSrc = audioCache[cacheKey];

  useEffect(() => {
    setErrorMsg(null);
    setProgress(0);
    setIsPlayingVoice(false);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [chapter.id, selectedVoice, narrationScope]);

  useEffect(() => {
    return () => {
      ambientEngine.stop();
    };
  }, []);

  const toggleAmbient = () => {
    if (ambientOn) {
      ambientEngine.stop();
      setAmbientOn(false);
    } else {
      ambientEngine.start(ambientVolume, ambientPreset);
      setAmbientOn(true);
    }
  };

  const handlePresetChange = (preset: SoundscapePreset) => {
    setAmbientPreset(preset);
    ambientEngine.setPreset(preset);
  };

  const handleAmbientVolumeChange = (val: number) => {
    setAmbientVolume(val);
    ambientEngine.setVolume(val);
  };

  const handleGenerateAndPlay = async () => {
    setErrorMsg(null);
    if (cachedSrc && audioRef.current) {
      if (isPlayingVoice) {
        audioRef.current.pause();
        setIsPlayingVoice(false);
      } else {
        await audioRef.current.play();
        setIsPlayingVoice(true);
      }
      return;
    }

    setIsGenerating(true);
    try {
      const response = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          script: activeScript,
          voiceName: selectedVoice,
          styleNote:
            narrationScope === 'full-notes'
              ? 'Professional, articulate CBSE Science educator delivering a clear, well-paced audio lecture of One-Page High-Yield Notes'
              : 'Warm, crisp 60-second revision summary narrator',
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Could not generate chapter audio.');
      }

      const dataUrl = `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`;
      setAudioCache((prev) => ({ ...prev, [cacheKey]: dataUrl }));

      if (audioRef.current) {
        audioRef.current.src = dataUrl;
        await audioRef.current.play();
        setIsPlayingVoice(true);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Audio generation failed.';
      setErrorMsg(msg);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <section className="rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/84 dark:bg-slate-900/80 backdrop-blur-md p-5 space-y-4 transition-colors">
      <audio
        ref={audioRef}
        src={cachedSrc}
        onTimeUpdate={(e) => {
          const el = e.currentTarget;
          if (el.duration) setProgress((el.currentTime / el.duration) * 100);
        }}
        onEnded={() => {
          setIsPlayingVoice(false);
          setProgress(100);
        }}
      />

      <div className="flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
            <Volume2 className="w-4 h-4 text-sky-600 dark:text-cyan-400" />
            <span>High-Yield Notes Audio Studio</span>
            <span aria-hidden="true">·</span>
            <span>Lo-Fi Ambient Study Soundscape</span>
          </div>
          <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Listen & Recall: Ch. {chapter.id} — {chapter.title}
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {/* Narration Scope Toggle */}
          <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-lg">
            <button
              type="button"
              onClick={() => setNarrationScope('full-notes')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                narrationScope === 'full-notes'
                  ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-cyan-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Full High-Yield Notes
            </button>
            <button
              type="button"
              onClick={() => setNarrationScope('quick-recap')}
              className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                narrationScope === 'quick-recap'
                  ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-cyan-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              60-Sec Summary
            </button>
          </div>

          <select
            value={selectedVoice}
            onChange={(e) => setSelectedVoice(e.target.value as VoiceOption)}
            aria-label="Narrator Voice"
            className="rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <option value="Kore">Kore (Clear Educator)</option>
            <option value="Zephyr">Zephyr (Warm Lecture)</option>
            <option value="Puck">Puck (Energetic)</option>
            <option value="Charon">Charon (Deep Calm)</option>
          </select>

          <button
            type="button"
            onClick={handleGenerateAndPlay}
            disabled={isGenerating}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-sky-600 hover:bg-sky-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 transition-colors disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                <span>Generating Narration...</span>
              </>
            ) : isPlayingVoice ? (
              <>
                <Pause className="w-3.5 h-3.5" />
                <span>Pause Narration</span>
              </>
            ) : cachedSrc ? (
              <>
                <Play className="w-3.5 h-3.5" />
                <span>Play Narration</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>Narrate High-Yield Notes</span>
              </>
            )}
          </button>

          {cachedSrc && (
            <a
              href={cachedSrc}
              download={`CBSE-Ch${chapter.id}-${narrationScope}.wav`}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>WAV</span>
            </a>
          )}

          <button
            type="button"
            onClick={toggleAmbient}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              ambientOn
                ? 'bg-emerald-600 text-white border-emerald-600 dark:bg-emerald-500 dark:text-slate-950 dark:border-emerald-500'
                : 'bg-slate-100/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-600 hover:bg-slate-200/70 dark:hover:bg-slate-700'
            }`}
          >
            <Music className="w-3.5 h-3.5" />
            <span>{ambientOn ? 'Lo-Fi Study Music: On' : 'Lo-Fi Study Music'}</span>
          </button>

          <button
            type="button"
            onClick={() => setShowTranscript((prev) => !prev)}
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Transcript</span>
            {showTranscript ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Progress, Lo-Fi Soundscape Preset & Volume Bar */}
      {(cachedSrc || ambientOn || errorMsg) && (
        <div className="pt-3 border-t border-slate-200/70 dark:border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          {cachedSrc && (
            <div className="flex-1 flex items-center gap-3">
              <span className="text-xs font-mono tabular-nums text-slate-600 dark:text-slate-300">
                {Math.round(progress)}%
              </span>
              <div className="flex-1 h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <div
                  className="h-full bg-sky-600 dark:bg-cyan-400 transition-all duration-150"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {ambientOn && (
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-1 p-0.5 rounded-lg bg-slate-100 dark:bg-slate-800">
                <button
                  type="button"
                  onClick={() => handlePresetChange('lofi')}
                  className={`px-2 py-1 rounded-md text-[11px] font-medium cursor-pointer ${
                    ambientPreset === 'lofi'
                      ? 'bg-white dark:bg-slate-950 text-emerald-700 dark:text-emerald-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Lo-Fi Chords & Beat
                </button>
                <button
                  type="button"
                  onClick={() => handlePresetChange('focus-pad')}
                  className={`px-2 py-1 rounded-md text-[11px] font-medium cursor-pointer ${
                    ambientPreset === 'focus-pad'
                      ? 'bg-white dark:bg-slate-950 text-emerald-700 dark:text-emerald-400 shadow-xs'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  Rain Focus Pad
                </button>
              </div>
              <span className="text-xs font-medium text-slate-600 dark:text-slate-300 whitespace-nowrap tabular-nums">
                Music: {Math.round(ambientVolume * 100)}%
              </span>
              <input
                type="range"
                min={0.05}
                max={0.8}
                step={0.05}
                value={ambientVolume}
                onChange={(e) => handleAmbientVolumeChange(Number(e.target.value))}
                className="w-24 accent-emerald-600 dark:accent-emerald-400 cursor-pointer"
              />
            </div>
          )}

          {errorMsg && (
            <p className="text-xs font-medium text-rose-600 dark:text-rose-400">
              {errorMsg}
            </p>
          )}
        </div>
      )}

      {/* Synchronised Transcript */}
      {showTranscript && (
        <div className="pt-4 border-t border-slate-200/70 dark:border-slate-700/60 space-y-2">
          <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
            <span>
              {narrationScope === 'full-notes'
                ? 'Full One-Page High-Yield Notes Narration Script'
                : '60-Second Summary Narration Script'}
            </span>
            <span className="font-mono tabular-nums">{activeScript.length} chars</span>
          </div>
          <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200 whitespace-pre-line">
            {activeScript}
          </p>
        </div>
      )}
    </section>
  );
};
