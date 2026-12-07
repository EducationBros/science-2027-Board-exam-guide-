import React, { useEffect, useRef, useState } from 'react';
import { X, Send, Trash2, Bot, Loader2, Sparkles, Mic, MessageSquare } from 'lucide-react';
import { GeminiLiveVoicePanel } from './GeminiLiveVoicePanel';

export interface TutorContext {
  activeView: string;
  chapterNumber?: number;
  chapterTitle?: string;
  chapterUnit?: string;
  mockSubject?: string;
  activeQuestion?: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

interface GeminiTutorDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  context: TutorContext;
  queuedPrompt: { id: number; text: string; activeQuestion?: string; openVoice?: boolean } | null;
}

export const GeminiTutorDrawer: React.FC<GeminiTutorDrawerProps> = ({
  isOpen,
  onClose,
  context,
  queuedPrompt,
}) => {
  const [mode, setMode] = useState<'text' | 'voice'>('text');
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      role: 'model',
      text: 'Hello! I am your CBSE Class 10 Board Master Tutor (2026–27 Rationalised Syllabus). Use Text Chat or switch to Live Voice for real-time spoken revision!',
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const lastQueuedId = useRef<number | null>(null);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (isOpen && mode === 'text') {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, mode]);

  const sendMessage = async (textToSend: string, overrideActiveQuestion?: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isLoading) return;

    setErrorMsg(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const historySnapshot = messages.map((m) => ({ role: m.role, text: m.text }));
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: historySnapshot,
          context: {
            ...context,
            activeQuestion: overrideActiveQuestion ?? context.activeQuestion,
          },
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Unable to get response from tutor.');
      }

      const modelMsg: ChatMessage = {
        id: `m-${Date.now()}`,
        role: 'model',
        text: data.reply,
      };
      setMessages((prev) => [...prev, modelMsg]);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Network error reaching tutor.';
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (queuedPrompt && queuedPrompt.id !== lastQueuedId.current) {
      lastQueuedId.current = queuedPrompt.id;
      if (queuedPrompt.openVoice) {
        setMode('voice');
      } else {
        setMode('text');
        void sendMessage(queuedPrompt.text, queuedPrompt.activeQuestion);
      }
    }
  }, [queuedPrompt]);

  if (!isOpen) return null;

  const quickSuggestions = context.chapterNumber
    ? [
        `Give a 30-sec memory mnemonic for Ch. ${context.chapterNumber}`,
        `Test me with a tricky 2-mark Board question from ${context.chapterTitle}`,
        `Which NCERT colour changes or formulas are must-know here?`,
      ]
    : [
        `What topics are deleted in 2026–27 Class 10 Science?`,
        `How do I structure a 5-mark CBSE Science answer for full marks?`,
        `Give me a quick Assertion-Reason practice question.`,
      ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/40 backdrop-blur-xs no-print">
      <aside
        className="w-full max-w-md h-full bg-white/95 dark:bg-slate-950/95 backdrop-blur-xl border-l border-slate-200 dark:border-slate-800 flex flex-col shadow-2xl"
        aria-label="Context-Aware CBSE AI Tutor"
      >
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <Bot className="w-4 h-4 text-sky-600 dark:text-cyan-400 shrink-0" />
                <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 truncate">
                  CBSE Board AI Tutor
                </h3>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                Context:{' '}
                {context.chapterNumber
                  ? `Ch. ${context.chapterNumber} · ${context.chapterTitle}`
                  : context.activeView}
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {mode === 'text' && (
                <button
                  type="button"
                  onClick={() =>
                    setMessages([
                      {
                        id: `reset-${Date.now()}`,
                        role: 'model',
                        text: 'Conversation cleared. Ready for your next Class 10 Science question!',
                      },
                    ])
                  }
                  className="p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  title="Clear conversation"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-lg text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Close tutor"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Text Chat vs Live Voice Mode Switch */}
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setMode('text')}
              className={`inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'text'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-cyan-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>Text Chat</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('voice')}
              className={`inline-flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                mode === 'voice'
                  ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-cyan-300 shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
              }`}
            >
              <Mic className="w-3.5 h-3.5" />
              <span>Live Voice</span>
            </button>
          </div>
        </div>

        {mode === 'voice' ? (
          <GeminiLiveVoicePanel
            context={context}
            initialPrompt={queuedPrompt?.openVoice ? queuedPrompt.text : null}
          />
        ) : (
          <>
            {/* Message History */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                      m.role === 'user'
                        ? 'bg-sky-600 dark:bg-cyan-500 text-white dark:text-slate-950 font-medium'
                        : 'bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-100'
                    }`}
                  >
                    {m.text}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <div className="rounded-2xl px-4 py-3 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300 flex items-center gap-2">
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-600 dark:text-cyan-400" />
                    <span>Thinking with NCERT marking scheme...</span>
                  </div>
                </div>
              )}

              {errorMsg && (
                <div className="rounded-xl border border-rose-300 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/40 p-3 text-xs text-rose-700 dark:text-rose-300">
                  {errorMsg}
                </div>
              )}

              <div ref={bottomRef} />
            </div>

            {/* Quick Context Prompts */}
            <div className="px-4 py-2.5 border-t border-slate-200/70 dark:border-slate-800/70 flex flex-wrap gap-1.5">
              {quickSuggestions.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => void sendMessage(s)}
                  disabled={isLoading}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 hover:border-sky-400 dark:hover:border-cyan-500 text-[11px] font-medium text-slate-700 dark:text-slate-200 transition-colors text-left cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 text-sky-600 dark:text-cyan-400 shrink-0" />
                  <span className="truncate max-w-[240px]">{s}</span>
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendMessage(input);
              }}
              className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a doubt, check an answer, or request a quiz..."
                className="flex-1 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="p-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 disabled:opacity-50 transition-colors cursor-pointer"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        )}
      </aside>
    </div>
  );
};
