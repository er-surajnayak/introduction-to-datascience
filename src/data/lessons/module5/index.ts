import { LessonContent } from '@/types/lesson';
import { topic5_1 } from './topic5_1';
import { topic5_2 } from './topic5_2';
import { topic5_3 } from './topic5_3';
import { topic5_4 } from './topic5_4';
import { topic5_5 } from './topic5_5';
import { topic5_6 } from './topic5_6';

export const module5Lessons: Record<string, LessonContent> = {
  'linear-regression-theory-and-loss': topic5_1,
  'm5-t1': topic5_1,
  'multiple-linear-regression': topic5_2,
  'multiple-linear-regression-and-matrix-form': topic5_2,
  'm5-t2': topic5_2,
  'feature-scaling-and-standardization': topic5_3,
  'm5-t3': topic5_3,
  'model-training-and-overfitting': topic5_4,
  'm5-t4': topic5_4,
  'prediction-residuals-and-interpretation': topic5_5,
  'm5-t5': topic5_5,
  'introduction-to-scikit-learn': topic5_6,
  'm5-t6': topic5_6,
};

export const module5LessonList: LessonContent[] = [
  topic5_1,
  topic5_2,
  topic5_3,
  topic5_4,
  topic5_5,
  topic5_6,
];

export function getModule5Lesson(slugOrId: string): LessonContent | undefined {
  return module5Lessons[slugOrId];
}

export { topic5_1, topic5_2, topic5_3, topic5_4, topic5_5, topic5_6 };
