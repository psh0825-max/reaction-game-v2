'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import GlassCard from '@/components/ui/GlassCard';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import AdSlot from '@/components/layout/AdSlot';
import { getResults } from '@/lib/db';
import { getTodayString, generateDailyChallenge } from '@/lib/daily';
import type { GameResult } from '@/types';

const gameModes = [
  {
    mode: 'classic',
    href: '/game/classic',
    icon: '🎯',
    title: '클래식 모드',
    description: '초록색이 되면 터치!',
    color: 'border-emerald-500/30 hover:border-emerald-400',
    gradient: 'from-emerald-500/10 to-transparent',
    scoreLabel: '최고',
    scoreUnit: 'ms',
    scoreKey: 'classic',
  },
  {
    mode: 'whack',
    href: '/game/whack',
    icon: '🐹',
    title: '두더지 잡기',
    description: '15초 안에 최대한 많이!',
    color: 'border-red-500/30 hover:border-red-400',
    gradient: 'from-red-500/10 to-transparent',
    scoreLabel: '최고',
    scoreUnit: '마리',
    scoreKey: 'whack',
  },
  {
    mode: 'sequence',
    href: '/game/sequence',
    icon: '🔢',
    title: '순서대로 터치',
    description: '1~10 순서대로 빠르게!',
    color: 'border-purple-500/30 hover:border-purple-400',
    gradient: 'from-purple-500/10 to-transparent',
    scoreLabel: '최고',
    scoreUnit: '초',
    scoreKey: 'sequence',
  },
];

export default function HomePage() {
  const [bestScores, setBestScores] = useState<Record<string, number | null>>({});
  const [todayChallenge, setTodayChallenge] = useState<string>('');

  useEffect(() => {
    async function loadData() {
      const results = await getResults();
      const bests: Record<string, number | null> = {};

      for (const mode of ['classic', 'sequence', 'whack'] as const) {
        const modeResults = results.filter((r: GameResult) => r.mode === mode);
        if (modeResults.length === 0) {
          bests[mode] = null;
        } else if (mode === 'whack') {
          bests[mode] = Math.max(...modeResults.map((r: GameResult) => r.score));
        } else {
          bests[mode] = Math.min(...modeResults.map((r: GameResult) => r.score));
        }
      }
      setBestScores(bests);

      const today = getTodayString();
      const challenge = generateDailyChallenge(today);
      setTodayChallenge(challenge.description);
    }
    loadData();
  }, []);

  const formatBest = (mode: string, score: number | null | undefined) => {
    if (score == null) return '기록 없음';
    if (mode === 'whack') return `${score}마리`;
    if (mode === 'sequence') return `${(score / 1000).toFixed(2)}초`;
    return `${score}ms`;
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 pt-16 pb-20 md:pb-8">
        <div className="max-w-lg mx-auto px-4">
          {/* Hero */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-8"
          >
            <span className="text-6xl block mb-3">⚡</span>
            <h1 className="text-3xl font-extrabold neon-text mb-2">반응속도 챔피언</h1>
            <p className="text-slate-400 text-sm">당신의 반응속도는 얼마나 빠를까요?</p>
          </motion.div>

          {/* Daily Challenge Banner */}
          {todayChallenge && (
            <Link href="/daily">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="mb-6 bg-gradient-to-r from-yellow-500/10 via-orange-500/10 to-red-500/10 border border-yellow-500/20 rounded-2xl p-4 text-center"
              >
                <p className="text-yellow-400 font-bold text-sm mb-1">📅 오늘의 챌린지</p>
                <p className="text-slate-300 text-xs">{todayChallenge}</p>
              </motion.div>
            </Link>
          )}

          {/* Game Mode Cards */}
          <div className="space-y-3 mb-6">
            {gameModes.map((game, idx) => (
              <motion.div
                key={game.mode}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * (idx + 1) }}
              >
                <Link href={game.href}>
                  <GlassCard className={`p-5 border ${game.color} bg-gradient-to-r ${game.gradient}`}>
                    <div className="flex items-center gap-4">
                      <span className="text-4xl">{game.icon}</span>
                      <div className="flex-1">
                        <h3 className="font-bold text-base">{game.title}</h3>
                        <p className="text-xs text-slate-400 mt-0.5">{game.description}</p>
                        <p className="text-xs text-slate-500 mt-1">
                          {game.scoreLabel}: {formatBest(game.mode, bestScores[game.scoreKey])}
                        </p>
                      </div>
                      <span className="text-slate-600 text-xl">›</span>
                    </div>
                  </GlassCard>
                </Link>
              </motion.div>
            ))}
          </div>

          <AdSlot format="horizontal" />

          {/* Quick Links */}
          <div className="grid grid-cols-3 gap-2 mt-6">
            {[
              { href: '/stats', emoji: '📊', label: '통계' },
              { href: '/leaderboard', emoji: '🏆', label: '리더보드' },
              { href: '/achievements', emoji: '🎖️', label: '업적' },
            ].map((link) => (
              <Link key={link.href} href={link.href}>
                <GlassCard className="p-3 text-center hover:bg-white/10">
                  <span className="text-2xl block">{link.emoji}</span>
                  <span className="text-xs text-slate-400 mt-1 block">{link.label}</span>
                </GlassCard>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
