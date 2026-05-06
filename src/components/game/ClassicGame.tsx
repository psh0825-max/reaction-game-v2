'use client';

import { useState, useRef, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { getGrade, getGradeClass } from '@/lib/grades';
import { playClickSound, playSuccessSound, playErrorSound, playLegendSound, vibrate } from '@/lib/sound';
import { saveResult, updateLeaderboard } from '@/lib/db';
import { checkAndUnlockAchievements } from '@/lib/achievements';
import { generateId, getTodayDate } from '@/lib/utils';
import HistoryBars from '@/components/ui/HistoryBars';
import AchievementToast from '@/components/ui/AchievementToast';
import AdSlot from '@/components/layout/AdSlot';
import type { AchievementId, ClassicResult } from '@/types';

const MAX_ROUNDS = 5;

type Phase = 'waiting' | 'ready' | 'too-early' | 'result' | 'final';

export default function ClassicGame({ soundEnabled = true, vibrationEnabled = true }: { soundEnabled?: boolean; vibrationEnabled?: boolean }) {
  const [phase, setPhase] = useState<Phase>('waiting');
  const [round, setRound] = useState(1);
  const [results, setResults] = useState<number[]>([]);
  const [newAchievements, setNewAchievements] = useState<AchievementId[]>([]);
  const startTimeRef = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startWaiting = useCallback(() => {
    const delay = 1500 + Math.random() * 4000;
    timeoutRef.current = setTimeout(() => {
      startTimeRef.current = performance.now();
      setPhase('ready');
      if (soundEnabled) playClickSound();
    }, delay);
    setPhase('waiting');
  }, [soundEnabled]);

  useEffect(() => {
    startWaiting();
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleClick = useCallback(() => {
    if (phase === 'waiting') {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      if (soundEnabled) playErrorSound();
      if (vibrationEnabled) vibrate(100);
      setPhase('too-early');
    } else if (phase === 'ready') {
      const time = Math.round(performance.now() - startTimeRef.current);
      if (soundEnabled) playSuccessSound();
      if (vibrationEnabled) vibrate(30);
      setResults(prev => [...prev, time]);
      setPhase('result');
    } else if (phase === 'too-early') {
      setRound(r => r); // keep same round
      startWaiting();
    } else if (phase === 'result') {
      if (round < MAX_ROUNDS) {
        setRound(r => r + 1);
        startWaiting();
      } else {
        finishGame([...results]);
      }
    }
  }, [phase, round, results, startWaiting, soundEnabled, vibrationEnabled]);

  const finishGame = async (allResults: number[]) => {
    const avg = Math.round(allResults.reduce((a, b) => a + b, 0) / allResults.length);
    const best = Math.min(...allResults);
    const worst = Math.max(...allResults);
    const grade = getGrade(avg);

    if (grade.key === 'legend' && soundEnabled) playLegendSound();

    const details: ClassicResult = { rounds: allResults, average: avg, best, worst, grade };
    const gameResult = {
      id: generateId(),
      mode: 'classic' as const,
      score: avg,
      details,
      timestamp: Date.now(),
      date: getTodayDate(),
    };

    await saveResult(gameResult);
    await updateLeaderboard({
      userId: 'local',
      userName: '나',
      mode: 'classic',
      score: best,
      timestamp: Date.now(),
    });

    const unlocked = await checkAndUnlockAchievements(gameResult);
    if (unlocked.length > 0) setNewAchievements(unlocked);

    setPhase('final');
  };

  const restart = () => {
    setResults([]);
    setRound(1);
    setNewAchievements([]);
    startWaiting();
  };

  // Current round result
  const lastResult = results[results.length - 1];
  const lastGrade = lastResult ? getGrade(lastResult) : null;

  if (phase === 'final') {
    const allResults = results;
    const avg = Math.round(allResults.reduce((a, b) => a + b, 0) / allResults.length);
    const best = Math.min(...allResults);
    const worst = Math.max(...allResults);
    const grade = getGrade(avg);

    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center w-full max-w-sm mx-auto py-8"
      >
        <AchievementToast achievementIds={newAchievements} onDone={() => setNewAchievements([])} />

        <h2 className="text-slate-400 text-lg mb-4">최종 결과</h2>
        <div className="text-6xl font-extrabold mb-1" style={{ color: grade.color }}>
          {avg}<span className="text-xl text-slate-500">ms</span>
        </div>
        <div className={`px-5 py-1.5 rounded-full text-sm font-bold mb-6 ${getGradeClass(grade.key)}`}>
          {grade.emoji} {grade.label}
        </div>

        <div className="flex gap-3 mb-6">
          {[
            { label: '최고', value: `${best}ms`, color: 'text-emerald-400' },
            { label: '최저', value: `${worst}ms`, color: 'text-red-400' },
          ].map(s => (
            <div key={s.label} className="bg-slate-800/50 rounded-xl px-4 py-3 text-center min-w-[80px]">
              <div className={`text-xl font-bold ${s.color}`}>{s.value}</div>
              <div className="text-[11px] text-slate-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="w-full mb-6">
          <HistoryBars results={allResults} />
        </div>

        <AdSlot format="rectangle" />

        <div className="flex gap-3 w-full">
          <button onClick={restart} className="flex-1 py-3.5 rounded-xl bg-emerald-500 text-slate-900 font-bold text-sm hover:bg-emerald-400 active:scale-[0.98] transition-all">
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
        <span className="text-sm text-slate-400">{round} / {MAX_ROUNDS}</span>
      </div>

      <div
        onClick={handleClick}
        className={`flex-1 w-full max-w-md mx-auto rounded-3xl flex flex-col items-center justify-center cursor-pointer transition-all duration-150 select-none ${
          phase === 'waiting' ? 'bg-red-600 animate-pulse' :
          phase === 'ready' ? 'bg-green-600' :
          phase === 'too-early' ? 'bg-red-800' :
          'bg-slate-800/50 border border-slate-700'
        }`}
      >
        {phase === 'waiting' && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center px-5">
            <p className="text-2xl font-bold">기다리세요...</p>
            <p className="text-sm text-white/70 mt-2">초록색으로 바뀌면 터치!</p>
          </motion.div>
        )}
        {phase === 'ready' && (
          <motion.div initial={{ scale: 0.5 }} animate={{ scale: 1 }} className="text-center">
            <p className="text-4xl font-bold">지금 터치!</p>
          </motion.div>
        )}
        {phase === 'too-early' && (
          <div className="text-center px-5">
            <p className="text-2xl font-bold">너무 빨랐어요! 😅</p>
            <p className="text-sm text-white/70 mt-2">터치하면 다시 시도</p>
          </div>
        )}
        {phase === 'result' && lastResult && lastGrade && (
          <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center">
            <div className="text-6xl font-extrabold" style={{ color: lastGrade.color }}>
              {lastResult}<span className="text-xl text-slate-500">ms</span>
            </div>
            <div className={`inline-block px-5 py-1.5 rounded-full text-sm font-bold mt-3 ${getGradeClass(lastGrade.key)}`}>
              {lastGrade.emoji} {lastGrade.label}
            </div>
            <p className="text-sm text-slate-400 mt-4">
              {round < MAX_ROUNDS ? '터치하면 다음 라운드' : '터치하면 결과 보기'}
            </p>
            <div className="mt-6 w-64">
              <HistoryBars results={results} />
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
