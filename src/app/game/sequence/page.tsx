'use client';

import SequenceGame from '@/components/game/SequenceGame';
import { useSettings } from '@/stores/useSettings';

export default function SequencePage() {
  const { settings } = useSettings();

  return (
    <main className="min-h-screen pt-0">
      <SequenceGame
        soundEnabled={settings.soundEnabled}
        vibrationEnabled={settings.vibrationEnabled}
      />
    </main>
  );
}
