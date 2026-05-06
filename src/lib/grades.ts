import type { Grade } from '@/types';

export function getGrade(ms: number): Grade {
  if (ms < 200) return { key: 'legend', label: '전설!', emoji: '⚡', color: '#FFD700' };
  if (ms < 300) return { key: 'fast', label: '빠름!', emoji: '🔥', color: '#00E5A0' };
  if (ms < 400) return { key: 'normal', label: '보통', emoji: '👍', color: '#00B4D8' };
  return { key: 'slow', label: '느림', emoji: '🐢', color: '#FF6B6B' };
}

export function getGradeClass(key: string): string {
  switch (key) {
    case 'legend': return 'text-yellow-400 bg-yellow-400/10';
    case 'fast': return 'text-emerald-400 bg-emerald-400/10';
    case 'normal': return 'text-cyan-400 bg-cyan-400/10';
    case 'slow': return 'text-red-400 bg-red-400/10';
    default: return '';
  }
}

export function formatTime(ms: number): string {
  if (ms >= 1000) return (ms / 1000).toFixed(2) + '초';
  return ms + 'ms';
}
