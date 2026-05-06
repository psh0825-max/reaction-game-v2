// ===== Game Types =====
export type GameMode = 'classic' | 'whack' | 'sequence';

export interface GameResult {
  id: string;
  mode: GameMode;
  score: number; // ms for classic/sequence, count for whack
  details: ClassicResult | WhackResult | SequenceResult;
  timestamp: number;
  date: string; // YYYY-MM-DD
  userId?: string;
}

export interface ClassicResult {
  rounds: number[];
  average: number;
  best: number;
  worst: number;
  grade: Grade;
}

export interface WhackResult {
  score: number;
  misses: number;
  accuracy: number;
}

export interface SequenceResult {
  totalTime: number;
  times: number[];
  averagePerTarget: number;
}

export type GradeKey = 'legend' | 'fast' | 'normal' | 'slow';

export interface Grade {
  key: GradeKey;
  label: string;
  emoji: string;
  color: string;
}

// ===== User =====
export interface User {
  id: string;
  name: string;
  email: string;
  picture?: string;
  provider: 'google' | 'guest';
}

// ===== Leaderboard =====
export interface LeaderboardEntry {
  userId: string;
  userName: string;
  userPicture?: string;
  mode: GameMode;
  score: number;
  timestamp: number;
}

// ===== Achievements =====
export type AchievementId =
  | 'first_game'
  | 'legend_grade'
  | 'speed_demon'
  | 'centurion'
  | 'whack_master'
  | 'sequence_pro'
  | 'daily_streak_3'
  | 'daily_streak_7'
  | 'all_modes'
  | 'perfectionist';

export interface Achievement {
  id: AchievementId;
  name: string;
  description: string;
  emoji: string;
  condition: string;
}

export interface UserAchievement {
  id: AchievementId;
  unlockedAt: number;
}

// ===== Daily Challenge =====
export interface DailyChallenge {
  date: string; // YYYY-MM-DD
  mode: GameMode;
  targetScore: number;
  description: string;
  completed: boolean;
  bestScore?: number;
}

// ===== Settings =====
export interface AppSettings {
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  theme: 'dark' | 'light';
}

// ===== Stats =====
export interface GameStats {
  totalGames: number;
  totalByMode: Record<GameMode, number>;
  bestByMode: Record<GameMode, number | null>;
  averageByMode: Record<GameMode, number | null>;
  recentGames: GameResult[];
  streakDays: number;
  lastPlayedDate: string | null;
}
