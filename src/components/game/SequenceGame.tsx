'use client';

import { useState, useRef, useCallback, useMemo } from 'react';
import { motion } from 'framer-motion';
import { playClickSound, playSuccessSound, playGameOverSound, vibrate } from '@/lib/sound';
import { saveResult, updateLeaderboard } from '@/lib/db';
import { checkAndUnlockAchievements } from '@/lib/achievements';
import { generateId, getTodayDate } from '@/lib/utils';
import AchievementToast from '@/components/ui/AchievementToast';
import AdSlot from '@/components/layout/AdSlot';
import type { AchievementId, SequenceResult } from '@/types';

const SEQ_COUNT = 10;
const COLORS = ['#FF6B6B', '#FFB800', '#00E5A0', '#00B4D8', '#7B61FF', '#FF6B6B', '#FFB800', '#00E5A0', '#00B4D8', '#7B61FF'];

function generatePositions(count: number) {
  const positions: { x: number; y: number }[] = [];
  for (let i = 0; i < count; i++) {
    let x: number, y: number, attempts = 0;
    do {
      x = 10 + Math.random() * 70;
      y = 10 + Math.random() * 70;
      attempts++;
    } while (attempts < 50 && positions.some(p => Math.abs(p.x - x) < 14 && Math.abs(p.y - y) < 14));
    positions.push({ x, y });
  }
  return positions;
}

export default function SequenceGame({ soundEnabled = true, vibrationEnabled = true }: { soundEnabled?: boolean; vibrationEnabled?: boolean }) {
  const [phase, setPhase] = useState<'playing' | 'result'>('playing');
  const [currentTarget, setCurrentTarget] = useState(1);
  const [times, setTimes] = useState<number[]>([]);
  const [newAchievements, setNewAchievements] = useState<AchievementId[]>([]);
  const startTimeRef = useRef(performance.now());
  const segStartRef = useRef(performance.now());

  const positions = useMemo(() => generatePositions(SEQ_COUNT), []);

  const handleHit = useCallback(async (num: number) => {
    if (num !== currentTarget) return;

    const now = performance.now();
    const segTime = Math.round(now - segStartRef.current);
    segStartRef.current = now;
    const newTimes = [...times, segTime];
    setTimes(newTimes);

    if (soundEnabled) playClickSound();
    if (vibrationEnabled) vibrate(20);

    if (num >= SEQ_COUNT) {
      const totalTime = Math.round(now - startTimeRef.current);
      if (soundEnabled) playSuccessSound();

      const avgPerTarget = Math.round(newTimes.reduce((a, b) => a + b, 0) / newTimes.length);
      const details: SequenceResult = { totalTime, times: newTimes, averagePerTarget: avgPerTarget };

      const gameResult = {
        id: generateId(),
        mode: 'sequence' as const,
        score: totalTime,
        details,
        timestamp: Date.now(),
        date: getTodayDate(),
      };

      await saveResult(gameResult);
      await updateLeaderboard({
        userId: 'local',
        userName: '나',
        mode: 'sequence',
        score: totalTime,
        timestamp: Date.now(),
      });

      const unlocked = await checkAndUnlockAchievements(gameResult);
      if (unlocked.length > 0) setNewAchievements(unlocked);

      setPhase('result');
    } else {
      setCurrentTarget(num + 1);
    }
  }, [currentTarget, times, soundEnabled, vibrationEnabled]);

  const restart = () => {
    setCurrentTarget(1);
    setTimes([]);
    setNewAchievements([]);
    startTimeRef.current = performance.now();
    segStartRef.current = performance.now();
    setPhase('playing');
  };

  if (phase === 'result') {
    const totalTime = times.reduce((a, b) => a + b, 0);
    const avg = Math.round(totalTime / times.length);

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center w-full max-w-sm mx-auto py-8"
      >
        <AchievementToast achievementIds={newAchievements} onDone={() => setNewAchievements([])} />

        <span className="text-5xl mb-4">🔢</span>
        <h2 className="text-lg text-slate-400 mb-4">순서 터치 결과</h2>
        <div className="text-6xl font-extrabold text-purple-400 mb-1">
          {(totalTime / 1000).toFixed(2)}<span className="text-xl text-slate-500">초</span>
        </div>

        <div className="flex gap-3 my-6">
          <div className="bg-slate-800/50 rounded-xl px-4 py-3 text-center min-w-[80px]">
            <div className="text-xl font-bold text-emerald-400">{avg}ms</div>
            <div className="text-[11px] text-slate-500 mt-1">평균</div>
          </div>
          <div className="bg-slate-800/50 rounded-xl px-4 py-3 text-center min-w-[80px]">
            <div className="text-xl font-bold text-yellow-400">{Math.min(...times)}ms</div>
            <div className="text-[11px] text-slate-500 mt-1">최빠른</div>
          </div>
        </div>

        <AdSlot format="rectangle" />

        <div className="flex gap-3 w-full mt-4">
          <button onClick={restart} className="flex-1 py-3.5 rounded-xl bg-purple-500 text-white font-bold text-sm hover:bg-purple-400 active:scale-[0.98] transition-all">
            다시하기
          </button>
          <a href="/" className="flex-1 py-3.5 rounded-xl bg-slate-700 text-white font-bold text-sm text-center hover:bg-slate-600 active:scale-[0.98] transition-all">
            메뉴
          </a>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="flex flex-col items-center w-full h-[calc(100vh-3.5rem)]">
      <AchievementToast achievementIds={newAchievements} onDone={() => setNewAchievements([])} />

      <div className="w-full flex justify-between items-center px-4 py-3">
        <a href="/" className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-sm hover:bg-slate-700">✕</a>
        <span className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-sm font-semibold">
          🔢 {currentTarget - 1} / {SEQ_COUNT}
        </span>
      </div>

      <div className="flex-1 w-full max-w-md mx-auto rounded-3xl bg-slate-800/30 border border-slate-700 relative">
        {Array.from({ length: SEQ_COUNT }).map((_, i) => {
          const num = i + 1;
          const isPast = num < currentTarget;
          const isCurrent = num === currentTarget;
          const pos = positions[i];

          return (
            <motion.button
              key={num}
              initial={{ scale: 0 }}
              animate={{ scale: isPast ? 0.6 : 1 }}
              whileTap={{ scale: 0.8 }}
              onClick={() => handleHit(num)}
              className="absolute w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold transition-all"
              style={{
                left: `${pos.x}%`,
                top: `${pos.y}%`,
                transform: 'translate(-50%, -50%)',
                backgroundColor: isPast ? '#1F2D3D' : (isCurrent ? COLORS[i] : COLORS[i] + '40'),
                color: isPast ? '#1F2D3D' : '#fff',
                border: isCurrent ? '3px solid #fff' : '3px solid transparent',
                opacity: isPast ? 0.3 : 1,
                pointerEvents: isPast ? 'none' : 'auto',
                boxShadow: isCurrent ? `0 0 20px ${COLORS[i]}80` : 'none',
              }}
            >
              {num}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
