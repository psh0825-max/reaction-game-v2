'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { ACHIEVEMENTS } from '@/lib/achievements';
import type { AchievementId } from '@/types';

interface AchievementToastProps {
  achievementIds: AchievementId[];
  onDone: () => void;
}

export default function AchievementToast({ achievementIds, onDone }: AchievementToastProps) {
  if (achievementIds.length === 0) return null;

  const achievements = achievementIds
    .map(id => ACHIEVEMENTS.find(a => a.id === id))
    .filter(Boolean);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -60 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -60 }}
        className="fixed top-16 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm"
        onAnimationComplete={() => {
          setTimeout(onDone, 3000);
        }}
      >
        {achievements.map((a) => (
          <div
            key={a!.id}
            className="bg-yellow-400/10 border border-yellow-400/30 backdrop-blur-xl rounded-2xl p-4 mb-2 flex items-center gap-3"
          >
            <span className="text-3xl">{a!.emoji}</span>
            <div>
              <p className="text-yellow-400 font-bold text-sm">🏆 업적 달성!</p>
              <p className="text-white font-semibold text-sm">{a!.name}</p>
              <p className="text-slate-400 text-xs">{a!.description}</p>
            </div>
          </div>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
