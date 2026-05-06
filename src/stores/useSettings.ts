'use client';

import { useState, useEffect, useCallback } from 'react';
import { getSettings, saveSettings } from '@/lib/db';
import type { AppSettings } from '@/types';

const defaultSettings: AppSettings = {
  soundEnabled: true,
  vibrationEnabled: true,
  theme: 'dark',
};

export function useSettings() {
  const [settings, setSettingsState] = useState<AppSettings>(defaultSettings);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    getSettings().then((s) => {
      setSettingsState(s);
      setLoaded(true);
    });
  }, []);

  const updateSettings = useCallback(async (partial: Partial<AppSettings>) => {
    const next = { ...settings, ...partial };
    setSettingsState(next);
    await saveSettings(next);
    if (partial.theme) {
      document.documentElement.classList.toggle('light', partial.theme === 'light');
    }
  }, [settings]);

  return { settings, updateSettings, loaded };
}
