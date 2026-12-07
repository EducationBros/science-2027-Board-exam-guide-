import { CHEMISTRY_CHAPTERS } from './chaptersChemistry';
import { BIOLOGY_CHAPTERS } from './chaptersBiology';
import { PHYSICS_CHAPTERS } from './chaptersPhysics';
import { ChapterData } from '../types/curriculum';

export const ALL_CHAPTERS: ChapterData[] = [
  ...CHEMISTRY_CHAPTERS,
  ...BIOLOGY_CHAPTERS,
  ...PHYSICS_CHAPTERS,
];

export const CHAPTER_BY_ID: Record<number, ChapterData> = Object.fromEntries(
  ALL_CHAPTERS.map((ch) => [ch.id, ch])
);
