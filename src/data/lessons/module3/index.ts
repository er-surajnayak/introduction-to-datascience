import { LessonContent } from '@/types/lesson';
import { topic3_1 } from './topic3_1';
import { topic3_2 } from './topic3_2';
import { topic3_3 } from './topic3_3';
import { topic3_4 } from './topic3_4';
import { topic3_5 } from './topic3_5';
import { topic3_6 } from './topic3_6';
import { topic3_7 } from './topic3_7';
import { topic3_8 } from './topic3_8';
import { topic3_9 } from './topic3_9';
import { topic3_10 } from './topic3_10';
import { topic3_11 } from './topic3_11';

export const module3Lessons: Record<string, LessonContent> = {
  'descriptive-statistics': topic3_1,
  'm3-t1': topic3_1,
  'topic-1': topic3_1,
  'distributions': topic3_2,
  'distributions-and-skewness': topic3_2,
  'm3-t2': topic3_2,
  'topic-2': topic3_2,
  'data-visualization': topic3_3,
  'data-visualization-and-chart-selection': topic3_3,
  'visualization': topic3_3,
  'm3-t3': topic3_3,
  'topic-3': topic3_3,
  'correlation': topic3_4,
  'correlation-and-multicollinearity': topic3_4,
  'm3-t4': topic3_4,
  'topic-4': topic3_4,
  'covariance-matrices': topic3_5,
  'covariance': topic3_5,
  'm3-t5': topic3_5,
  'topic-5': topic3_5,
  'feature-analysis': topic3_6,
  'm3-t6': topic3_6,
  'topic-6': topic3_6,
  'probability-distributions': topic3_7,
  'm3-t7': topic3_7,
  'topic-7': topic3_7,
  'hypothesis-testing': topic3_8,
  'm3-t8': topic3_8,
  'topic-8': topic3_8,
  'anova': topic3_9,
  'm3-t9': topic3_9,
  'topic-9': topic3_9,
  'confidence-intervals-and-p-values': topic3_10,
  'confidence-intervals': topic3_10,
  'm3-t10': topic3_10,
  'topic-10': topic3_10,
  'statistical-modelling': topic3_11,
  'statistical-modeling': topic3_11,
  'm3-t11': topic3_11,
  'topic-11': topic3_11,
};

export const module3LessonList: LessonContent[] = [
  topic3_1,
  topic3_2,
  topic3_3,
  topic3_4,
  topic3_5,
  topic3_6,
  topic3_7,
  topic3_8,
  topic3_9,
  topic3_10,
  topic3_11,
];

export function getModule3Lesson(slugOrId: string): LessonContent | undefined {
  return module3Lessons[slugOrId];
}

export {
  topic3_1,
  topic3_2,
  topic3_3,
  topic3_4,
  topic3_5,
  topic3_6,
  topic3_7,
  topic3_8,
  topic3_9,
  topic3_10,
  topic3_11,
};
