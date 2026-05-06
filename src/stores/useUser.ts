'use client';

import { useState, useEffect, useCallback } from 'react';
import type { User } from '@/types';

const STORAGE_KEY = 'reaction-champion-user';

export function useUser() {
  const [user, setUserState] = useState<User | null>(null);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        setUserState(JSON.parse(stored));
      } catch {
        localStorage.removeItem(STORAGE_KEY);
      }
    }
  }, []);

  const setUser = useCallback((u: User | null) => {
    setUserState(u);
    if (u) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const loginAsGuest = useCallback(() => {
    const guest: User = {
      id: 'guest_' + Date.now().toString(36),
      name: '게스트',
      email: '',
      provider: 'guest',
    };
    setUser(guest);
    return guest;
  }, [setUser]);

  return { user, setUser, loginAsGuest };
}
