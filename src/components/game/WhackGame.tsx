'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { playWhackSound, playGameOverSound, vibrate } from '@/lib/sound';
import { saveResult, updateLeaderboard } from '@/lib/db';
import { checkAndUnlockAchievements } from '@/lib/achievements';
import { generateId, getTodayDate } from '@/lib/utils';
import AchievementToast from '@/components/ui/AchievementToast';
import AdSlot from '@/components/layout/AdSlot';
import type { AchievementId, WhackResult } from '@/types';

const GAME_DURATION = 15;
const MOLE_INTERVAL = 1000;
const MOLE_VISIBLE = 800;

export default function WhackGame({ soundEnabled = true, vibrationEnabled = true }: { soundEnabled?: boolean; vibrationEnabled?: boolean }) {
  const [phase, setPhase] = useState<'playing' | 'result'>('playing');
  const [score, setScore] = useState(0);
  const [misses, setMisses] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [activeHole, setActiveHole] = useState(-1);
  const [newAchievements, setNewAchievements] = useState<AchievementId[]>([]);

  const scoreRef = useRef(0);
  const missesRef = useRef(0);
  const activeHoleRef = useRef(-1);
  const moleIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const moleTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const cleanup = useCallback(() => {
    if (moleIntervalRef.current) clearInterval(moleIntervalRef.current);
    if (timerRef.current) clearInterval(timerRef.current);
    if (moleTimeoutRef.current) clearTimeout(moleTimeoutRef.current);
  }, []);

  const endGame = useCallback(async () => {
    cleanup();
    if (soundEnabled) playGameOverSound();
    
    const finalScore = scoreRef.current;
    const finalMisses = missesRef.current;
    const accuracy = finalScore + finalMisses > 0
      ? Math.round((finalScore / (finalScore + finalMisses)) * 100) : 0;

    const details: WhackResult = { score: finalScore, misses: finalMisses, accuracy };
    const gameResult = {
      id: generateId(),
      mode: 'whack' as const,
      score: finalScore,
      details,
      timestamp: Date.now(),
      date: getTodayDate(),
    };

    await saveResult(gameResult);
    await updateLeaderboard({
      userId: 'local',
      userName: '나',
      mode: 'whack',
      score: finalScore,
      timestamp: Date.now(),
    });

    const unlocked = await checkAndUnlockAchievements(gameResult);
    if (unlocked.length > 0) setNewAchievements(unlocked);

    setPhase('result');
  }, [cleanup, soundEnabled]);

  useEffect(() => {
    // Start game
    moleIntervalRef.current = setInterval(() => {
      const hole = Math.floor(Math.random() * 9);
      activeHoleRef.current = hole;
      setActiveHole(hole);

      moleTimeoutRef.current = setTimeout(() => {
        if (activeHoleRef.current === hole) {
          missesRef.current++;
          setMisses(missesRef.current);
          activeHoleRef.current = -1;
          setActiveHole(-1);
        }
      }, MOLE_VISIBLE);
    }, MOLE_INTERVAL);

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          endGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return cleanup;
  }, [cleanup, endGame]);

  const handleHit = (idx: number) => {
    if (idx === activeHoleRef.current) {
      scoreRef.current++;
      setScore(scoreRef.current);
      activeHoleRef.current = -1;
      setActiveHole(-1);
      if (soundEnabled) playWhackSound();
      if (vibrationEnabled) vibrate(30);
    }
  };

  const restart = () => {
    scoreRef.current = 0;
    missesRef.current = 0;
    setScore(0);
    setMisses(0);
    setTimeLeft(GAME_DURATION);
    setActiveHole(-1);
    activeHoleRef.current = -1;
    setNewAchievements([]);
    setPhase('playing');

    moleIntervalRef.current = setInterval(() => {
      const hole = Math.floor(Math.random() * 9);
      activeHoleRef.current = hole;
      setActiveHole(hole);

      moleTimeoutRef.current = setTimeout(() => {
        if (activeHoleRef.current === hole) {
          missesRef.current++;
          setMisses(missesRef.current);
          activeHoleRef.current = -1;
          setActiveHole(-1);
        }
      }, MOLE_VISIBLE);
    }, MOLE_INTERVAL);

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          endGame();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  if (phase === 'result') {
    const accuracy = score + misses > 0 ? Math.round((score / (score + misses)) * 100) : 0;

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center w-full max-w-sm mx-auto py-8"
      >
        <AchievementToast achievementIds={newAchievements} onDone={() => setNewAchievements([])} />

        <span className="text-5xl mb-4">🐹</span>
        <h2 className="text-lg text-slate-400 mb-4">두더지 잡기 결과</h2>
        <div className="text-6xl font-extrabold text-red-400 mb-1">
          {score}<span className="text-xl text-slate-500">마리</span>
        </div>

        <div className="flex gap-3 my-6">
          {[
            { label: '정확도', value: `${accuracy}%`, color: 'text-emerald-400' },
            { label: '놓침', value: `${misses}`, color: 'text-red-400' },
          ].map(s => (
            <div key={s.label} className="bg-slate-800/50 rounded-xl px-4 py-3 text-center min-w-[80px]">
              <div className={`text-xl font-bold ${s.color}`}>{s.value}</div>
              <div className="text-[11px] text-slate-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <AdSlot format="rectangle" />

        <div className="flex gap-3 w-full mt-4">
          <button onClick={restart} className="flex-1 py-3.5 rounded-xl bg-red-500 text-white font-bold text-sm hover:bg-red-400 active:scale-[0.98] transition-all">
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
    <div className="flex flex-col items-center w-full pt-2">
      <AchievementToast achievementIds={newAchievements} onDone={() => setNewAchievements([])} />

      <div className="w-full flex justify-between items-center px-4 py-3">
        <a href="/" className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-sm hover:bg-slate-700">✕</a>
        <span className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-sm font-semibold">🐹 {score}</span>
        <span className={`bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-sm font-semibold ${timeLeft <= 5 ? 'text-red-400' : ''}`}>
          ⏱ {timeLeft}s
        </span>
      </div>

      <h2 className="text-lg font-semibold mt-2 mb-4">두더지를 잡아라! 🔨</h2>

      <div className="grid grid-cols-3 gap-3 w-full max-w-xs">
        {Array.from({ length: 9 }).map((_, i) => (
          <motion.button
            key={i}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleHit(i)}
            className={`aspect-square rounded-2xl text-4xl flex items-center justify-center transition-all duration-100 ${
              i === activeHole
                ? 'bg-red-400/20 border-2 border-red-400 scale-105'
                : 'bg-slate-800/50 border-2 border-slate-700'
            }`}
          >
            {i === activeHole ? '🐹' : '🕳️'}
          </motion.button>
        ))}
      </div>
    </div>
  );
}
