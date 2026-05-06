'use client';

import ClassicGame from '@/components/game/ClassicGame';
import { useSettings } from '@/stores/useSettings';

export default function ClassicPage() {
  const { settings } = useSettings();

  return (
    <main className="min-h-screen pt-0">
      <ClassicGame
        soundEnabled={settings.soundEnabled}
        vibrationEnabled={settings.vibrationEnabled}
      />
    </main>
  );
}
