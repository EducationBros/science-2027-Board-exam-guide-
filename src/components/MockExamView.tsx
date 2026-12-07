import React, { useEffect, useMemo, useState } from 'react';
import {
  Clock,
  Play,
  Pause,
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Bot,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Sparkles,
  Loader2,
  ClipboardCheck,
  Mic,
  FileText,
} from 'lucide-react';
import { MOCK_QUESTIONS } from '../data/mockExams';
import { DifficultyLevel, MockQuestion } from '../types/curriculum';

interface MockExamViewProps {
  onAskTutor: (promptText: string, activeQuestion?: string, openVoice?: boolean) => void;
}

interface RubricStepResult {
  stepLabel: string;
  maxStepMarks: number;
  earnedStepMarks: number;
  met: boolean;
  feedback: string;
}

interface QuestionEvaluation {
  questionId: string;
  earnedMarks: number;
  maxMarks: number;
  stepResults: RubricStepResult[];
  keyAreasToImprove: string[];
  examinerFeedback: string;
}

interface GradingSummary {
  totalEarned: number;
  totalPossible: number;
  percentage: number;
  readinessBand: string;
  topStrengths: string[];
  priorityImprovementAreas: string[];
  nextActionPlan: string;
}

type SectionFilter = 'All' | 'A' | 'B' | 'C';
type FormatFilter = 'All' | '1M' | '2M' | '3M' | '4M' | '5M';

