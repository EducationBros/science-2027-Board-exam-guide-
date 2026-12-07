import express from 'express';
import http from 'http';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { WebSocketServer, WebSocket } from 'ws';
import {
  GoogleGenAI,
  LiveServerMessage,
  Modality,
  ThinkingLevel,
  Type,
} from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: '4mb' }));

const getActiveApiKey = () => process.env.share_API_KEY || process.env.GEMINI_API_KEY;

const getAiClient = () =>
  new GoogleGenAI({
    apiKey: getActiveApiKey(),
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

const getTtsClient = () =>
  new GoogleGenAI({
    apiKey: getActiveApiKey(),
    apiVersion: 'v1beta',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

const getLiveClient = () =>
  new GoogleGenAI({
    apiKey: getActiveApiKey(),
    apiVersion: 'v1beta',
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });

interface ChatHistoryTurn {
  role: 'user' | 'model';
  text: string;
}

interface ContextPayload {
  activeView?: string;
  chapterNumber?: number;
  chapterTitle?: string;
  chapterUnit?: string;
  mockSubject?: string;
  activeQuestion?: string;
}

function buildTutorSystemInstruction(context?: ContextPayload): string {
  const contextSummary = [
    context?.activeView ? `Current Workspace Section: ${context.activeView}` : null,
    context?.chapterNumber
      ? `Active Chapter: Chapter ${context.chapterNumber} — ${context.chapterTitle ?? ''} (${context.chapterUnit ?? ''})`
      : null,
    context?.mockSubject ? `Active Mock Exam Subject: ${context.mockSubject}` : null,
    context?.activeQuestion ? `Question Currently Open: ${context.activeQuestion}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  return `You are a Senior CBSE Class 10 Science Board Master Teacher and Examiner (Code 086) helping a student prepare for the 2027 CBSE Board Examinations strictly under the 2026–27 Rationalised NCERT Syllabus.

Active Student Context:
${contextSummary || 'General CBSE Class 10 Board Revision'}

Guidelines:
1. Remember the ongoing conversation naturally so multi-step doubt solving, answer evaluation, and follow-up drills feel continuous.
2. Stick strictly to the 2026–27 NCERT rationalised Science syllabus (13 chapters total; exclude deleted chapters like Periodic Classification of Elements, Sources of Energy, Sustainable Management of Natural Resources, and deleted topics like Electric Motor/Generator or Evolution).
3. Highlight exact NCERT Activity observations (colour changes, precipitates, gases evolved, pH), SI units, Cartesian sign conventions, and Board marking-scheme value points.
4. Keep responses crisp, structured, encouraging, and directly tailored to scoring full marks in CBSE Boards.`;
}

function splitScriptIntoChunks(script: string, maxLen = 1900): string[] {
  const cleaned = script.trim();
  if (cleaned.length <= maxLen) return [cleaned];

  const paragraphs = cleaned.split(/\n+/);
  const chunks: string[] = [];
  let current = '';

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) continue;

    if ((current + '\n\n' + trimmed).length <= maxLen) {
      current = current ? `${current}\n\n${trimmed}` : trimmed;
    } else {
      if (current) {
        chunks.push(current);
        current = '';
      }
      if (trimmed.length <= maxLen) {
        current = trimmed;
      } else {
        // Split long paragraph by sentence boundaries
        const sentences = trimmed.match(/[^.!?]+[.!?]+(\s|$)/g) ?? [trimmed];
        for (const s of sentences) {
          if ((current + ' ' + s).length <= maxLen) {
            current = current ? `${current} ${s.trim()}` : s.trim();
          } else {
            if (current) chunks.push(current);
            current = s.trim().slice(0, maxLen);
          }
        }
      }
    }
  }
  if (current) chunks.push(current);
  return chunks.slice(0, 6);
}

function concatenateWavBuffers(wavBuffers: Buffer[]): Buffer {
  if (wavBuffers.length === 1) return wavBuffers[0];
  const header = Buffer.from(wavBuffers[0].subarray(0, 44));
  const pcmParts = wavBuffers.map((buf) => (buf.length > 44 ? buf.subarray(44) : buf));
  const totalPcmBytes = pcmParts.reduce((sum, p) => sum + p.length, 0);

  // Update RIFF chunk size (offset 4) and data subchunk2 size (offset 40)
  header.writeUInt32LE(36 + totalPcmBytes, 4);
  header.writeUInt32LE(totalPcmBytes, 40);
  return Buffer.concat([header, ...pcmParts]);
}

// Context-Aware Text Chat Endpoint
app.post('/api/chat', async (req, res) => {
  try {
    if (!getActiveApiKey()) {
      res.status(500).json({
        error: 'share_API_KEY is not configured. Please add your API key in Settings > Secrets.',
      });
      return;
    }

    const { message, history, context } = req.body as {
      message?: string;
      history?: ChatHistoryTurn[];
      context?: ContextPayload;
    };

    if (!message || typeof message !== 'string' || !message.trim()) {
      res.status(400).json({ error: 'A message is required.' });
      return;
    }

    const formattedHistory = (Array.isArray(history) ? history : [])
      .slice(-16)
      .map((turn) => ({
        role: turn.role === 'model' ? 'model' : 'user',
        parts: [{ text: String(turn.text ?? '') }],
      }));

    const chat = getAiClient().chats.create({
      model: 'gemini-3.5-flash-lite',
      history: formattedHistory,
      config: {
        systemInstruction: buildTutorSystemInstruction(context),
      },
    });

    const response = await chat.sendMessage({
      message: message.trim(),
    });

    const reply = response.text ?? 'I could not generate a response. Please try asking again.';
    res.json({ reply });
  } catch (err: unknown) {
    console.error('Chat API error:', err);
    const msg = err instanceof Error ? err.message : 'Failed to reach the Gemini tutor service.';
    res.status(500).json({ error: msg });
  }
});

// Multi-Segment One-Page Notes Narration Endpoint (Gemini 3.8 TTS)
app.post('/api/tts', async (req, res) => {
  try {
    if (!getActiveApiKey()) {
      res.status(500).json({
        error: 'share_API_KEY is not configured. Please add your API key in Settings > Secrets.',
      });
      return;
    }

    const { script, voiceName, styleNote } = req.body as {
      script?: string;
      voiceName?: string;
      styleNote?: string;
    };

    if (!script || typeof script !== 'string' || !script.trim()) {
      res.status(400).json({ error: 'An audio script is required.' });
      return;
    }

    const allowedVoices = new Set(['Kore', 'Puck', 'Charon', 'Fenrir', 'Zephyr']);
    const chosenVoice = voiceName && allowedVoices.has(voiceName) ? voiceName : 'Kore';
    const chunks = splitScriptIntoChunks(script, 1850);

    const wavBuffers: Buffer[] = [];
    const client = getTtsClient();
    for (const chunkText of chunks) {
      const response = await client.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: chunkText,
                speechMetadata: {
                  style:
                    styleNote ||
                    'Professional, clear, warm CBSE academic podcast narrator with crisp emphasis on equations, formulas, and board tips',
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: chosenVoice },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) {
        res.status(502).json({ error: 'Audio synthesis returned an empty segment.' });
        return;
      }
      wavBuffers.push(Buffer.from(base64Audio, 'base64'));
    }

    const combinedWav = concatenateWavBuffers(wavBuffers);
    res.json({
      audioBase64: combinedWav.toString('base64'),
      mimeType: 'audio/wav',
      voice: chosenVoice,
      segmentCount: chunks.length,
    });
  } catch (err: unknown) {
    console.error('TTS API error:', err);
    const msg = err instanceof Error ? err.message : 'Failed to generate chapter audio.';
    res.status(500).json({ error: msg });
  }
});

// Automatic Rubric-Based Mock Exam Grader
app.post('/api/grade-mock', async (req, res) => {
  try {
    if (!getActiveApiKey()) {
      res.status(500).json({
        error: 'share_API_KEY is not configured. Please add your API key in Settings > Secrets.',
      });
      return;
    }

    const { subject, submissions } = req.body as {
      subject?: string;
      submissions?: {
        questionId: string;
        questionType: string;
        chapterOrText: string;
        marks: number;
        prompt: string;
        studentAnswer: string;
        rubricSteps: { stepLabel: string; marksAwarded: string; detail: string }[];
        keyValuePoints: string[];
      }[];
    };

    if (!Array.isArray(submissions) || submissions.length === 0) {
      res.status(400).json({ error: 'At least one question submission is required for grading.' });
      return;
    }

    const gradingPrompt = `You are a strict yet constructive CBSE Class 10 Board Examiner grading a ${
      subject || 'Science'
    } mock exam using the official step-by-step marking rubric.

Evaluate each student submission below strictly against its rubricSteps and keyValuePoints.
- If a student answer is blank or "(unanswered)", award 0 marks for every step and concisely explain what should have been written.
- Award partial marks fairly (in 0.5-mark increments) when a student hits some value points or formulas even if missing state symbols, units, or final phrasing.
- Identify specific key areas for improvement across the entire submission set so the student's Review Mode highlights actionable revision priorities.

Submissions JSON:
${JSON.stringify(submissions, null, 2)}`;

    const response = await getAiClient().models.generateContent({
      model: 'gemini-3.5-flash-lite',
      contents: gradingPrompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            evaluations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  questionId: { type: Type.STRING },
                  earnedMarks: { type: Type.NUMBER },
                  maxMarks: { type: Type.NUMBER },
                  stepResults: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        stepLabel: { type: Type.STRING },
                        maxStepMarks: { type: Type.NUMBER },
                        earnedStepMarks: { type: Type.NUMBER },
                        met: { type: Type.BOOLEAN },
                        feedback: { type: Type.STRING },
                      },
                    },
                  },
                  keyAreasToImprove: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  examinerFeedback: { type: Type.STRING },
                },
              },
            },
            overallSummary: {
              type: Type.OBJECT,
              properties: {
                totalEarned: { type: Type.NUMBER },
                totalPossible: { type: Type.NUMBER },
                percentage: { type: Type.NUMBER },
                readinessBand: { type: Type.STRING },
                topStrengths: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                priorityImprovementAreas: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                nextActionPlan: { type: Type.STRING },
              },
            },
          },
        },
      },
    });

    const parsed = JSON.parse((response.text ?? '{}').trim());
    res.json(parsed);
  } catch (err: unknown) {
    console.error('Grade Mock API error:', err);
    const msg = err instanceof Error ? err.message : 'Failed to grade mock exam responses.';
    res.status(500).json({ error: msg });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  const server = http.createServer(app);
  const wss = new WebSocketServer({ noServer: true });

  server.on('upgrade', (request, socket, head) => {
    try {
      const reqUrl = new URL(request.url || '/', `http://${request.headers.host || 'localhost'}`);
      if (reqUrl.pathname === '/live') {
        wss.handleUpgrade(request, socket, head, (ws) => {
          wss.emit('connection', ws, request);
        });
      }
    } catch {
      socket.destroy();
    }
  });

  wss.on('connection', (clientWs: WebSocket, req) => {
    const reqUrl = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
    const requestedVoice = reqUrl.searchParams.get('voice') || 'Zephyr';
    const allowedVoices = new Set(['Kore', 'Puck', 'Charon', 'Fenrir', 'Zephyr']);
    const voiceName = allowedVoices.has(requestedVoice) ? requestedVoice : 'Zephyr';

    const initialContext: ContextPayload = {
      activeView: reqUrl.searchParams.get('activeView') || 'notes',
      chapterNumber: reqUrl.searchParams.get('chapterNumber')
        ? Number(reqUrl.searchParams.get('chapterNumber'))
        : undefined,
      chapterTitle: reqUrl.searchParams.get('chapterTitle') || undefined,
      chapterUnit: reqUrl.searchParams.get('chapterUnit') || undefined,
      mockSubject: reqUrl.searchParams.get('mockSubject') || undefined,
    };

    if (!getActiveApiKey()) {
      clientWs.send(
        JSON.stringify({
          error: 'share_API_KEY is not configured. Please add your API key in Settings > Secrets.',
        })
      );
      clientWs.close();
      return;
    }

    let liveSession: Awaited<ReturnType<typeof getLiveClient.prototype.live.connect>> | null = null;
    let isClosed = false;

    const liveInstruction = `${buildTutorSystemInstruction(initialContext)}

You are now speaking LIVE over voice with the student. Keep spoken answers concise (2–4 crisp sentences per turn unless asked for a full explanation), friendly, energetic, and easy to follow by ear. Ask brief check-in questions to make it a genuine interactive viva / oral revision conversation.`;

    const sessionPromise = getLiveClient().live.connect({
      model: 'gemini-4-live',
      config: {
        responseModalities: [Modality.AUDIO],
        inputAudioTranscription: {},
        outputAudioTranscription: {},
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: { voiceName },
          },
        },
        systemInstruction: liveInstruction,
      },
      callbacks: {
        onopen: () => {
          if (!isClosed && clientWs.readyState === WebSocket.OPEN) {
            clientWs.send(JSON.stringify({ ready: true, voiceName }));
          }
        },
        onmessage: (message: LiveServerMessage) => {
          if (isClosed || clientWs.readyState !== WebSocket.OPEN) return;
          const content = message.serverContent;

          if (content?.inputTranscription?.text) {
            clientWs.send(JSON.stringify({ inputTranscript: content.inputTranscription.text }));
          }
          if (content?.outputTranscription?.text) {
            clientWs.send(JSON.stringify({ outputTranscript: content.outputTranscription.text }));
          }
          for (const part of content?.modelTurn?.parts ?? []) {
            if (part.inlineData?.data) {
              clientWs.send(JSON.stringify({ audio: part.inlineData.data }));
            }
          }
          if (content?.interrupted) {
            clientWs.send(JSON.stringify({ interrupted: true }));
          }
          if (content?.turnComplete) {
            clientWs.send(JSON.stringify({ turnComplete: true }));
          }
        },
        onerror: (err: unknown) => {
          if (!isClosed && clientWs.readyState === WebSocket.OPEN) {
            const msg = err instanceof Error ? err.message : 'Gemini Live session error.';
            clientWs.send(JSON.stringify({ error: msg }));
          }
        },
        onclose: () => {
          if (!isClosed && clientWs.readyState === WebSocket.OPEN) {
            clientWs.send(JSON.stringify({ closed: true }));
          }
        },
      },
    });

    sessionPromise
      .then((session) => {
        liveSession = session;
        if (isClosed) {
          session.close();
        }
      })
      .catch((err: unknown) => {
        console.error('Gemini Live connect failed:', err);
        if (clientWs.readyState === WebSocket.OPEN) {
          const msg = err instanceof Error ? err.message : 'Unable to connect to Gemini Live API.';
          clientWs.send(JSON.stringify({ error: msg }));
          clientWs.close();
        }
      });

    clientWs.on('message', (raw) => {
      try {
        const payload = JSON.parse(raw.toString()) as {
          audio?: string;
          text?: string;
          contextUpdate?: ContextPayload;
        };
        sessionPromise.then((session) => {
          if (isClosed) return;
          if (payload.audio) {
            session.sendRealtimeInput({
              audio: { data: payload.audio, mimeType: 'audio/pcm;rate=16000' },
            });
          }
          if (payload.text) {
            session.sendRealtimeInput({ text: payload.text });
          }
          if (payload.contextUpdate) {
            session.sendContextUpdate({
              systemInstruction: `${buildTutorSystemInstruction(
                payload.contextUpdate
              )}\n\nYou are speaking LIVE over voice. Keep spoken answers concise and conversational.`,
            });
          }
        });
      } catch {
        // Ignore malformed client frames
      }
    });

    clientWs.on('close', () => {
      isClosed = true;
      try {
        liveSession?.close();
      } catch {
        // ignore
      }
    });
  });

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Vigyan 2027 server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
