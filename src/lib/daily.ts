import type { DailyChallenge, GameMode } from '@/types';

function seededRandom(seed: number): number {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function dateToSeed(dateStr: string): number {
  const parts = dateStr.split('-').map(Number);
  return parts[0] * 10000 + parts[1] * 100 + parts[2];
}

export function generateDailyChallenge(dateStr: string): DailyChallenge {
  const seed = dateToSeed(dateStr);
  const rand = seededRandom(seed);

  const modes: GameMode[] = ['classic', 'whack', 'sequence'];
  const mode = modes[Math.floor(rand * 3)];

  let targetScore: number;
  let description: string;

  switch (mode) {
    case 'classic':
      targetScore = 250 + Math.floor(seededRandom(seed + 1) * 100); // 250-350ms
      description = `클래식 모드에서 평균 ${targetScore}ms 이하 달성하기`;
      break;
    case 'whack':
      targetScore = 8 + Math.floor(seededRandom(seed + 1) * 6); // 8-13
      description = `두더지 모드에서 ${targetScore}마리 이상 잡기`;
      break;
    case 'sequence':
      targetScore = 5000 + Math.floor(seededRandom(seed + 1) * 5000); // 5-10초
      description = `순서 모드에서 ${(targetScore / 1000).toFixed(1)}초 이내에 클리어`;
      break;
  }

  return {
    date: dateStr,
    mode,
    targetScore,
    description,
    completed: false,
  };
}

export function getTodayString(): string {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
}

export function checkChallengeComplete(challenge: DailyChallenge, score: number): boolean {
  switch (challenge.mode) {
    case 'classic':
    case 'sequence':
      return score <= challenge.targetScore;
    case 'whack':
      return score >= challenge.targetScore;
  }
}
