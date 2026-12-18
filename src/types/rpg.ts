export type RealmTier = 'Học đồ' | 'Kiếm sĩ' | 'Tông sư';

export interface LearnerProfile {
  name: string;
  title: string;
  realm: RealmTier;
  level: number;
  exp: number;
  nextLevelExp: number;
  streakDays: number;
  wordsMastered: number;
  hanziWritten: number;
  dailyGoalMinutes: number;
  minutesToday: number;
}

export interface HskUnit {
  id: string;
  level: 1 | 2 | 3 | 4 | 5 | 6;
  title: string;
  subtitle: string;
  progress: number; // 0 - 100
  wordCount: number;
  status: 'completed' | 'active' | 'locked';
}

export interface VocabCard {
  id: string;
  hanzi: string;
  pinyin: string;
  meaningVi: string;
  hskLevel: number;
  exampleHanzi: string;
  examplePinyin: string;
  exampleVi: string;
  mastered: boolean;
}

export interface DailyQuest {
  id: string;
  title: string;
  rewardExp: number;
  current: number;
  target: number;
  completed: boolean;
  route: string;
}
