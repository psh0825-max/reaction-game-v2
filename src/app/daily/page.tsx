'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import GlassCard from '@/components/ui/GlassCard';
import { getDailyChallenge, saveDailyChallenge } from '@/lib/db';
import { generateDailyChallenge, getTodayString } from '@/lib/daily';
import type { DailyChallenge } from '@/types';

const MODE_HREF: Record<string, string> = {
  classic: '/game/classic',
  whack: '/game/whack',
  sequence: '/game/sequence',
};

const MODE_EMOJI: Record<string, string> = {
  classic: '🎯',
  whack: '🐹',
  sequence: '🔢',
};

export default function DailyPage() {
  const [challenge, setChallenge] = useState<DailyChallenge | null>(null);
  const [pastChallenges, setPastChallenges] = useState<DailyChallenge[]>([]);

  useEffect(() => {
    async function load() {
      const today = getTodayString();
      let dc = await getDailyChallenge(today);
      if (!dc) {
        dc = generateDailyChallenge(today);
        await saveDailyChallenge(dc);
      }
      setChallenge(dc);

      // Load past 7 days
      const past: DailyChallenge[] = [];
      for (let i = 1; i <= 7; i++) {
        const d = new Date();
        d.setDate(d.getDate() - i);
        const dateStr = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
        const pc = await getDailyChallenge(dateStr);
        if (pc) past.push(pc);
      }
      setPastChallenges(past);
    }
    load();
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16 pb-20 md:pb-8">
        <div className="max-w-lg mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-bold mb-6 mt-4">📅 일일 챌린지</h1>

            {challenge && (
              <GlassCard className="p-6 mb-6 bg-gradient-to-br from-yellow-500/5 to-orange-500/5 border-yellow-500/20">
                <div className="text-center">
                  <span className="text-5xl block mb-3">{MODE_EMOJI[challenge.mode]}</span>
                  <h2 className="text-lg font-bold mb-2">오늘의 도전</h2>
                  <p className="text-slate-300 text-sm mb-4">{challenge.description}</p>

                  {challenge.completed ? (
                    <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-xl py-3 px-4">
                      <p className="text-emerald-400 font-bold">✅ 챌린지 완료!</p>
                      {challenge.bestScore && (
                        <p className="text-emerald-300/70 text-xs mt-1">
                          최고 기록: {challenge.mode === 'whack' ? `${challenge.bestScore}마리` : `${challenge.bestScore}ms`}
                        </p>
                      )}
                    </div>
                  ) : (
                    <Link
                      href={MODE_HREF[challenge.mode]}
                      className="inline-block bg-gradient-to-r from-yellow-500 to-orange-500 text-slate-900 font-bold py-3 px-8 rounded-xl hover:from-yellow-400 hover:to-orange-400 active:scale-[0.98] transition-all"
                    >
                      도전하기 →
                    </Link>
                  )}
                </div>
              </GlassCard>
            )}

            {pastChallenges.length > 0 && (
              <>
                <h3 className="text-sm font-semibold text-slate-400 mb-3">지난 챌린지</h3>
                <div className="space-y-2">
                  {pastChallenges.map(pc => (
                    <GlassCard key={pc.date} className="px-4 py-3 flex items-center gap-3">
                      <span className="text-xl">{MODE_EMOJI[pc.mode]}</span>
                      <div className="flex-1">
                        <p className="text-sm">{pc.description}</p>
                        <p className="text-[10px] text-slate-500">{pc.date}</p>
                      </div>
                      <span className={pc.completed ? 'text-emerald-400' : 'text-slate-600'}>
                        {pc.completed ? '✅' : '❌'}
                      </span>
                    </GlassCard>
                  ))}
                </div>
              </>
            )}
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
