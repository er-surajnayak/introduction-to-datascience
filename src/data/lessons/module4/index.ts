import { LessonContent } from '@/types/lesson';
import { topic4_1 } from './topic4_1';
import { topic4_2 } from './topic4_2';
import { topic4_3 } from './topic4_3';
import { topic4_4 } from './topic4_4';
import { topic4_5 } from './topic4_5';
import { topic4_6 } from './topic4_6';

export const module4Lessons: Record<string, LessonContent> = {
  'introduction-to-time-series': topic4_1,
  'm4-t1': topic4_1,
  'topic-1': topic4_1,
  'trends-and-stationarity': topic4_2,
  'm4-t2': topic4_2,
  'topic-2': topic4_2,
  'moving-averages': topic4_3,
  'moving-averages-sma-ema': topic4_3,
  'm4-t3': topic4_3,
  'topic-3': topic4_3,
  'exponential-smoothing': topic4_4,
  'm4-t4': topic4_4,
  'topic-4': topic4_4,
  'seasonality-and-cycle-analysis': topic4_5,
  'm4-t5': topic4_5,
  'topic-5': topic4_5,
  'autocorrelation-acf-pacf': topic4_6,
  'autocorrelation-and-acf-pacf': topic4_6,
  'm4-t6': topic4_6,
  'topic-6': topic4_6,
};

export const module4LessonList: LessonContent[] = [
  topic4_1,
  topic4_2,
  topic4_3,
  topic4_4,
  topic4_5,
  topic4_6,
];

export function getModule4Lesson(slugOrId: string): LessonContent | undefined {
  return module4Lessons[slugOrId];
}

export { topic4_1, topic4_2, topic4_3, topic4_4, topic4_5, topic4_6 };
