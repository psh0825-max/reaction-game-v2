import type { Achievement, AchievementId, GameResult } from '@/types';
import { getAllResults, getAchievements, unlockAchievement } from './db';

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'first_game', name: '첫 발걸음', description: '첫 번째 게임 완료', emoji: '🎮', condition: '아무 게임이나 1회 플레이' },
  { id: 'legend_grade', name: '전설의 반응속도', description: '클래식 모드에서 전설 등급 달성', emoji: '⚡', condition: '200ms 미만 기록' },
  { id: 'speed_demon', name: '스피드 데몬', description: '클래식 모드 평균 250ms 이하', emoji: '😈', condition: '5라운드 평균 250ms 이하' },
  { id: 'centurion', name: '백전노장', description: '총 100게임 플레이', emoji: '🏅', condition: '누적 100게임' },
  { id: 'whack_master', name: '두더지 사냥꾼', description: '두더지 모드에서 12마리 이상 잡기', emoji: '🔨', condition: '한 게임에서 12마리 이상' },
  { id: 'sequence_pro', name: '순서 마스터', description: '순서 모드 5초 이내 클리어', emoji: '🔢', condition: '10개를 5초 안에' },
  { id: 'daily_streak_3', name: '3일 연속', description: '3일 연속 플레이', emoji: '🔥', condition: '3일 연속 접속' },
  { id: 'daily_streak_7', name: '일주일 전사', description: '7일 연속 플레이', emoji: '⭐', condition: '7일 연속 접속' },
  { id: 'all_modes', name: '만능 선수', description: '모든 게임 모드 플레이', emoji: '🎯', condition: '클래식, 두더지, 순서 모두 1회 이상' },
  { id: 'perfectionist', name: '완벽주의자', description: '두더지 모드 정확도 100%', emoji: '💎', condition: '놓침 0으로 게임 완료' },
];

export async function checkAndUnlockAchievements(newResult: GameResult): Promise<AchievementId[]> {
  const results = await getAllResults();
  const unlocked = await getAchievements();
  const unlockedIds = new Set(unlocked.map(a => a.id));
  const newlyUnlocked: AchievementId[] = [];

  async function tryUnlock(id: AchievementId, condition: boolean) {
    if (!unlockedIds.has(id) && condition) {
      await unlockAchievement(id);
      newlyUnlocked.push(id);
    }
  }

  // first_game
  await tryUnlock('first_game', true);

  // legend_grade
  if (newResult.mode === 'classic') {
    const classic = newResult.details as { rounds: number[] };
    await tryUnlock('legend_grade', classic.rounds.some(r => r < 200));
    const avg = classic.rounds.reduce((a, b) => a + b, 0) / classic.rounds.length;
    await tryUnlock('speed_demon', avg <= 250);
  }

  // centurion
  await tryUnlock('centurion', results.length >= 100);

  // whack_master
  if (newResult.mode === 'whack') {
    const whack = newResult.details as { score: number; misses: number };
    await tryUnlock('whack_master', whack.score >= 12);
    await tryUnlock('perfectionist', whack.misses === 0 && whack.score > 0);
  }

  // sequence_pro
  if (newResult.mode === 'sequence') {
    const seq = newResult.details as { totalTime: number };
    await tryUnlock('sequence_pro', seq.totalTime <= 5000);
  }

  // all_modes
  const modes = new Set(results.map(r => r.mode));
  modes.add(newResult.mode);
  await tryUnlock('all_modes', modes.size >= 3);

  // streaks
  const dates = new Set(results.map(r => r.date));
  dates.add(newResult.date);
  const sortedDates = Array.from(dates).sort();
  let maxStreak = 1;
  let currentStreak = 1;
  for (let i = 1; i < sortedDates.length; i++) {
    const prev = new Date(sortedDates[i - 1]);
    const curr = new Date(sortedDates[i]);
    const diff = (curr.getTime() - prev.getTime()) / (1000 * 60 * 60 * 24);
    if (diff === 1) {
      currentStreak++;
      maxStreak = Math.max(maxStreak, currentStreak);
    } else if (diff > 1) {
      currentStreak = 1;
    }
  }
  await tryUnlock('daily_streak_3', maxStreak >= 3);
  await tryUnlock('daily_streak_7', maxStreak >= 7);

  return newlyUnlocked;
}
