import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Printer,
  CheckCircle2,
  XCircle,
  Eye,
  EyeOff,
  Bot,
  FlaskConical,
  Dna,
  Atom,
  BookOpen,
} from 'lucide-react';
import { ChapterData } from '../types/curriculum';
import { ChapterAudioPlayer } from './ChapterAudioPlayer';
import { DiagramVisuals } from './DiagramVisuals';

interface ChapterNotesViewProps {
  chapter: ChapterData;
  totalChapters: number;
  onSelectChapter: (id: number) => void;
  onAskTutor: (promptText: string) => void;
}

const UNIT_BANNERS: Record<ChapterData['unit'], { src: string; alt: string }> = {
  Chemistry: {
    src: '/src/assets/images/hero_chemistry_banner_1796652005761.jpg',
    alt: 'Chemistry borosilicate flasks and molecular models',
  },
  Biology: {
    src: '/src/assets/images/hero_biology_banner_1796652006224.jpg',
    alt: 'Biology cellular leaf cross-section and DNA double helix',
  },
  Physics: {
    src: '/src/assets/images/hero_physics_banner_1796652004744.jpg',
    alt: 'Physics optical glass prism dispersing light spectrum and copper magnetic coil',
  },
};

export const ChapterNotesView: React.FC<ChapterNotesViewProps> = ({
  chapter,
  totalChapters,
  onSelectChapter,
  onAskTutor,
}) => {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});
  const [showAnswerKey, setShowAnswerKey] = useState(false);
  const [bannerError, setBannerError] = useState(false);

  useEffect(() => {
    setSelectedAnswers({});
    setShowAnswerKey(false);
    setBannerError(false);
  }, [chapter.id]);

  const banner = UNIT_BANNERS[chapter.unit];
  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = chapter.mcqs.reduce((acc, q) => {
    return acc + (selectedAnswers[q.id] === q.correctIndex ? 1 : 0);
  }, 0);

  const UnitIcon =
    chapter.unit === 'Chemistry' ? FlaskConical : chapter.unit === 'Biology' ? Dna : Atom;

  return (
    <div className="space-y-6">
      {/* Chapter Hero Banner */}
      <article className="relative overflow-hidden rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-slate-900 shadow-sm">
        <div className="relative h-56 sm:h-64 w-full">
          {!bannerError ? (
            <img
              src={banner.src}
              alt={banner.alt}
              referrerPolicy="no-referrer"
              onError={() => setBannerError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-slate-800 via-sky-900 to-slate-900 flex items-center justify-center">
              <UnitIcon className="w-16 h-16 text-sky-300/60" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-slate-950/15" />

          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-sky-200">
                <span>{chapter.unitCode}</span>
                <span aria-hidden="true">·</span>
                <span>{chapter.ncertRef}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Board Weightage: {chapter.weightage}</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight text-balance">
                Chapter {chapter.id}: {chapter.title} — {chapter.unit} (2027 CBSE Syllabus)
              </h2>
            </div>

            <div className="flex items-center gap-2.5 no-print shrink-0">
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-white/15 hover:bg-white/25 text-white backdrop-blur-sm border border-white/20 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print Sheet</span>
              </button>
              <button
                type="button"
                onClick={() =>
                  onAskTutor(
                    `Quiz me on the most important NCERT Activity and Board trap in Chapter ${chapter.id}: ${chapter.title}.`
                  )
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-sky-500 hover:bg-sky-400 text-slate-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Bot className="w-3.5 h-3.5" />
                <span>Tutor Me</span>
              </button>
            </div>
          </div>
        </div>
      </article>

      {/* Chapter Audio & Ambient Background Player */}
      <div className="no-print">
        <ChapterAudioPlayer chapter={chapter} />
      </div>

      {/* Section 1: 60-Second Big Picture */}
      <section className="rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/82 dark:bg-slate-900/78 backdrop-blur-md p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200/70 dark:border-slate-700/60">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            60-Second Big Picture
          </h3>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Core Chapter Overview
          </span>
        </div>
        <ul className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
          {chapter.bigPicture.map((item, idx) => (
            <li
              key={idx}
              className="rounded-xl border border-slate-200/70 dark:border-slate-700/60 bg-slate-50/75 dark:bg-slate-800/55 p-4 text-sm leading-relaxed text-slate-700 dark:text-slate-200"
            >
              <span className="font-mono text-xs font-semibold text-sky-700 dark:text-cyan-400 mr-2 tabular-nums">
                0{idx + 1}.
              </span>
              {item}
            </li>
          ))}
        </ul>
      </section>

      {/* Section 2: One-Page High-Yield Notes */}
      <section className="rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/82 dark:bg-slate-900/78 backdrop-blur-md p-6 sm:p-7 space-y-7">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200/70 dark:border-slate-700/60">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            One-Page High-Yield Notes
          </h3>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            NCERT Textbook & Activities Focus
          </span>
        </div>

        {/* Key Prose Blocks */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {chapter.keySections.map((sec) => (
            <div key={sec.heading} className="space-y-3">
              <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {sec.heading}
              </h4>
              <ul className="space-y-2.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {sec.bullets.map((bullet, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-sky-600 dark:bg-cyan-400 shrink-0" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Compact Comparison Tables */}
        {chapter.tables.map((table) => (
          <div key={table.title} className="space-y-3 pt-2">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              {table.title}
            </h4>
            <div className="overflow-x-auto rounded-xl border border-slate-200/80 dark:border-slate-700/70">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-slate-100/90 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700">
                    {table.headers.map((h) => (
                      <th
                        key={h}
                        className="px-4 py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 whitespace-nowrap"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 dark:divide-slate-700/60">
                  {table.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className="bg-white/60 dark:bg-slate-900/50 hover:bg-sky-50/50 dark:hover:bg-slate-800/60 transition-colors"
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-4 py-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 tabular-nums ${
                            cIdx === 0 ? 'font-semibold text-slate-900 dark:text-slate-100' : ''
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}

        {/* NCERT Activities & Examiner Board Traps */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              High-Yield NCERT Activities
            </h4>
            <div className="space-y-3">
              {chapter.ncertActivities.map((act) => (
                <div
                  key={act.activityId}
                  className="rounded-xl border border-slate-200/80 dark:border-slate-700/70 bg-slate-50/75 dark:bg-slate-800/50 p-4 space-y-1.5"
                >
                  <div className="text-xs font-semibold text-sky-700 dark:text-cyan-400">
                    {act.activityId} · {act.title}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
                    <strong className="font-semibold text-slate-900 dark:text-white">Observation:</strong>{' '}
                    {act.observation}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong className="font-semibold text-emerald-700 dark:text-emerald-400">Board Takeaway:</strong>{' '}
                    {act.boardTakeaway}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Laws & Common Board Traps
            </h4>
            <div className="space-y-3">
              {chapter.boardTraps.map((trap) => (
                <div
                  key={trap.title}
                  className="rounded-xl border border-amber-300/80 dark:border-amber-500/40 bg-amber-50/70 dark:bg-amber-950/30 p-4 space-y-1.5"
                >
                  <div className="text-xs font-semibold text-amber-800 dark:text-amber-300">
                    {trap.title}
                  </div>
                  <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                    {trap.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Equations / Formulas & Diagram Cues */}
      <section className="rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/82 dark:bg-slate-900/78 backdrop-blur-md p-6 sm:p-7 space-y-5">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200/70 dark:border-slate-700/60">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Equations, Formulas & Diagram Cues (Board Focus)
          </h3>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            SI Units & Labelling Vault
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-3">
            {chapter.equationsAndFormulas.map((eq) => (
              <div
                key={eq.label}
                className="rounded-xl border border-slate-200/80 dark:border-slate-700/70 bg-slate-50/75 dark:bg-slate-800/55 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div className="space-y-1">
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {eq.label}
                  </div>
                  <div className="font-mono text-sm font-semibold text-slate-900 dark:text-cyan-200">
                    {eq.expression}
                  </div>
                </div>
                <div className="text-xs font-medium text-sky-700 dark:text-cyan-400 shrink-0">
                  {eq.unitOrNote}
                </div>
              </div>
            ))}
          </div>

          <div className="lg:col-span-5 space-y-4">
            {chapter.diagramCues.map((cue) => (
              <div key={cue.title} className="space-y-3">
                <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  {cue.title}
                </div>
                <DiagramVisuals diagramType={cue.diagramType} title={cue.title} />
                <div className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  <span className="font-semibold text-slate-900 dark:text-slate-100">
                    Must-Mark NCERT Labels:{' '}
                  </span>
                  {cue.labelsToMark.join(' · ')}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: 30-Second Easy Recap */}
      <section className="rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/82 dark:bg-slate-900/78 backdrop-blur-md p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-200/70 dark:border-slate-700/60">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            30-Second Easy Recap
          </h3>
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Last-Minute Recall Points
          </span>
        </div>
        <ol className="mt-4 space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
          {chapter.recap30Sec.map((line, i) => (
            <li key={i} className="flex items-start gap-3">
              <span className="font-mono text-xs font-semibold text-emerald-700 dark:text-emerald-400 mt-0.5 tabular-nums">
                {i + 1}.
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ol>
      </section>

      {/* Section 5: 5-MCQ Board Drill */}
      <section className="rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/85 dark:bg-slate-900/82 backdrop-blur-md p-6 sm:p-7 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200/70 dark:border-slate-700/60">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
              5-MCQ Board Drill
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
              Solve all 5 questions first, then reveal the Answer Key & 1-line explanations below.
            </p>
          </div>
          <div className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
            Attempted: {answeredCount}/5
            {showAnswerKey && ` · Score: ${correctCount}/5`}
          </div>
        </div>

        <div className="space-y-5">
          {chapter.mcqs.map((q, idx) => {
            const chosen = selectedAnswers[q.id];
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200/80 dark:border-slate-700/70 bg-slate-50/75 dark:bg-slate-800/50 p-5 space-y-3"
              >
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span className="font-mono tabular-nums">Question {idx + 1} of 5</span>
                  <span>{q.type}</span>
                </div>

                <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                  {q.question}
                </p>

                {q.assertion && q.reason && (
                  <div className="rounded-lg border border-slate-200 dark:border-slate-700 bg-white/75 dark:bg-slate-900/75 p-3.5 text-xs sm:text-sm space-y-1.5 text-slate-800 dark:text-slate-200">
                    <p>{q.assertion}</p>
                    <p>{q.reason}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {q.options.map((opt, oIdx) => {
                    const isSelected = chosen === oIdx;
                    const isCorrect = q.correctIndex === oIdx;

                    let optionStyle =
                      'border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 text-slate-800 dark:text-slate-200 hover:border-sky-400 dark:hover:border-cyan-500';
                    if (showAnswerKey) {
                      if (isCorrect) {
                        optionStyle =
                          'border-emerald-500 bg-emerald-50/90 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200';
                      } else if (isSelected && !isCorrect) {
                        optionStyle =
                          'border-rose-500 bg-rose-50/90 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
                      }
                    } else if (isSelected) {
                      optionStyle =
                        'border-sky-600 dark:border-cyan-400 bg-sky-50 dark:bg-cyan-950/45 text-sky-950 dark:text-cyan-100';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() =>
                          setSelectedAnswers((prev) => ({
                            ...prev,
                            [q.id]: oIdx,
                          }))
                        }
                        className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors flex items-start gap-2.5 cursor-pointer ${optionStyle}`}
                      >
                        <span className="font-mono font-semibold shrink-0">
                          ({String.fromCharCode(65 + oIdx)})
                        </span>
                        <span className="flex-1">{opt}</span>
                        {showAnswerKey && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        )}
                        {showAnswerKey && isSelected && !isCorrect && (
                          <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Separate Answer Key Reveal Section */}
        <div className="pt-2 border-t border-slate-200/70 dark:border-slate-700/60 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setShowAnswerKey((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 transition-colors cursor-pointer"
            >
              {showAnswerKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
              <span>
                {showAnswerKey ? 'Hide Answer Key & Explanations' : 'Reveal Answer Key & 1-Line Explanations'}
              </span>
            </button>

            <button
              type="button"
              onClick={() =>
                onAskTutor(
                  `I scored ${correctCount}/5 on Chapter ${chapter.id} (${chapter.title}). Explain any tricky concepts I should double-check for Boards.`
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Discuss Answers with AI Tutor</span>
            </button>
          </div>

          {showAnswerKey && (
            <div className="rounded-xl border border-emerald-300/70 dark:border-emerald-500/40 bg-emerald-50/75 dark:bg-emerald-950/30 p-5 space-y-2.5">
              <h4 className="text-sm font-semibold text-emerald-900 dark:text-emerald-200">
                Answer Key & 1-Line NCERT Explanations
              </h4>
              <ol className="space-y-2 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                {chapter.mcqs.map((q, idx) => (
                  <li key={q.id} className="leading-relaxed">
                    <span className="font-mono font-semibold text-emerald-700 dark:text-emerald-400 mr-2">
                      Q{idx + 1}: ({String.fromCharCode(65 + q.correctIndex)})
                    </span>
                    {q.explanation}
                  </li>
                ))}
              </ol>
            </div>
          )}
        </div>
      </section>

      {/* Chapter Navigation Footer */}
      <div className="flex items-center justify-between gap-4 pt-1 no-print">
        <button
          type="button"
          disabled={chapter.id <= 1}
          onClick={() => onSelectChapter(chapter.id - 1)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200/80 dark:border-slate-700/70 bg-white/80 dark:bg-slate-900/75 backdrop-blur-md text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-100 hover:bg-white dark:hover:bg-slate-800 disabled:opacity-40 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Previous Chapter</span>
        </button>

        <span className="text-xs font-mono text-slate-600 dark:text-slate-300 tabular-nums">
          Chapter {chapter.id} of {totalChapters}
        </span>

        <button
          type="button"
          disabled={chapter.id >= totalChapters}
          onClick={() => onSelectChapter(chapter.id + 1)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 text-xs sm:text-sm font-semibold disabled:opacity-40 transition-colors cursor-pointer"
        >
          <span>Next Chapter</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
