'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import GlassCard from '@/components/ui/GlassCard';
import { getLeaderboard } from '@/lib/db';
import type { GameMode, LeaderboardEntry } from '@/types';

const MODE_CONFIG = {
  classic: { label: '🎯 클래식', unit: 'ms', format: (s: number) => `${s}ms` },
  whack: { label: '🐹 두더지', unit: '마리', format: (s: number) => `${s}마리` },
  sequence: { label: '🔢 순서', unit: '초', format: (s: number) => `${(s / 1000).toFixed(2)}초` },
};

const MEDALS = ['🥇', '🥈', '🥉'];

export default function LeaderboardPage() {
  const [mode, setMode] = useState<GameMode>('classic');
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    getLeaderboard(mode, 20).then(setEntries);
  }, [mode]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16 pb-20 md:pb-8">
        <div className="max-w-lg mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-bold mb-6 mt-4">🏆 리더보드</h1>

            <div className="flex gap-2 mb-6">
              {(Object.keys(MODE_CONFIG) as GameMode[]).map(m => (
                <button
                  key={m}
                  onClick={() => setMode(m)}
                  className={`flex-1 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                    mode === m ? 'bg-yellow-400/10 text-yellow-400 border border-yellow-400/30' : 'bg-white/5 text-slate-400'
                  }`}
                >
                  {MODE_CONFIG[m].label}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              {entries.map((entry, idx) => (
                <GlassCard key={`${entry.userId}-${entry.mode}`} className="px-4 py-3 flex items-center gap-3">
                  <span className="text-xl w-8 text-center">
                    {idx < 3 ? MEDALS[idx] : <span className="text-slate-500 text-sm">{idx + 1}</span>}
                  </span>
                  <div className="flex-1">
                    <p className="font-semibold text-sm">{entry.userName}</p>
                    <p className="text-[10px] text-slate-500">
                      {new Date(entry.timestamp).toLocaleDateString('ko-KR')}
                    </p>
                  </div>
                  <span className={`font-bold text-sm ${idx === 0 ? 'text-yellow-400' : idx < 3 ? 'text-slate-300' : 'text-slate-400'}`}>
                    {MODE_CONFIG[mode].format(entry.score)}
                  </span>
                </GlassCard>
              ))}
              {entries.length === 0 && (
                <div className="text-center py-12">
                  <span className="text-4xl block mb-3">🏆</span>
                  <p className="text-slate-500 text-sm">아직 기록이 없습니다</p>
                  <p className="text-slate-600 text-xs mt-1">게임을 플레이하면 여기에 기록됩니다</p>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
