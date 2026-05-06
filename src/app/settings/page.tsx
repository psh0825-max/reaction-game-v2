'use client';

import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import GlassCard from '@/components/ui/GlassCard';
import { useSettings } from '@/stores/useSettings';

export default function SettingsPage() {
  const { settings, updateSettings } = useSettings();

  const toggleItems = [
    {
      key: 'soundEnabled' as const,
      label: '사운드',
      description: '게임 효과음 재생',
      emoji: '🔊',
    },
    {
      key: 'vibrationEnabled' as const,
      label: '진동',
      description: '터치 시 진동 피드백',
      emoji: '📳',
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 pt-16 pb-20 md:pb-8">
        <div className="max-w-lg mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-2xl font-bold mb-6 mt-4">⚙️ 설정</h1>

            <div className="space-y-3">
              {toggleItems.map(item => (
                <GlassCard key={item.key} className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{item.emoji}</span>
                    <div>
                      <p className="font-semibold text-sm">{item.label}</p>
                      <p className="text-xs text-slate-400">{item.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => updateSettings({ [item.key]: !settings[item.key] })}
                    className={`w-12 h-7 rounded-full transition-all relative ${
                      settings[item.key] ? 'bg-emerald-500' : 'bg-slate-600'
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full bg-white absolute top-1 transition-all ${
                      settings[item.key] ? 'left-6' : 'left-1'
                    }`} />
                  </button>
                </GlassCard>
              ))}

              {/* Theme */}
              <GlassCard className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{settings.theme === 'dark' ? '🌙' : '☀️'}</span>
                  <div>
                    <p className="font-semibold text-sm">테마</p>
                    <p className="text-xs text-slate-400">{settings.theme === 'dark' ? '다크 모드' : '라이트 모드'}</p>
                  </div>
                </div>
                <button
                  onClick={() => updateSettings({ theme: settings.theme === 'dark' ? 'light' : 'dark' })}
                  className={`w-12 h-7 rounded-full transition-all relative ${
                    settings.theme === 'dark' ? 'bg-indigo-500' : 'bg-yellow-400'
                  }`}
                >
                  <div className={`w-5 h-5 rounded-full bg-white absolute top-1 transition-all ${
                    settings.theme === 'dark' ? 'left-6' : 'left-1'
                  }`} />
                </button>
              </GlassCard>

              {/* Data */}
              <GlassCard className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">💾</span>
                  <div>
                    <p className="font-semibold text-sm">데이터 관리</p>
                    <p className="text-xs text-slate-400">게임 기록은 기기에 저장됩니다</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    if (confirm('모든 게임 기록을 삭제하시겠습니까? 이 작업은 되돌릴 수 없습니다.')) {
                      indexedDB.deleteDatabase('reaction-champion-db');
                      window.location.reload();
                    }
                  }}
                  className="w-full py-2 rounded-lg bg-red-500/10 text-red-400 text-sm font-medium hover:bg-red-500/20 transition-all"
                >
                  전체 기록 삭제
                </button>
              </GlassCard>

              {/* Version */}
              <div className="text-center text-xs text-slate-600 pt-4">
                <p>반응속도 챔피언 v1.0.0</p>
                <p className="mt-1">© 2026 LightOn Plus Lab</p>
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
