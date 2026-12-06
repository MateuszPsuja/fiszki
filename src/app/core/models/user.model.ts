import type { AvatarConfig } from 'avatar-workspace/src/libs/avatar-player/src/index';

export interface UserProfile {
  id: string;
  name: string;
  avatarConfig: AvatarConfig;
  createdAt: string; // ISO date
}

export interface UserStats {
  userId: string;
  subjectScores: Record<string, SubjectScore>;
  history: QuizHistoryEntry[];
}

export interface SubjectScore {
  subjectId: string;
  completedWords: string[];
  bestScore: number;
  totalAttempts: number;
}

export interface QuizHistoryEntry {
  date: string;
  score: number;
  mistakes: number;
  time: string;
  mode: 'pl-en' | 'en-pl';
  subjectId: string;
}