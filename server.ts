import express from 'express';
import http from 'http';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';

app.use(express.json({ limit: '4mb' }));

const getActiveApiKey = () =>
  process.env.GROQ_API_KEY ||
  process.env.share_API_KEY ||
  process.env.GEMINI_API_KEY;

const GROQ_MODEL = process.env.GROQ_MODEL || 'llama-3.3-70b-versatile';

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

  return `You are a Senior CBSE Class 10 Science Board Master Teacher and Examiner (Code 086) helping a student prepare for the 2027 CBSE Board Examinations strictly under the 2026–27 Rationalised syllabus.

Active Student Context:
${contextSummary || 'General CBSE Class 10 Board Revision'}

Guidelines:
1. Remember the ongoing conversation naturally.
2. Stick strictly to the 2026–27 NCERT rationalised Science syllabus (13 chapters total).
3. Exclude deleted chapters such as Periodic Classification of Elements, Sources of Energy, Sustainable Management of Natural Resources, and Heredity's deleted subsections.
4. Highlight exact NCERT observations, SI units, sign conventions, equations, and Board marking-scheme value points.
5. Keep responses crisp, structured, encouraging, and tailored to full-mark CBSE answers.`;
}

async function groqChat(payload: {
  messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }>;
  temperature?: number;
  responseFormat?: { type: 'json_object' };
}) {
  const apiKey = getActiveApiKey();
  if (!apiKey) {
    throw new Error('GROQ_API_KEY is not configured. Add it in Settings > Secrets or in a deployment environment variable.');
  }

  const response = await fetch(GROQ_API_URL, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: GROQ_MODEL,
      messages: payload.messages,
      temperature: payload.temperature ?? 0.2,
      ...(payload.responseFormat ? { response_format: payload.responseFormat } : {}),
    }),
  });

  const data = await response.json() as {
    error?: { message?: string };
    choices?: Array<{ message?: { content?: string } }>;
  };

  if (!response.ok) {
    throw new Error(data.error?.message || `Groq API request failed (${response.status}).`);
  }

  return data.choices?.[0]?.message?.content ?? '';
}

app.post('/api/chat', async (req, res) => {
  try {
    const { message, history, context } = req.body as {
      message?: string;
      history?: ChatHistoryTurn[];
      context?: ContextPayload;
    };

    if (!message || typeof message !== 'string' || !message.trim()) {
      res.status(400).json({ error: 'A message is required.' });
      return;
    }

    const messages: Array<{ role: 'system' | 'user' | 'assistant'; content: string }> = [
      { role: 'system', content: buildTutorSystemInstruction(context) },
      ...(Array.isArray(history) ? history : [])
        .slice(-16)
        .map((turn) => ({
          role: turn.role === 'model' ? 'assistant' as const : 'user' as const,
          content: String(turn.text ?? ''),
        })),
      { role: 'user', content: message.trim() },
    ];

    const reply = await groqChat({ messages, temperature: 0.25 });
    res.json({ reply: reply || 'I could not generate a response. Please try asking again.' });
  } catch (err: unknown) {
    console.error('Chat API error:', err);
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Failed to reach the Groq tutor service.',
    });
  }
});

app.post('/api/tts', (_req, res) => {
  res.status(501).json({
    error: 'Text-to-speech is not provided by Groq in this app. The Gemini TTS integration has been replaced and is unavailable. Use the text tutor instead.',
  });
});

app.post('/api/grade-mock', async (req, res) => {
  try {
    const { subject, submissions } = req.body as {
      subject?: string;
      submissions?: Array<{
        questionId: string;
        questionType: string;
        chapterOrText: string;
        marks: number;
        prompt: string;
        studentAnswer: string;
        rubricSteps: Array<{ stepLabel: string; marksAwarded: string; detail: string }>;
        keyValuePoints: string[];
      }>;
    };

    if (!Array.isArray(submissions) || submissions.length === 0) {
      res.status(400).json({ error: 'At least one question submission is required for grading.' });
      return;
    }

    const prompt = `You are a strict CBSE Class 10 Science Board Examiner for ${subject || 'Science'}.
Evaluate every student submission strictly against its rubricSteps and keyValuePoints.
Return only valid JSON with this shape:
{
  "evaluations": [{
    "questionId": "string",
    "earnedMarks": number,
    "maxMarks": number,
    "stepResults": [{"stepLabel":"string","maxStepMarks":number,"earnedStepMarks":number,"met":boolean,"feedback":"string"}],
    "keyAreasToImprove": ["string"],
    "examinerFeedback": "string"
  }],
  "overallSummary": {
    "totalEarned": number,
    "totalPossible": number,
    "percentage": number,
    "readinessBand": "string",
    "topStrengths": ["string"],
    "priorityImprovementAreas": ["string"],
    "nextActionPlan": "string"
  }
}

Submissions JSON:
${JSON.stringify(submissions, null, 2)}`;

    const content = await groqChat({
      messages: [
        { role: 'system', content: 'Return only valid JSON. No Markdown or commentary.' },
        { role: 'user', content: prompt },
      ],
      temperature: 0,
      responseFormat: { type: 'json_object' },
    });

    res.json(JSON.parse(content));
  } catch (err: unknown) {
    console.error('Grade Mock API error:', err);
    res.status(500).json({
      error: err instanceof Error ? err.message : 'Failed to grade mock exam responses.',
    });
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
  server.on('upgrade', (request, socket) => {
    // Groq has no realtime/live audio API. Close live voice WebSocket upgrades cleanly.
    socket.write('HTTP/1.1 410 Gone\r\nConnection: close\r\n\r\n');
    socket.destroy();
  });

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Vigyan 2027 server running on http://0.0.0.0:${PORT} with Groq`);
  });
}

startServer();
