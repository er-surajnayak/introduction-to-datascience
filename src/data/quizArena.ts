import { module1LessonList } from '@/data/lessons/module1';
import { module2LessonList } from '@/data/lessons/module2';
import { module3LessonList } from '@/data/lessons/module3';
import { module4LessonList } from '@/data/lessons/module4';
import { module5LessonList } from '@/data/lessons/module5';
import { courseConfig } from '@/data/courseData';
import { LessonContent } from '@/types/lesson';

export interface ArenaQuestion {
  /** Globally unique: moduleId/topicSlug/questionId */
  uid: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  moduleId: string;
  moduleNumber: number;
  moduleTitle: string;
  topicNumber: string;
  topicTitle: string;
  topicSlug: string;
}

export interface ArenaModule {
  moduleId: string;
  moduleNumber: number;
  title: string;
  questionCount: number;
  topicCount: number;
}

const LESSON_LISTS: Record<string, LessonContent[]> = {
  'module-1': module1LessonList,
  'module-2': module2LessonList,
  'module-3': module3LessonList,
  'module-4': module4LessonList,
  'module-5': module5LessonList,
};

function buildPool(): ArenaQuestion[] {
  const pool: ArenaQuestion[] = [];
  for (const mod of courseConfig.modules) {
    const lessons = LESSON_LISTS[mod.id] || [];
    for (const lesson of lessons) {
      for (const q of lesson.quiz || []) {
        pool.push({
          uid: `${mod.id}/${lesson.slug}/${q.id}`,
          question: q.question,
          options: q.options,
          correctIndex: q.correctIndex,
          explanation: q.explanation,
          moduleId: mod.id,
          moduleNumber: mod.moduleNumber,
          moduleTitle: mod.title,
          topicNumber: lesson.topicNumber,
          topicTitle: lesson.title,
          topicSlug: lesson.slug,
        });
      }
    }
  }
  return pool;
}

export const allArenaQuestions: ArenaQuestion[] = buildPool();

export const arenaModules: ArenaModule[] = courseConfig.modules.map((mod) => ({
  moduleId: mod.id,
  moduleNumber: mod.moduleNumber,
  title: mod.title,
  questionCount: allArenaQuestions.filter((q) => q.moduleId === mod.id).length,
  topicCount: (LESSON_LISTS[mod.id] || []).length,
}));

export function questionsForModule(moduleId: string): ArenaQuestion[] {
  return allArenaQuestions.filter((q) => q.moduleId === moduleId);
}

/** Fisher-Yates shuffle, returns a new array. */
export function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export interface PreparedQuestion extends ArenaQuestion {
  /** Options in display order; correctDisplayIndex points at the right one. */
  displayOptions: string[];
  correctDisplayIndex: number;
}

/** Shuffle question order, take `count`, shuffle each question's options. */
export function prepareQuiz(pool: ArenaQuestion[], count: number): PreparedQuestion[] {
  return shuffle(pool)
    .slice(0, Math.min(count, pool.length))
    .map((q) => {
      const order = shuffle(q.options.map((_, i) => i));
      return {
        ...q,
        displayOptions: order.map((i) => q.options[i]),
        correctDisplayIndex: order.indexOf(q.correctIndex),
      };
    });
}
