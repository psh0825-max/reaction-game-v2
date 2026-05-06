'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import GlassCard from '@/components/ui/GlassCard';
import { getAllResults } from '@/lib/db';
import { getGrade } from '@/lib/grades';
import type { GameResult, GameMode } from '@/types';

const MODE_LABELS: Record<GameMode, string> = {
  classic: '🎯 클래식',
  whack: '🐹 두더지',
  sequence: '🔢 순서',
};

export default function StatsPage() {
  const [results, setResults] = useState<GameResult[]>([]);
  const [selectedMode, setSelectedMode] = useState<GameMode | 'all'>('all');

  useEffect(() => {
    getAllResults().then(setResults);
  }, []);

  const filtered = selectedMode === 'all' ? results : results.filter(r => r.mode === selectedMode);
  const totalGames = results.length;

  const getModeStat = (mode: GameMode) => {
    const modeResults = results.filter(r => r.mode === mode);
    if (modeResults.length === 0) return { count: 0, best: null, average: null };

    const scores = modeResults.map(r => r.score);
    const best = mode === 'whack' ? Math.max(...scores) : Math.min(...scores);
    const average = Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);

    return { count: modeResults.length, best, average };
  };

  const classicStat = getModeStat('classic');
  const whackStat = getModeStat('whack');
  const seqStat = getModeStat('sequence');

  // Recent games for chart
  const recentClassic = results
    .filter(r => r.mode === 'classic')
    .sort((a, b) => a.timestamp - b.timestamp)
    .slice(-20);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16 pb-20 md:pb-8">
        <div className="max-w-lg mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-bold mb-6 mt-4">📊 통계</h1>

            {/* Total */}
            <GlassCard className="p-5 mb-4 text-center">
              <p className="text-slate-400 text-sm">총 플레이</p>
              <p className="text-4xl font-extrabold text-yellow-400 mt-1">{totalGames}</p>
              <p className="text-slate-500 text-xs mt-1">게임</p>
            </GlassCard>

            {/* Per mode stats */}
            <div className="grid grid-cols-3 gap-2 mb-6">
              {([
                { mode: 'classic' as GameMode, stat: classicStat, color: 'text-emerald-400', unit: 'ms' },
                { mode: 'whack' as GameMode, stat: whackStat, color: 'text-red-400', unit: '마리' },
                { mode: 'sequence' as GameMode, stat: seqStat, color: 'text-purple-400', unit: 'ms' },
              ]).map(({ mode, stat, color, unit }) => (
                <GlassCard key={mode} className="p-3 text-center">
                  <p className="text-xs text-slate-400">{MODE_LABELS[mode]}</p>
                  <p className={`text-lg font-bold ${color} mt-1`}>
                    {stat.best !== null ? (mode === 'sequence' ? `${(stat.best / 1000).toFixed(1)}초` : `${stat.best}${unit}`) : '-'}
                  </p>
                  <p className="text-[10px] text-slate-500">{stat.count}게임 · 평균 {stat.average ?? '-'}</p>
                </GlassCard>
              ))}
            </div>

            {/* Mode filter */}
            <div className="flex gap-2 mb-4">
              {(['all', 'classic', 'whack', 'sequence'] as const).map(m => (
                <button
                  key={m}
                  onClick={() => setSelectedMode(m)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    selectedMode === m ? 'bg-white/10 text-white' : 'text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {m === 'all' ? '전체' : MODE_LABELS[m]}
                </button>
              ))}
            </div>

            {/* Simple bar chart for classic */}
            {recentClassic.length > 0 && (selectedMode === 'all' || selectedMode === 'classic') && (
              <GlassCard className="p-4 mb-4">
                <h3 className="text-sm font-semibold mb-3">클래식 기록 추이</h3>
                <div className="flex items-end gap-1 h-24">
                  {recentClassic.map((r, i) => {
                    const grade = getGrade(r.score);
                    const height = Math.max(10, Math.min(100, (1 - (r.score - 100) / 400) * 100));
                    return (
                      <div key={r.id || i} className="flex-1 flex flex-col items-center justify-end h-full">
                        <div
                          className="w-full rounded-t transition-all"
                          style={{ height: `${height}%`, backgroundColor: grade.color, minHeight: '4px' }}
                        />
                      </div>
                    );
                  })}
                </div>
                <div className="flex justify-between mt-1 text-[10px] text-slate-500">
                  <span>이전</span>
                  <span>최근</span>
                </div>
              </GlassCard>
            )}

            {/* Recent games */}
            <h3 className="text-sm font-semibold mb-3 text-slate-400">최근 기록</h3>
            <div className="space-y-2">
              {filtered.sort((a, b) => b.timestamp - a.timestamp).slice(0, 20).map((r) => (
                <GlassCard key={r.id} className="px-4 py-3 flex items-center justify-between">
                  <div>
                    <span className="text-sm font-medium">{MODE_LABELS[r.mode]}</span>
                    <span className="text-xs text-slate-500 ml-2">
                      {new Date(r.timestamp).toLocaleDateString('ko-KR')}
                    </span>
                  </div>
                  <span className="font-bold text-sm" style={{ color: r.mode === 'classic' ? getGrade(r.score).color : undefined }}>
                    {r.mode === 'whack' ? `${r.score}마리` : r.mode === 'sequence' ? `${(r.score / 1000).toFixed(2)}초` : `${r.score}ms`}
                  </span>
                </GlassCard>
              ))}
              {filtered.length === 0 && (
                <p className="text-center text-slate-500 text-sm py-8">아직 기록이 없습니다</p>
              )}
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