export const MockExamView: React.FC<MockExamViewProps> = ({ onAskTutor }) => {
  const [sectionFilter, setSectionFilter] = useState<SectionFilter>('All');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('All');
  const [difficultyFilter, setDifficultyFilter] = useState<'All' | DifficultyLevel>('All');
  const [showInstructions, setShowInstructions] = useState(false);

  const [selectedMcqOptions, setSelectedMcqOptions] = useState<Record<string, number>>({});
  const [studentAnswers, setStudentAnswers] = useState<Record<string, string>>({});
  const [revealedSolutions, setRevealedSolutions] = useState<Record<string, boolean>>({});

  // Dashboard Mode & Automatic Rubric Grading State
  const [dashboardMode, setDashboardMode] = useState<'exam' | 'review'>('exam');
  const [isGrading, setIsGrading] = useState(false);
  const [gradingQuestionId, setGradingQuestionId] = useState<string | null>(null);
  const [evaluations, setEvaluations] = useState<Record<string, QuestionEvaluation>>({});
  const [summary, setSummary] = useState<GradingSummary | null>(null);
  const [gradeError, setGradeError] = useState<string | null>(null);

  // Official CBSE 3-Hour (180-min) Countdown Timer
  const [presetMinutes, setPresetMinutes] = useState(180);
  const [secondsLeft, setSecondsLeft] = useState(180 * 60);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timerRunning]);

  const formatTimer = (totalSec: number) => {
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  };

  const applyPreset = (mins: number) => {
    setTimerRunning(false);
    setPresetMinutes(mins);
    setSecondsLeft(mins * 60);
  };

  const filteredQuestions = useMemo(() => {
    return MOCK_QUESTIONS.filter((q) => {
      if (sectionFilter !== 'All' && q.sectionCode !== sectionFilter) return false;
      if (formatFilter === '1M' && q.marks !== 1) return false;
      if (formatFilter === '2M' && q.marks !== 2) return false;
      if (formatFilter === '3M' && q.marks !== 3) return false;
      if (formatFilter === '4M' && q.marks !== 4) return false;
      if (formatFilter === '5M' && q.marks !== 5) return false;
      if (difficultyFilter !== 'All' && q.difficulty !== difficultyFilter) return false;
      return true;
    });
  }, [sectionFilter, formatFilter, difficultyFilter]);

  const isQuestionAttempted = (q: MockQuestion) => {
    if (q.options && q.options.length > 0) {
      return selectedMcqOptions[q.id] !== undefined;
    }
    return (studentAnswers[q.id] ?? '').trim().length > 0;
  };

  const attemptedTotal = MOCK_QUESTIONS.filter(isQuestionAttempted).length;
  const visibleMarks = filteredQuestions.reduce((sum, q) => sum + q.marks, 0);

  const earnedTotalMarks = MOCK_QUESTIONS.reduce(
    (sum, q) => sum + (evaluations[q.id]?.earnedMarks ?? 0),
    0
  );
  const gradedMaxMarks = MOCK_QUESTIONS.reduce(
    (sum, q) => sum + (evaluations[q.id] ? q.marks : 0),
    0
  );

  const sectionBreakdown = useMemo(() => {
    const sections: { code: 'A' | 'B' | 'C'; label: string; subLabel: string; maxPaper: number }[] = [
      {
        code: 'A',
        label: 'Section A · Biology (Q1–16)',
        subLabel: '7 MCQs + 2 A-R (1M), 3 VSA (2M), 2 SA (3M), 1 Case (4M), 1 LA (5M)',
        maxPaper: 30,
      },
      {
        code: 'B',
        label: 'Section B · Chemistry (Q17–29)',
        subLabel: '7 MCQs + 1 A-R (1M), 1 VSA (2M), 2 SA (3M), 1 Case (4M), 1 LA (5M)',
        maxPaper: 25,
      },
      {
        code: 'C',
        label: 'Section C · Physics (Q30–39)',
        subLabel: '2 MCQs + 1 A-R (1M), 2 VSA (2M), 3 SA (3M), 1 Case (4M), 1 LA (5M)',
        maxPaper: 25,
      },
    ];
    return sections.map((sec) => {
      const qs = MOCK_QUESTIONS.filter((q) => q.sectionCode === sec.code);
      const earned = qs.reduce((s, q) => s + (evaluations[q.id]?.earnedMarks ?? 0), 0);
      const gradedMax = qs.reduce((s, q) => s + (evaluations[q.id] ? q.marks : 0), 0);
      return { ...sec, earned, gradedMax };
    });
  }, [evaluations]);

  const formatBreakdown = useMemo(() => {
    const formats: { id: Exclude<FormatFilter, 'All'>; label: string; marks: 1 | 2 | 3 | 4 | 5; maxPaper: number }[] = [
      { id: '1M', label: 'MCQs & Assertion–Reason (1M)', marks: 1, maxPaper: 20 },
      { id: '2M', label: 'Very Short Answer (2M)', marks: 2, maxPaper: 12 },
      { id: '3M', label: 'Short Answer (3M)', marks: 3, maxPaper: 21 },
      { id: '4M', label: 'Case-Based Competency (4M)', marks: 4, maxPaper: 12 },
      { id: '5M', label: 'Long Answer (5M)', marks: 5, maxPaper: 15 },
    ];
    return formats.map((fmt) => {
      const qs = MOCK_QUESTIONS.filter((q) => q.marks === fmt.marks);
      const earned = qs.reduce((s, q) => s + (evaluations[q.id]?.earnedMarks ?? 0), 0);
      const gradedMax = qs.reduce((s, q) => s + (evaluations[q.id] ? q.marks : 0), 0);
      return { ...fmt, earned, gradedMax };
    });
  }, [evaluations]);

  const gradeSingleObjective = (q: MockQuestion): QuestionEvaluation => {
    const chosen = selectedMcqOptions[q.id];
    const isCorrect = chosen !== undefined && chosen === q.correctOptionIndex;
    const correctLetter =
      q.correctOptionIndex !== undefined ? String.fromCharCode(65 + q.correctOptionIndex) : '-';
    const chosenLetter = chosen !== undefined ? String.fromCharCode(65 + chosen) : 'None';

    return {
      questionId: q.id,
      earnedMarks: isCorrect ? 1 : 0,
      maxMarks: 1,
      stepResults: [
        {
          stepLabel: `Option Selection (Selected: ${chosenLetter} | Key: ${correctLetter})`,
          maxStepMarks: 1,
          earnedStepMarks: isCorrect ? 1 : 0,
          met: isCorrect,
          feedback: q.stepByStepSolution[0]?.detail ?? q.keyValuePoints.join(', '),
        },
      ],
      keyAreasToImprove: isCorrect ? [] : [`Revise ${q.chapterOrText}`],
      examinerFeedback: isCorrect
        ? 'Correct NCERT concept applied.'
        : chosen === undefined
        ? 'Unattempted objective question.'
        : `Incorrect choice (${chosenLetter}); correct option is (${correctLetter}).`,
    };
  };

  const runRubricGrading = async (questionsToGrade: MockQuestion[], switchToReview: boolean) => {
    if (questionsToGrade.length === 0) return;
    setGradeError(null);
    const singleMode = questionsToGrade.length === 1;
    if (singleMode) {
      setGradingQuestionId(questionsToGrade[0].id);
    } else {
      setIsGrading(true);
    }

    try {
      const nextEvaluations: Record<string, QuestionEvaluation> = { ...evaluations };

      // 1. Grade all objective Section A questions instantaneously
      const objectiveQs = questionsToGrade.filter((q) => q.options && q.options.length > 0);
      for (const oq of objectiveQs) {
        nextEvaluations[oq.id] = gradeSingleObjective(oq);
      }

      // 2. Grade subjective questions (Sections B–E)
      const subjectiveQs = questionsToGrade.filter((q) => !q.options || q.options.length === 0);
      const attemptedSubjective = singleMode
        ? subjectiveQs
        : subjectiveQs.filter((q) => (studentAnswers[q.id] ?? '').trim().length > 0);
      const blankSubjective = singleMode
        ? []
        : subjectiveQs.filter((q) => (studentAnswers[q.id] ?? '').trim().length === 0);

      for (const bq of blankSubjective) {
        nextEvaluations[bq.id] = {
          questionId: bq.id,
          earnedMarks: 0,
          maxMarks: bq.marks,
          stepResults: bq.stepByStepSolution.map((s) => ({
            stepLabel: s.stepLabel,
            maxStepMarks: parseFloat(s.marksAwarded) || 1,
            earnedStepMarks: 0,
            met: false,
            feedback: `Not attempted. Expected: ${s.detail}`,
          })),
          keyAreasToImprove: [`Attempt ${bq.questionType} in ${bq.chapterOrText}`],
          examinerFeedback: 'Unanswered in mock submission.',
        };
      }

      // Batch attempted subjective answers (max 8 per request for reliable JSON schema output)
      let latestSummary: GradingSummary | null = null;
      for (let i = 0; i < attemptedSubjective.length; i += 8) {
        const batch = attemptedSubjective.slice(i, i + 8);
        const submissions = batch.map((q) => ({
          questionId: q.id,
          questionType: q.questionType,
          chapterOrText: q.chapterOrText,
          marks: q.marks,
          prompt: q.prompt,
          studentAnswer: (studentAnswers[q.id] ?? '').trim() || '(unanswered)',
          rubricSteps: q.stepByStepSolution,
          keyValuePoints: q.keyValuePoints,
        }));

        const res = await fetch('/api/grade-mock', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ subject: 'Science (Code 086)', submissions }),
        });

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data.error || 'Could not evaluate answers against rubric.');
        }

        const incomingEvals = (data.evaluations ?? []) as QuestionEvaluation[];
        for (const ev of incomingEvals) {
          nextEvaluations[ev.questionId] = ev;
        }
        if (data.overallSummary) {
          latestSummary = data.overallSummary as GradingSummary;
        }
      }

      setEvaluations(nextEvaluations);

      // Compute unified summary across the whole graded set when grading multiple questions
      if (!singleMode) {
        const allEvaluatedList = questionsToGrade
          .map((q) => nextEvaluations[q.id])
          .filter(Boolean);
        const totalEarned = allEvaluatedList.reduce((s, e) => s + e.earnedMarks, 0);
        const totalPossible = allEvaluatedList.reduce((s, e) => s + e.maxMarks, 0);
        const percentage = totalPossible > 0 ? Math.round((totalEarned / totalPossible) * 100) : 0;

        const weakAreas = Array.from(
          new Set(allEvaluatedList.flatMap((e) => e.keyAreasToImprove))
        ).slice(0, 5);

        const readinessBand =
          percentage >= 85
            ? 'Board Topper Distinction (85%+)'
            : percentage >= 65
            ? 'Strong Board Readiness'
            : percentage >= 40
            ? 'Developing Foundation'
            : 'Targeted Revision Needed';

        setSummary({
          totalEarned,
          totalPossible,
          percentage,
          readinessBand,
          topStrengths: latestSummary?.topStrengths ?? [
            objectiveQs.filter((q) => nextEvaluations[q.id]?.earnedMarks === 1).length > 0
              ? 'Accurate conceptual recall on Section A MCQs'
              : 'Completed structured Board-pattern evaluation',
          ],
          priorityImprovementAreas:
            weakAreas.length > 0
              ? weakAreas
              : latestSummary?.priorityImprovementAreas ?? [
                  'Attempt written 2-, 3-, and 5-mark answers before submitting for personalised step feedback.',
                ],
          nextActionPlan:
            latestSummary?.nextActionPlan ??
            'Review missed steps across Biology (Sec A), Chemistry (Sec B), and Physics (Sec C), verify SI units and balanced equations, and drill weak chapters with the Live Voice Tutor.',
        });
      }

      if (switchToReview) {
        setTimerRunning(false);
        setDashboardMode('review');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Rubric grading failed.';
      setGradeError(msg);
    } finally {
      setIsGrading(false);
      setGradingQuestionId(null);
    }
  };

  const sectionTabs: { id: SectionFilter; label: string }[] = [
    { id: 'All', label: 'Full Paper (39 Qs · 80M)' },
    { id: 'A', label: 'Sec A · Biology (Q1–16 · 30M)' },
    { id: 'B', label: 'Sec B · Chemistry (Q17–29 · 25M)' },
    { id: 'C', label: 'Sec C · Physics (Q30–39 · 25M)' },
  ];

  return (
    <div className="space-y-6">
      {/* Official CBSE Board Paper Header & Live Telemetry */}
      <section className="rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/85 dark:bg-slate-900/80 backdrop-blur-md p-6 space-y-5">
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span>CBSE Class 10 Science (Code 086)</span>
              <span aria-hidden="true">·</span>
              <span>2026–27 Official Board Pattern</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">39 Questions · 80 Marks · 3 Hours</span>
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
              CBSE Board Pattern Mock Exam & Rubric Review
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowInstructions((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Board Pattern Blueprint</span>
              {showInstructions ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>

            <div className="flex items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
              <button
                type="button"
                onClick={() => setDashboardMode('exam')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  dashboardMode === 'exam'
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-cyan-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Exam Mode
              </button>
              <button
                type="button"
                onClick={() => setDashboardMode('review')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  dashboardMode === 'review'
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-cyan-300 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300'
                }`}
              >
                Review Mode
              </button>
            </div>

            <button
              type="button"
              disabled={isGrading}
              onClick={() => void runRubricGrading(filteredQuestions, true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 transition-colors disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isGrading ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Auto-Grading Paper...</span>
                </>
              ) : (
                <>
                  <ClipboardCheck className="w-3.5 h-3.5" />
                  <span>Submit & Auto-Grade</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Official CBSE Pattern Blueprint (Collapsible) */}
        {showInstructions && (
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/85 dark:bg-slate-800/60 p-4 space-y-3 text-xs sm:text-sm text-slate-700 dark:text-slate-200">
            <div className="font-semibold text-slate-900 dark:text-slate-100">
              CBSE Class 10 Science (Code 086) Subject-Wise Section Pattern (80 Marks · 39 Questions)
            </div>
            <ul className="space-y-1.5 text-xs">
              <li>
                <strong>• Section A — Biology (Q1–Q16 · 30 Marks):</strong> 7 MCQs + 2 Assertion–Reason (1M each) · 3 Very Short Answer (2M each) · 2 Short Answer (3M each) · 1 Case-Based (4M) · 1 Long Answer (5M).
              </li>
              <li>
                <strong>• Section B — Chemistry (Q17–Q29 · 25 Marks):</strong> 7 MCQs + 1 Assertion–Reason (1M each) · 1 Very Short Answer (2M) · 2 Short Answer (3M each) · 1 Case-Based (4M) · 1 Long Answer (5M).
              </li>
              <li>
                <strong>• Section C — Physics (Q30–Q39 · 25 Marks):</strong> 2 MCQs + 1 Assertion–Reason (1M each) · 2 Very Short Answer (2M each) · 3 Short Answer (3M each) · 1 Case-Based (4M) · 1 Long Answer (5M).
              </li>
              <li>
                <strong>• Word Limits & Choices:</strong> VSA (30–50 words), SA (50–80 words), Case-Based (1 + 1 + 2 sub-parts), LA (80–120 words). Internal OR choices are provided across sections.
              </li>
            </ul>
          </div>
        )}

        {/* 4-Column Exam Telemetry Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Countdown Timer */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/85 dark:bg-slate-800/70 p-4 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-sky-600 dark:text-cyan-400" />
                Board Timer
              </span>
              <div className="flex items-center gap-1">
                {[15, 45, 180].map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => applyPreset(m)}
                    className={`px-1.5 py-0.5 rounded font-mono text-[11px] tabular-nums cursor-pointer ${
                      presetMinutes === m
                        ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900 font-semibold'
                        : 'text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {m}m
                  </button>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span
                className={`font-mono text-2xl font-bold tabular-nums ${
                  secondsLeft <= 300
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-slate-900 dark:text-slate-100'
                }`}
              >
                {formatTimer(secondsLeft)}
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-sky-600 hover:bg-sky-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 transition-colors cursor-pointer"
                >
                  {timerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{timerRunning ? 'Pause' : 'Start'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => applyPreset(presetMinutes)}
                  className="p-1.5 rounded-lg border border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-slate-700 transition-colors cursor-pointer"
                  aria-label="Reset timer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Attempted Progress */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/85 dark:bg-slate-800/70 p-4 flex flex-col justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400">Questions Attempted</span>
            <div className="font-mono text-2xl font-bold text-slate-900 dark:text-slate-100 tabular-nums">
              {attemptedTotal} / {MOCK_QUESTIONS.length}
            </div>
            <span className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
              Viewing {filteredQuestions.length} Qs ({visibleMarks} Marks)
            </span>
          </div>

          {/* Rubric Score */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/85 dark:bg-slate-800/70 p-4 flex flex-col justify-between">
            <span className="text-xs text-slate-500 dark:text-slate-400">Total Board Score</span>
            <div className="font-mono text-2xl font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {gradedMaxMarks > 0 ? `${earnedTotalMarks} / ${gradedMaxMarks}` : '0 / 80'}
            </div>
            <span className="text-xs text-slate-600 dark:text-slate-300 tabular-nums">
              {gradedMaxMarks > 0
                ? `${Math.round((earnedTotalMarks / gradedMaxMarks) * 100)}% Scored`
                : 'MCQs instant · Written AI rubric'}
            </span>
          </div>

          {/* Live Voice Viva Coach */}
          <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/85 dark:bg-slate-800/70 p-4 flex flex-col justify-between gap-2">
            <span className="text-xs text-slate-500 dark:text-slate-400">Oral Board Viva</span>
            <p className="text-xs text-slate-700 dark:text-slate-200 leading-snug">
              Practise answering Biology, Chemistry & Physics long/case answers aloud with Gemini Live.
            </p>
            <button
              type="button"
              onClick={() =>
                onAskTutor(
                  'Start a Science (Code 086) oral Board viva covering Biology (Section A), Chemistry (Section B), and Physics (Section C) short, case-based, and long-answer questions.',
                  undefined,
                  true
                )
              }
              className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 transition-colors cursor-pointer"
            >
              <Mic className="w-3.5 h-3.5" />
              <span>Start Live Voice Session</span>
            </button>
          </div>
        </div>

        {gradeError && (
          <div className="rounded-xl border border-rose-300 dark:border-rose-700 bg-rose-50 dark:bg-rose-950/40 p-3 text-xs font-medium text-rose-700 dark:text-rose-300">
            {gradeError}
          </div>
        )}

        {/* Section A–C Navigation Tabs, Format Filter & Difficulty Filter */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200/70 dark:border-slate-700/60">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl">
            {sectionTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSectionFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  sectionFilter === tab.id
                    ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-cyan-300 shadow-xs font-semibold'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={formatFilter}
              onChange={(e) => setFormatFilter(e.target.value as FormatFilter)}
              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <option value="All">All Formats (1M–5M)</option>
              <option value="1M">MCQs & Assertion–Reason (1M)</option>
              <option value="2M">Very Short Answer (2M)</option>
              <option value="3M">Short Answer (3M)</option>
              <option value="4M">Case-Based (4M)</option>
              <option value="5M">Long Answer (5M)</option>
            </select>

            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value as 'All' | DifficultyLevel)}
              className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              <option value="All">All Difficulty Tiers</option>
              <option value="Standard Board">Standard Board</option>
              <option value="Competency / HOTS">Competency / HOTS</option>
              <option value="Topper Indirect">Topper Indirect</option>
            </select>
          </div>
        </div>
      </section>

      {/* REVIEW MODE ANALYTICS PANEL */}
      {dashboardMode === 'review' && (
        <section className="rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/86 dark:bg-slate-900/82 backdrop-blur-md p-6 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-200/70 dark:border-slate-700/60">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Review Mode: Biology, Chemistry & Physics Performance Audit
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                Subject-section and question-format CBSE rubric audit highlighting value points hit, missed steps, and priority topics.
              </p>
            </div>
            {summary && (
              <span className="font-mono text-xs font-semibold text-sky-700 dark:text-cyan-400">
                {summary.readinessBand} · {summary.percentage}%
              </span>
            )}
          </div>

          {gradedMaxMarks === 0 ? (
            <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/75 dark:bg-slate-800/50 p-6 text-center space-y-3">
              <p className="text-sm text-slate-700 dark:text-slate-200">
                No questions have been scored yet. Attempt MCQs or draft VSA, SA, Case-Based, and Long answers in Sections A–C, then click below to evaluate.
              </p>
              <button
                type="button"
                onClick={() => void runRubricGrading(filteredQuestions, true)}
                disabled={isGrading}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Evaluate Visible Section Now</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Subject Sections + Question Formats Breakdown */}
              <div className="lg:col-span-5 space-y-4">
                <div className="space-y-2.5">
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Score by Subject Section (80 Marks)
                  </h4>
                  {sectionBreakdown.map((sec) => {
                    const pct =
                      sec.gradedMax > 0 ? Math.round((sec.earned / sec.gradedMax) * 100) : 0;
                    const needsAttention = sec.gradedMax > 0 && pct < 65;
                    return (
                      <div
                        key={sec.code}
                        className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/55 p-3 space-y-1.5"
                      >
                        <div className="flex items-center justify-between text-xs font-semibold">
                          <button
                            type="button"
                            onClick={() => setSectionFilter(sec.code)}
                            className="text-left text-slate-900 dark:text-slate-100 hover:text-sky-700 dark:hover:text-cyan-300 cursor-pointer"
                          >
                            {sec.label}
                          </button>
                          <span className="font-mono tabular-nums text-slate-700 dark:text-slate-200">
                            {sec.gradedMax > 0
                              ? `${sec.earned}/${sec.gradedMax} (${pct}%)`
                              : `0/${sec.maxPaper}`}
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                          <div
                            className={`h-full transition-all ${
                              needsAttention
                                ? 'bg-amber-500'
                                : 'bg-emerald-600 dark:bg-emerald-400'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        {sec.gradedMax > 0 && (
                          <div className="flex items-center gap-1.5 text-[11px] font-medium">
                            {needsAttention ? (
                              <>
                                <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                                <span className="text-amber-700 dark:text-amber-300">
                                  Needs Revision in Section {sec.code}
                                </span>
                              </>
                            ) : (
                              <>
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                                <span className="text-emerald-700 dark:text-emerald-300">
                                  Strong Section {sec.code} Performance
                                </span>
                              </>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="space-y-2">
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    Score by Question Format
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2">
                    {formatBreakdown.map((fmt) => {
                      const pct =
                        fmt.gradedMax > 0 ? Math.round((fmt.earned / fmt.gradedMax) * 100) : 0;
                      return (
                        <button
                          key={fmt.id}
                          type="button"
                          onClick={() => setFormatFilter(fmt.id)}
                          className="text-left rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/75 dark:bg-slate-800/45 px-3 py-2 flex items-center justify-between text-xs hover:border-sky-400 dark:hover:border-cyan-500 cursor-pointer"
                        >
                          <span className="font-medium text-slate-800 dark:text-slate-200">
                            {fmt.label}
                          </span>
                          <span className="font-mono font-semibold tabular-nums text-slate-700 dark:text-slate-200">
                            {fmt.gradedMax > 0
                              ? `${fmt.earned}/${fmt.gradedMax} (${pct}%)`
                              : `0/${fmt.maxPaper}`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Priority Improvement Areas */}
              <div className="lg:col-span-7 space-y-4">
                {summary ? (
                  <>
                    <div className="rounded-xl border border-amber-300/80 dark:border-amber-500/40 bg-amber-50/75 dark:bg-amber-950/30 p-4 space-y-2">
                      <div className="flex items-center gap-2 text-xs font-semibold text-amber-900 dark:text-amber-300">
                        <AlertTriangle className="w-4 h-4" />
                        <span>Key Areas for Improvement</span>
                      </div>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                        {summary.priorityImprovementAreas.map((area, i) => (
                          <li key={i} className="flex items-start gap-2">
                            <span className="font-mono text-xs font-semibold text-amber-700 dark:text-amber-400 mt-0.5 tabular-nums">
                              0{i + 1}.
                            </span>
                            <span>{area}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="rounded-xl border border-emerald-300/70 dark:border-emerald-500/40 bg-emerald-50/70 dark:bg-emerald-950/25 p-4 space-y-2">
                        <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                          Demonstrated Strengths
                        </div>
                        <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-200">
                          {summary.topStrengths.map((s, i) => (
                            <li key={i}>• {s}</li>
                          ))}
                        </ul>
                      </div>

                      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/55 p-4 space-y-2">
                        <div className="text-xs font-semibold text-sky-700 dark:text-cyan-400">
                          Recommended Next Action
                        </div>
                        <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed">
                          {summary.nextActionPlan}
                        </p>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/55 p-5 space-y-2">
                    <div className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                      Individual Question Rubric Results Loaded
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      Click “Submit & Auto-Grade” above to generate a complete section-by-section summary across all visible questions.
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>
      )}

      {/* Official CBSE Question Paper Deck (Q1–Q39) */}
      <div className="space-y-4">
        {filteredQuestions.map((q, idx) => {
          const prevQuestion = idx > 0 ? filteredQuestions[idx - 1] : null;
          const showSectionHeader = !prevQuestion || prevQuestion.sectionCode !== q.sectionCode;
          const isRevealed = !!revealedSolutions[q.id];
          const evalData = evaluations[q.id];
          const isScoringThis = gradingQuestionId === q.id;
          const isObjective = !!(q.options && q.options.length > 0);
          const chosenOpt = selectedMcqOptions[q.id];

          const sectionSummaryLine =
            q.sectionCode === 'A'
              ? '7 MCQs + 2 A-R (1M) · 3 VSA (2M) · 2 SA (3M) · 1 Case-Based (4M) · 1 LA (5M)'
              : q.sectionCode === 'B'
              ? '7 MCQs + 1 A-R (1M) · 1 VSA (2M) · 2 SA (3M) · 1 Case-Based (4M) · 1 LA (5M)'
              : '2 MCQs + 1 A-R (1M) · 2 VSA (2M) · 3 SA (3M) · 1 Case-Based (4M) · 1 LA (5M)';

          return (
            <React.Fragment key={q.id}>
              {showSectionHeader && (
                <div className="rounded-xl border border-slate-300/80 dark:border-slate-700/80 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                      {q.section}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Includes: {sectionSummaryLine}
                    </p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-sky-700 dark:text-cyan-400 tabular-nums">
                    {q.sectionCode === 'A'
                      ? 'Q1–Q16 · 30 Marks'
                      : q.sectionCode === 'B'
                      ? 'Q17–Q29 · 25 Marks'
                      : 'Q30–Q39 · 25 Marks'}
                  </span>
                </div>
              )}

              <article
                className="rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/85 dark:bg-slate-900/80 backdrop-blur-md p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-semibold text-sky-700 dark:text-cyan-400 tabular-nums">
                      Q{q.questionNumber} · Sec {q.sectionCode} ({q.unit}) · {q.questionType}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{q.chapterOrText}</span>
                    <span aria-hidden="true">·</span>
                    <span>{q.difficulty}</span>
                  </div>

                <div className="flex items-center gap-3 font-mono font-semibold tabular-nums">
                  {evalData && (
                    <span
                      className={
                        evalData.earnedMarks >= evalData.maxMarks * 0.75
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-amber-700 dark:text-amber-300'
                      }
                    >
                      Scored: {evalData.earnedMarks} / {evalData.maxMarks}
                    </span>
                  )}
                  <span className="text-slate-800 dark:text-slate-100">
                    {q.marks} {q.marks === 1 ? 'Mark' : 'Marks'}
                  </span>
                </div>
              </div>

              {/* Case Study Passage Context (Section E) */}
              {q.passageOrContext && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/85 dark:bg-slate-800/60 p-4 text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  <span className="font-semibold text-slate-900 dark:text-white block mb-1">
                    Case / Source Context:
                  </span>
                  {q.passageOrContext}
                </div>
              )}

              <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                {q.prompt}
              </p>

              {/* Assertion & Reason Block (Q17–Q20) */}
              {q.assertion && q.reason && (
                <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50/80 dark:bg-slate-800/55 p-3.5 text-xs sm:text-sm space-y-1.5 text-slate-800 dark:text-slate-200">
                  <p>{q.assertion}</p>
                  <p>{q.reason}</p>
                </div>
              )}

              {/* Internal OR Choice */}
              {q.internalChoicePrompt && (
                <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-600 bg-slate-50/50 dark:bg-slate-800/35 px-4 py-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {q.internalChoicePrompt}
                </div>
              )}

              {/* Objective MCQ Options OR Written Answer Textarea */}
              {isObjective ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options!.map((opt, oIdx) => {
                    const isSelected = chosenOpt === oIdx;
                    const isCorrect = q.correctOptionIndex === oIdx;
                    const showResult = Boolean(evalData) || isRevealed;

                    let style =
                      'border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/70 text-slate-800 dark:text-slate-200 hover:border-sky-400 dark:hover:border-cyan-500';
                    if (showResult) {
                      if (isCorrect) {
                        style =
                          'border-emerald-500 bg-emerald-50/90 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200';
                      } else if (isSelected && !isCorrect) {
                        style =
                          'border-rose-500 bg-rose-50/90 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
                      }
                    } else if (isSelected) {
                      style =
                        'border-sky-600 dark:border-cyan-400 bg-sky-50 dark:bg-cyan-950/45 text-sky-950 dark:text-cyan-100';
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() =>
                          setSelectedMcqOptions((prev) => ({ ...prev, [q.id]: oIdx }))
                        }
                        className={`text-left px-3.5 py-2.5 rounded-lg border text-xs sm:text-sm transition-colors flex items-start gap-2.5 cursor-pointer ${style}`}
                      >
                        <span className="font-mono font-semibold shrink-0">
                          ({String.fromCharCode(65 + oIdx)})
                        </span>
                        <span className="flex-1">{opt}</span>
                        {showResult && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                        )}
                        {showResult && isSelected && !isCorrect && (
                          <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                        )}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-2">
                  <label className="block text-xs font-medium text-slate-500 dark:text-slate-400">
                    Your Written Answer / Value Points Draft
                  </label>
                  <textarea
                    rows={q.marks >= 4 ? 4 : 3}
                    value={studentAnswers[q.id] ?? ''}
                    onChange={(e) =>
                      setStudentAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                    }
                    placeholder="Write your step-by-step Board answer or value points here for automatic rubric scoring..."
                    className="w-full rounded-xl border border-slate-300/90 dark:border-slate-600/80 bg-white/85 dark:bg-slate-950/70 px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
                  />
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    disabled={isScoringThis || isGrading}
                    onClick={() => void runRubricGrading([q], false)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-500 dark:hover:bg-emerald-400 text-white dark:text-slate-950 transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    {isScoringThis ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Grading...</span>
                      </>
                    ) : (
                      <>
                        <ClipboardCheck className="w-3.5 h-3.5" />
                        <span>{isObjective ? 'Check Answer' : 'Score This Answer'}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setRevealedSolutions((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 transition-colors cursor-pointer"
                  >
                    <span>
                      {isRevealed ? 'Hide Marking Scheme' : 'View Marking Scheme'}
                    </span>
                    {isRevealed ? (
                      <ChevronUp className="w-3.5 h-3.5" />
                    ) : (
                      <ChevronDown className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onAskTutor(
                      `Discuss Q${q.questionNumber} (${q.marks}M, ${q.chapterOrText}) and my response: "${
                        isObjective
                          ? chosenOpt !== undefined
                            ? q.options?.[chosenOpt]
                            : 'not selected yet'
                          : studentAnswers[q.id] || 'not written yet'
                      }"`,
                      q.prompt
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <Bot className="w-3.5 h-3.5" />
                  <span>Ask AI Tutor</span>
                </button>
              </div>

              {/* Automated Rubric Grading Breakdown */}
              {evalData && (
                <div className="rounded-xl border border-sky-300/70 dark:border-cyan-500/40 bg-sky-50/75 dark:bg-slate-800/75 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-sky-900 dark:text-cyan-300">
                      Automated Rubric Evaluation · {evalData.earnedMarks} / {evalData.maxMarks} Marks
                    </span>
                    <span className="text-xs text-slate-600 dark:text-slate-300">
                      {evalData.examinerFeedback}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {evalData.stepResults.map((st, sIdx) => (
                      <div
                        key={sIdx}
                        className="rounded-lg bg-white/85 dark:bg-slate-900/80 p-3 text-xs space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2 font-semibold">
                          <span className="flex items-center gap-1.5 text-slate-900 dark:text-slate-100">
                            {st.met ? (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                              <AlertTriangle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                            )}
                            <span>
                              {st.stepLabel} ({st.met ? 'Point Met' : 'Needs Improvement'})
                            </span>
                          </span>
                          <span className="font-mono tabular-nums text-slate-700 dark:text-slate-200">
                            {st.earnedStepMarks} / {st.maxStepMarks}
                          </span>
                        </div>
                        <p className="text-slate-700 dark:text-slate-300">{st.feedback}</p>
                      </div>
                    ))}
                  </div>

                  {evalData.keyAreasToImprove.length > 0 && (
                    <div className="text-xs text-amber-800 dark:text-amber-300">
                      <strong>Areas to Improve:</strong> {evalData.keyAreasToImprove.join(' · ')}
                    </div>
                  )}
                </div>
              )}

              {/* Official Reference Marking Scheme */}
              {isRevealed && (
                <div className="rounded-xl border border-emerald-300/70 dark:border-emerald-500/40 bg-emerald-50/75 dark:bg-emerald-950/30 p-4 space-y-3">
                  <div className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                    CBSE Marking Scheme Step-by-Step Solution ({q.difficulty})
                  </div>
                  <div className="space-y-2">
                    {q.stepByStepSolution.map((step, sIdx) => (
                      <div
                        key={sIdx}
                        className="rounded-lg bg-white/75 dark:bg-slate-900/70 p-3 text-xs sm:text-sm space-y-1"
                      >
                        <div className="flex items-center justify-between gap-2 font-semibold text-slate-900 dark:text-slate-100">
                          <span>
                            Step {sIdx + 1}: {step.stepLabel}
                          </span>
                          <span className="font-mono text-xs text-emerald-700 dark:text-emerald-400 tabular-nums">
                            [{step.marksAwarded}]
                          </span>
                        </div>
                        <p className="text-slate-700 dark:text-slate-200 leading-relaxed">
                          {step.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                  <div className="text-xs text-slate-700 dark:text-slate-300">
                    <strong className="text-slate-900 dark:text-white">Key Value Words:</strong>{' '}
                    {q.keyValuePoints.join(' · ')}
                  </div>
                </div>
              )}
            </article>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
