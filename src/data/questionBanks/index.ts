import { module1QuestionBank, ModuleQuestionBank, QuestionBankItem } from './module1';
import { module2QuestionBank } from './module2';
import { module3QuestionBank } from './module3';
import { module4QuestionBank } from './module4';
import { module5QuestionBank } from './module5';

export type { ModuleQuestionBank, QuestionBankItem };

export const allQuestionBanks: Record<string, ModuleQuestionBank> = {
  'module-1': module1QuestionBank,
  'module-2': module2QuestionBank,
  'module-3': module3QuestionBank,
  'module-4': module4QuestionBank,
  'module-5': module5QuestionBank,
};

export function getQuestionBankByModuleId(moduleId: string): ModuleQuestionBank | undefined {
  return allQuestionBanks[moduleId];
}
