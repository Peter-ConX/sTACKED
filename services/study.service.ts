import type { StudyDifficulty, StudyMaterial, MaterialType } from '@/types';
import { apiRequest } from '@/services/api';
import { delay } from '@/utils/delay';

export interface StudyPack {
  quizzes: number;
  flashcards: number;
  mockExams: number;
  explanations: number;
  revisionPlans: number;
  xpReward: number;
}

const XP_BY_DIFFICULTY: Record<StudyDifficulty, number> = {
  easy: 50,
  medium: 100,
  hard: 180,
  extreme: 300,
};

export const studyService = {
  async generatePack(_materialId: string, difficulty: StudyDifficulty): Promise<StudyPack> {
    const { data } = await apiRequest(async () => {
      await delay(1200);
      return {
        quizzes: 15,
        flashcards: 24,
        mockExams: 1,
        explanations: 8,
        revisionPlans: 1,
        xpReward: XP_BY_DIFFICULTY[difficulty],
      };
    });
    return data;
  },

  async parseUpload(fileName: string, type: MaterialType): Promise<StudyMaterial> {
    const { data } = await apiRequest(async () => {
      await delay(1000);
      return {
        id: `mat-${Date.now()}`,
        title: fileName.replace(/\.[^.]+$/, '') || 'New Study Material',
        type,
        uploadedAt: new Date().toISOString(),
        progress: 0,
        xpEarned: 0,
      };
    });
    return data;
  },
};

export const QUIZ_QUESTIONS = [
  {
    q: 'What is the primary function of demand in microeconomics?',
    options: ['Production scheduling', 'Consumer willingness at various prices', 'Tax policy', 'Currency exchange'],
    correct: 1,
  },
  {
    q: 'Elastic demand means quantity changes ___ than price.',
    options: ['Less', 'More', 'Equally', 'Never'],
    correct: 1,
  },
  {
    q: 'Opportunity cost represents:',
    options: ['Sunk expenses', 'The next best alternative foregone', 'Inflation rate', 'GDP growth'],
    correct: 1,
  },
] as const;
