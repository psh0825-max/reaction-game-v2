'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import GlassCard from '@/components/ui/GlassCard';
import { getAchievements } from '@/lib/db';
import { ACHIEVEMENTS } from '@/lib/achievements';
import type { UserAchievement } from '@/types';

export default function AchievementsPage() {
  const [unlocked, setUnlocked] = useState<UserAchievement[]>([]);

  useEffect(() => {
    getAchievements().then(setUnlocked);
  }, []);

  const unlockedIds = new Set(unlocked.map(a => a.id));

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16 pb-20 md:pb-8">
        <div className="max-w-lg mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-bold mb-2 mt-4">🎖️ 업적</h1>
            <p className="text-slate-400 text-sm mb-6">
              {unlocked.length} / {ACHIEVEMENTS.length} 달성
            </p>

            {/* Progress bar */}
            <div className="w-full h-2 bg-slate-800 rounded-full mb-6 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full transition-all duration-500"
                style={{ width: `${(unlocked.length / ACHIEVEMENTS.length) * 100}%` }}
              />
            </div>

            <div className="space-y-3">
              {ACHIEVEMENTS.map((achievement, idx) => {
                const isUnlocked = unlockedIds.has(achievement.id);
                const ua = unlocked.find(a => a.id === achievement.id);

                return (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <GlassCard className={`p-4 flex items-center gap-4 ${isUnlocked ? '' : 'opacity-40'}`}>
                      <span className={`text-3xl ${isUnlocked ? '' : 'grayscale'}`}>
                        {isUnlocked ? achievement.emoji : '🔒'}
                      </span>
                      <div className="flex-1">
                        <p className="font-bold text-sm">{achievement.name}</p>
                        <p className="text-xs text-slate-400">{achievement.description}</p>
                        {isUnlocked && ua && (
                          <p className="text-[10px] text-yellow-400/60 mt-1">
                            {new Date(ua.unlockedAt).toLocaleDateString('ko-KR')} 달성
                          </p>
                        )}
                        {!isUnlocked && (
                          <p className="text-[10px] text-slate-600 mt-1">{achievement.condition}</p>
                        )}
                      </div>
                      {isUnlocked && <span className="text-yellow-400">✓</span>}
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
