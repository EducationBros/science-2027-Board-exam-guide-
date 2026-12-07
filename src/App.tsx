import { useEffect, useState } from 'react';
import { Sun, Moon, Bot, BookOpen, CheckSquare, Sparkles } from 'lucide-react';
import { ALL_CHAPTERS, CHAPTER_BY_ID } from './data/allChapters';
import { ScienceUnit } from './types/curriculum';
import { ChapterNotesView } from './components/ChapterNotesView';
import { PYQArchiveView } from './components/PYQArchiveView';
import { MockExamView } from './components/MockExamView';
import { GeminiTutorDrawer } from './components/GeminiTutorDrawer';

type MainTab = 'notes' | 'pyqs' | 'mock' | 'syllabus';

const LIGHT_WALLPAPER = '/src/assets/images/wallpaper_science_light_1796652004537.jpg';
const DARK_WALLPAPER = '/src/assets/images/wallpaper_science_dark_1796652005563.jpg';

export default function App() {
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('vigyan_theme') === 'dark';
    }
    return false;
  });

  const [activeTab, setActiveTab] = useState<MainTab>('notes');
  const [selectedChapterId, setSelectedChapterId] = useState<number>(1);
  const [unitFilter, setUnitFilter] = useState<'All' | ScienceUnit>('All');

  const [tutorOpen, setTutorOpen] = useState(false);
  const [queuedPrompt, setQueuedPrompt] = useState<{
    id: number;
    text: string;
    activeQuestion?: string;
    openVoice?: boolean;
  } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('vigyan_theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('vigyan_theme', 'light');
    }
  }, [darkMode]);

  const activeChapter = CHAPTER_BY_ID[selectedChapterId] ?? ALL_CHAPTERS[0];

  const handleAskTutor = (promptText: string, activeQuestion?: string, openVoice?: boolean) => {
    setTutorOpen(true);
    setQueuedPrompt({
      id: Date.now(),
      text: promptText,
      activeQuestion,
      openVoice,
    });
  };

  const visibleChapters =
    unitFilter === 'All'
      ? ALL_CHAPTERS
      : ALL_CHAPTERS.filter((c) => c.unit === unitFilter);

  const navItems: { id: MainTab; label: string }[] = [
    { id: 'notes', label: 'Master Notes' },
    { id: 'pyqs', label: '10-Yr PYQs' },
    { id: 'mock', label: 'Mock Exams' },
    { id: 'syllabus', label: '2027 Syllabus' },
  ];

  return (
    <div className="min-h-screen relative text-slate-900 dark:text-slate-100 transition-colors duration-200">
      {/* Dual-Theme Science Wallpaper Canvas (Distinct Light & Dark Artwork, clearly visible) */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden no-print">
        <img
          src={darkMode ? DARK_WALLPAPER : LIGHT_WALLPAPER}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover transition-opacity duration-300"
        />
        <div
          className={`absolute inset-0 transition-colors duration-300 ${
            darkMode
              ? 'bg-slate-950/30'
              : 'bg-white/22'
          }`}
        />
      </div>

      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 dark:border-slate-800/80 bg-white/80 dark:bg-slate-950/75 backdrop-blur-md no-print">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => setActiveTab('notes')}
            className="font-display text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            Vigyan 2027
          </button>

          {/* Zone 2: 4 Single-line Navigation Links */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'border-sky-600 dark:border-cyan-400 text-slate-900 dark:text-white font-semibold'
                      : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => setTutorOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold bg-slate-900 hover:bg-slate-800 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Bot className="w-3.5 h-3.5" />
              <span>Ask AI Tutor</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Bar (below header, compact) */}
      <div className="md:hidden border-b border-slate-200/80 dark:border-slate-800/80 bg-white/82 dark:bg-slate-950/78 backdrop-blur-md px-4 py-2 flex items-center gap-2 overflow-x-auto no-print">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveTab(item.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === item.id
                ? 'bg-sky-600 dark:bg-cyan-500 text-white dark:text-slate-950'
                : 'text-slate-700 dark:text-slate-200'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Workspace Utility Strip (Wallpaper Theme Switch + Active Scope Metadata) */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 pt-5 no-print">
        <div className="rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/76 dark:bg-slate-950/68 backdrop-blur-md px-5 py-3 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300">
            <span className="font-semibold text-slate-900 dark:text-slate-100">
              CBSE Class 10 Board Master
            </span>
            <span aria-hidden="true">·</span>
            <span>2026–27 Rationalised NCERT Syllabus</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">13 Prescribed Chapters</span>
          </div>

          <button
            type="button"
            onClick={() => setDarkMode((prev) => !prev)}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white/90 dark:bg-slate-900/90 text-xs font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {darkMode ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span>Switch to Light Wallpaper</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-sky-700" />
                <span>Switch to Dark Cosmos Wallpaper</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Main Content Container */}
      <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-6">
        {activeTab === 'notes' && (
          <div className="flex flex-col lg:flex-row gap-6 items-start">
            {/* Left Chapter Index Rail */}
            <aside className="w-full lg:w-76 shrink-0 rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/80 dark:bg-slate-950/72 backdrop-blur-md p-4 space-y-4 lg:sticky lg:top-22 no-print">
              <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200/70 dark:border-slate-700/60">
                <span className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  13 NCERT Chapters
                </span>
                <span className="text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                  {selectedChapterId}/13
                </span>
              </div>

              {/* Unit Filter Segmented Buttons */}
              <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100/90 dark:bg-slate-900/90 rounded-xl">
                {(['All', 'Chemistry', 'Biology', 'Physics'] as const).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnitFilter(u)}
                    className={`py-1.5 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                      unitFilter === u
                        ? 'bg-white dark:bg-slate-800 text-slate-900 dark:text-cyan-300 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {u === 'Chemistry' ? 'Chem' : u === 'Biology' ? 'Bio' : u === 'Physics' ? 'Phys' : 'All'}
                  </button>
                ))}
              </div>

              {/* Chapter List */}
              <div className="space-y-1.5 max-h-[62vh] overflow-y-auto pr-1">
                {visibleChapters.map((ch) => {
                  const active = ch.id === selectedChapterId;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setSelectedChapterId(ch.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl border text-xs transition-colors flex items-start gap-2.5 cursor-pointer ${
                        active
                          ? 'border-sky-500/80 dark:border-cyan-400/70 bg-sky-50/90 dark:bg-cyan-950/50 text-sky-950 dark:text-cyan-100 font-semibold'
                          : 'border-transparent hover:bg-slate-100/80 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                      }`}
                    >
                      <span className="font-mono text-[11px] text-sky-700 dark:text-cyan-400 mt-0.5 tabular-nums shrink-0">
                        {String(ch.id).padStart(2, '0')}.
                      </span>
                      <div className="min-w-0">
                        <div className="leading-snug">{ch.title}</div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 font-normal mt-0.5">
                          {ch.unit} · {ch.weightage}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Right Active Chapter Sheet */}
            <div className="flex-1 min-w-0 w-full">
              <ChapterNotesView
                chapter={activeChapter}
                totalChapters={ALL_CHAPTERS.length}
                onSelectChapter={(id) => {
                  setSelectedChapterId(id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onAskTutor={(prompt) => handleAskTutor(prompt)}
              />
            </div>
          </div>
        )}

        {activeTab === 'pyqs' && (
          <PYQArchiveView onAskTutor={(prompt) => handleAskTutor(prompt)} />
        )}

        {activeTab === 'mock' && (
          <MockExamView
            onAskTutor={(prompt, activeQ, openVoice) =>
              handleAskTutor(prompt, activeQ, openVoice)
            }
          />
        )}

        {activeTab === 'syllabus' && (
          <div className="space-y-6">
            <section className="rounded-2xl border border-slate-200/80 dark:border-slate-700/70 bg-white/82 dark:bg-slate-900/78 backdrop-blur-md p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-4 border-b border-slate-200/70 dark:border-slate-700/60">
                <div>
                  <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    CBSE Code 086 · Theory 80 Marks + Internal Assessment 20 Marks
                  </div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-1">
                    2026–27 Rationalised NCERT Curriculum & Unit Blueprint
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    handleAskTutor(
                      'Create a smart 14-day revision schedule covering all 13 CBSE Class 10 Science chapters by Board weightage.'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-sky-600 hover:bg-sky-700 dark:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-950 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Generate 14-Day Revision Plan</span>
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {(['Chemistry', 'Biology', 'Physics'] as const).map((unit) => {
                  const unitChapters = ALL_CHAPTERS.filter((c) => c.unit === unit);
                  const totalMarks =
                    unit === 'Chemistry' ? '25 Marks' : unit === 'Biology' ? '30 Marks' : '25 Marks';
                  return (
                    <div
                      key={unit}
                      className="rounded-xl border border-slate-200/80 dark:border-slate-700/70 bg-slate-50/75 dark:bg-slate-800/55 p-5 space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                          {unit}
                        </h3>
                        <span className="font-mono text-xs font-semibold text-sky-700 dark:text-cyan-400 tabular-nums">
                          {totalMarks}
                        </span>
                      </div>
                      <ul className="space-y-2">
                        {unitChapters.map((c) => (
                          <li key={c.id}>
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedChapterId(c.id);
                                setActiveTab('notes');
                              }}
                              className="w-full text-left flex items-center justify-between gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200 hover:text-sky-700 dark:hover:text-cyan-300 transition-colors cursor-pointer"
                            >
                              <span>
                                <span className="font-mono text-xs mr-1.5 tabular-nums">
                                  {String(c.id).padStart(2, '0')}.
                                </span>
                                {c.title}
                              </span>
                              <BookOpen className="w-3.5 h-3.5 shrink-0 opacity-60" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-xl border border-amber-300/80 dark:border-amber-500/40 bg-amber-50/75 dark:bg-amber-950/30 p-5 space-y-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 dark:text-amber-300">
                  <CheckSquare className="w-4 h-4" />
                  <span>Excluded / Deleted Topics (2026–27 Rationalised Syllabus Safeguard)</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                  To save study time, these deleted chapters/subtopics are excluded from all 2027 notes and drills: Periodic Classification of Elements (full chapter), Sources of Energy (full chapter), Sustainable Management of Natural Resources (full chapter), Evolution & Speciation (Ch. 8), and Electric Motor / Electromagnetic Induction / AC-DC Generators (Ch. 13).
                </p>
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="max-w-[1440px] mx-auto px-4 sm:px-6 pb-8 pt-2 no-print">
        <div className="rounded-2xl border border-slate-200/70 dark:border-slate-800/70 bg-white/70 dark:bg-slate-950/65 backdrop-blur-md px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
          <span>Vigyan 2027 · CBSE Class 10 Science (Code 086) Board Preparation Suite</span>
          <span>2026–27 Rationalised NCERT Edition</span>
        </div>
      </footer>

      {/* Context-Aware Gemini Tutor Drawer */}
      <GeminiTutorDrawer
        isOpen={tutorOpen}
        onClose={() => setTutorOpen(false)}
        queuedPrompt={queuedPrompt}
        context={{
          activeView: activeTab,
          chapterNumber: activeTab === 'notes' ? activeChapter.id : undefined,
          chapterTitle: activeTab === 'notes' ? activeChapter.title : undefined,
          chapterUnit: activeTab === 'notes' ? activeChapter.unit : undefined,
          mockSubject: activeTab === 'mock' ? 'Science (Code 086)' : undefined,
        }}
      />
    </div>
  );
}
