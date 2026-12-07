export type ScienceUnit = 'Chemistry' | 'Biology' | 'Physics';

export interface ChapterMCQ {
  id: string;
  question: string;
  type: 'Activity / Concept' | 'Reaction / Law' | 'Assertion-Reason' | 'Numerical / Visual' | 'Competency / Case';
  assertion?: string;
  reason?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface ChapterTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface ChapterActivity {
  activityId: string;
  title: string;
  observation: string;
  boardTakeaway: string;
}

export interface ChapterEquation {
  label: string;
  expression: string;
  unitOrNote: string;
}

export interface ChapterDiagramCue {
  title: string;
  labelsToMark: string[];
  diagramType:
    | 'electrolysis'
    | 'chlor-alkali'
    | 'thermite'
    | 'soap-micelle'
    | 'nephron'
    | 'reflex-arc'
    | 'flower-ls'
    | 'punnett'
    | 'trophic-pyramid'
    | 'concave-ray'
    | 'prism-refraction'
    | 'circuit-ohms'
    | 'solenoid-field';
}

export interface ChapterData {
  id: number;
  title: string;
  unit: ScienceUnit;
  unitCode: string;
  ncertRef: string;
  weightage: string;
  bigPicture: string[];
  keySections: {
    heading: string;
    bullets: string[];
  }[];
  tables: ChapterTable[];
  ncertActivities: ChapterActivity[];
  boardTraps: {
    title: string;
    content: string;
  }[];
  equationsAndFormulas: ChapterEquation[];
  diagramCues: ChapterDiagramCue[];
  recap30Sec: string[];
  audioTranscript: string;
  mcqs: ChapterMCQ[];
}

export type QuestionMarks = 1 | 2 | 3 | 4 | 5;
export type DifficultyLevel = 'Standard Board' | 'Competency / HOTS' | 'Topper Indirect';

export interface PYQItem {
  id: string;
  year: number;
  chapterId: number;
  unit: ScienceUnit;
  marks: QuestionMarks;
  category: 'Past Paper' | 'Most Repeated' | '2027 Predicted' | 'Indirect Competitive';
  frequencyCount?: number;
  yearsAppeared?: number[];
  question: string;
  markingSchemeSteps: string[];
  finalAnswer: string;
  examinerTip: string;
}

export interface MockQuestion {
  id: string;
  questionNumber: number;
  subject: 'Science';
  unit: ScienceUnit;
  sectionCode: 'A' | 'B' | 'C';
  section: string;
  marks: 1 | 2 | 3 | 4 | 5;
  difficulty: DifficultyLevel;
  questionType:
    | 'MCQ'
    | 'Assertion-Reason'
    | 'Very Short Answer (2M)'
    | 'Short Answer (3M)'
    | 'Case-Based (4M)'
    | 'Long Answer (5M)';
  chapterOrText: string;
  passageOrContext?: string;
  assertion?: string;
  reason?: string;
  prompt: string;
  internalChoicePrompt?: string;
  options?: string[];
  correctOptionIndex?: number;
  stepByStepSolution: {
    stepLabel: string;
    marksAwarded: string;
    detail: string;
  }[];
  keyValuePoints: string[];
}
