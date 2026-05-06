'use client';

import { openDB, type IDBPDatabase } from 'idb';
import type { GameResult, UserAchievement, LeaderboardEntry, DailyChallenge, AppSettings, GameMode } from '@/types';

const DB_NAME = 'reaction-champion-db';
const DB_VERSION = 1;

let dbPromise: Promise<IDBPDatabase> | null = null;

function getDB() {
  if (typeof window === 'undefined') return null;
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, DB_VERSION, {
      upgrade(db) {
        if (!db.objectStoreNames.contains('results')) {
          const store = db.createObjectStore('results', { keyPath: 'id' });
          store.createIndex('mode', 'mode');
          store.createIndex('timestamp', 'timestamp');
          store.createIndex('date', 'date');
        }
        if (!db.objectStoreNames.contains('achievements')) {
          db.createObjectStore('achievements', { keyPath: 'id' });
        }
        if (!db.objectStoreNames.contains('leaderboard')) {
          const lb = db.createObjectStore('leaderboard', { keyPath: ['userId', 'mode'] });
          lb.createIndex('mode', 'mode');
          lb.createIndex('score', 'score');
        }
        if (!db.objectStoreNames.contains('dailyChallenge')) {
          db.createObjectStore('dailyChallenge', { keyPath: 'date' });
        }
        if (!db.objectStoreNames.contains('settings')) {
          db.createObjectStore('settings', { keyPath: 'key' });
        }
      },
    });
  }
  return dbPromise;
}

// ===== Results =====
export async function saveResult(result: GameResult): Promise<void> {
  const db = await getDB();
  if (!db) return;
  await db.put('results', result);
}

export async function getResults(mode?: GameMode, limit = 50): Promise<GameResult[]> {
  const db = await getDB();
  if (!db) return [];
  if (mode) {
    const results = await db.getAllFromIndex('results', 'mode', mode);
    return results.sort((a, b) => b.timestamp - a.timestamp).slice(0, limit);
  }
  const all = await db.getAll('results');
  return all.sort((a, b) => b.timestamp - a.timestamp).slice(0, limit);
}

export async function getAllResults(): Promise<GameResult[]> {
  const db = await getDB();
  if (!db) return [];
  return db.getAll('results');
}

// ===== Achievements =====
export async function getAchievements(): Promise<UserAchievement[]> {
  const db = await getDB();
  if (!db) return [];
  return db.getAll('achievements');
}

export async function unlockAchievement(id: string): Promise<void> {
  const db = await getDB();
  if (!db) return;
  const existing = await db.get('achievements', id);
  if (!existing) {
    await db.put('achievements', { id, unlockedAt: Date.now() });
  }
}

// ===== Leaderboard =====
export async function getLeaderboard(mode: GameMode, limit = 20): Promise<LeaderboardEntry[]> {
  const db = await getDB();
  if (!db) return [];
  const entries = await db.getAllFromIndex('leaderboard', 'mode', mode);
  if (mode === 'whack') {
    return entries.sort((a, b) => b.score - a.score).slice(0, limit);
  }
  return entries.sort((a, b) => a.score - b.score).slice(0, limit);
}

export async function updateLeaderboard(entry: LeaderboardEntry): Promise<void> {
  const db = await getDB();
  if (!db) return;
  const existing = await db.get('leaderboard', [entry.userId, entry.mode]);
  if (!existing) {
    await db.put('leaderboard', entry);
  } else {
    const isBetter = entry.mode === 'whack'
      ? entry.score > existing.score
      : entry.score < existing.score;
    if (isBetter) {
      await db.put('leaderboard', entry);
    }
  }
}

// ===== Daily Challenge =====
export async function getDailyChallenge(date: string): Promise<DailyChallenge | undefined> {
  const db = await getDB();
  if (!db) return undefined;
  return db.get('dailyChallenge', date);
}

export async function saveDailyChallenge(challenge: DailyChallenge): Promise<void> {
  const db = await getDB();
  if (!db) return;
  await db.put('dailyChallenge', challenge);
}

// ===== Settings =====
export async function getSettings(): Promise<AppSettings> {
  const db = await getDB();
  const defaults: AppSettings = { soundEnabled: true, vibrationEnabled: true, theme: 'dark' };
  if (!db) return defaults;
  const stored = await db.get('settings', 'app');
  return stored?.value ?? defaults;
}

export async function saveSettings(settings: AppSettings): Promise<void> {
  const db = await getDB();
  if (!db) return;
  await db.put('settings', { key: 'app', value: settings });
}
