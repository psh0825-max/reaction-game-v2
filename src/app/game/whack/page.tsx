'use client';

import WhackGame from '@/components/game/WhackGame';
import { useSettings } from '@/stores/useSettings';

export default function WhackPage() {
  const { settings } = useSettings();

  return (
    <main className="min-h-screen pt-0">
      <WhackGame
        soundEnabled={settings.soundEnabled}
        vibrationEnabled={settings.vibrationEnabled}
      />
    </main>
  );
}
