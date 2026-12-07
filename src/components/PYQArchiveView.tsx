import React, { useMemo, useState } from 'react';
import { Search, ChevronDown, ChevronUp, Bot } from 'lucide-react';
import { PYQ_AND_PREDICTED_BANK, PYQ_YEARS } from '../data/pyqAndPredictions';
import { CHAPTER_BY_ID } from '../data/allChapters';
import { PYQItem, ScienceUnit } from '../types/curriculum';

interface PYQArchiveViewProps {
  onAskTutor: (promptText: string) => void;
}

type CategoryFilter = 'All' | PYQItem['category'];

export const PYQArchiveView: React.FC<PYQArchiveViewProps> = ({ onAskTutor }) => {
  const [category, setCategory] = useState<CategoryFilter>('All');
  const [unitFilter, setUnitFilter] = useState<'All' | ScienceUnit>('All');
  const [yearFilter, setYearFilter] = useState<number | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

  const filteredItems = useMemo(() => {
    return PYQ_AND_PREDICTED_BANK.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (unitFilter !== 'All' && item.unit !== unitFilter) return false;
      if (yearFilter !== 'All' && item.year !== yearFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const chName = CHAPTER_BY_ID[item.chapterId]?.title.toLowerCase() ?? '';
        return (
          item.question.toLowerCase().includes(q) ||
          item.finalAnswer.toLowerCase().includes(q) ||
          chName.includes(q)
        );
      }
      return true;
    });
  }, [category, unitFilter, yearFilter, searchQuery]);

  const toggleSolution = (id: string) => {
    setOpenSolutions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const categories: CategoryFilter[] = [
    'All',
    'Past Paper',
    'Most Repeated',
    '2027 Predicted',
    'Indirect Competitive',
  ];

  return (
    <div className="space-y-6">
      {/* Header & Filter Toolbar */}
      <section className="rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/82 dark:bg-slate-900/78 backdrop-blur-md p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              CBSE Code 086 · 2017–2026 Past Papers · 2027 Predictive Analysis
            </div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 text-balance">
              10-Year Board Archive, Repeated & Indirect HOTS Bank
            </h2>
          </div>

          <div className="text-xs font-mono font-semibold text-slate-600 dark:text-slate-300 tabular-nums">
            Showing {filteredItems.length} of {PYQ_AND_PREDICTED_BANK.length} Curated Board Questions
          </div>
        </div>

        {/* Category Segmented Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100/90 dark:bg-slate-800/90 rounded-xl w-fit">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                category === cat
                  ? 'bg-white dark:bg-slate-950 text-slate-900 dark:text-cyan-300 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {cat === 'Past Paper' ? '10-Yr Papers (2017–2026)' : cat}
            </button>
          ))}
        </div>

        {/* Secondary Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search topic, equation, chapter..."
              className="w-full pl-9 pr-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500"
            />
          </div>

          <select
            value={unitFilter}
            onChange={(e) => setUnitFilter(e.target.value as 'All' | ScienceUnit)}
            className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <option value="All">All Science Units</option>
            <option value="Chemistry">Chemistry (Ch. 1–4)</option>
            <option value="Biology">Biology (Ch. 5–9)</option>
            <option value="Physics">Physics (Ch. 10–13)</option>
          </select>

          <select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value === 'All' ? 'All' : Number(e.target.value))}
            className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            <option value="All">All Years (2017–2027)</option>
            <option value={2027}>2027 Predicted</option>
            {PYQ_YEARS.map((y) => (
              <option key={y} value={y}>
                CBSE {y} Board Exam
              </option>
            ))}
          </select>
        </div>
      </section>

      {/* Questions List */}
      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/82 dark:bg-slate-900/78 backdrop-blur-md p-10 text-center text-sm text-slate-600 dark:text-slate-300">
          No questions match the current filters. Try clearing your search or selecting All Years.
        </div>
      ) : (
        <div className="space-y-4">
          {filteredItems.map((item) => {
            const chapter = CHAPTER_BY_ID[item.chapterId];
            const isOpen = !!openSolutions[item.id];
            return (
              <article
                key={item.id}
                className="rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/84 dark:bg-slate-900/80 backdrop-blur-md p-5 sm:p-6 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono font-semibold text-sky-700 dark:text-cyan-400 tabular-nums">
                      {item.year === 2027 ? '2027 Forecast' : `CBSE ${item.year}`}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Ch. {item.chapterId}: {chapter?.title}
                    </span>
                    {item.frequencyCount && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-amber-700 dark:text-amber-300 tabular-nums">
                          Asked {item.frequencyCount}× ({item.yearsAppeared?.join(', ')})
                        </span>
                      </>
                    )}
                  </div>
                  <span className="font-mono font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
                    {item.marks} Marks
                  </span>
                </div>

                <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                  {item.question}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => toggleSolution(item.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 transition-colors cursor-pointer"
                  >
                    <span>{isOpen ? 'Hide Board Marking Scheme' : 'View Marking Scheme Solution'}</span>
                    {isOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onAskTutor(
                        `Help me master this ${item.marks}-mark CBSE question from Chapter ${item.chapterId}: "${item.question}"`
                      )
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <Bot className="w-3.5 h-3.5" />
                    <span>Explain Step-by-Step</span>
                  </button>
                </div>

                {isOpen && (
                  <div className="rounded-xl border border-slate-200/80 dark:border-slate-700/70 bg-slate-50/85 dark:bg-slate-800/60 p-4 space-y-3">
                    <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                      Official Step-by-Step Value Points
                    </div>
                    <ol className="space-y-1.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                      {item.markingSchemeSteps.map((step, idx) => (
                        <li key={idx} className="leading-relaxed">
                          <span className="font-mono font-semibold text-sky-700 dark:text-cyan-400 mr-2 tabular-nums">
                            {idx + 1}.
                          </span>
                          {step}
                        </li>
                      ))}
                    </ol>
                    <div className="pt-2 border-t border-slate-200/70 dark:border-slate-700/60 text-xs text-slate-700 dark:text-slate-300">
                      <strong className="text-slate-900 dark:text-white">Examiner Tip:</strong>{' '}
                      {item.examinerTip}
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
