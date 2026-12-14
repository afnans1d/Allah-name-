import {useCallback, useEffect, useMemo, useState} from 'react';
import {ALL_DIVINE_NAMES, TOTAL_NAMES_COUNT} from '../data/namesData';

const READ_KEY = 'asmaa_read_ids_v1';
const FAVORITES_KEY = 'asmaa_favorite_ids_v1';
const NOTES_KEY = 'asmaa_notes_v1';

function safeLoadArray(key: string): string[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

function safeLoadNotes(): Record<string, string> {
  try {
    const raw = window.localStorage.getItem(NOTES_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }
    const result: Record<string, string> = {};
    for (const [k, v] of Object.entries(parsed)) {
      if (typeof v === 'string') {
        result[k] = v;
      }
    }
    return result;
  } catch {
    return {};
  }
}

function getDailyIndex(total: number): number {
  const now = new Date();
  const startOfYear = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - startOfYear.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  return (now.getFullYear() * 367 + dayOfYear) % total;
}

export function useStudyProgress() {
  const [readIds, setReadIds] = useState<string[]>(() => safeLoadArray(READ_KEY));
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() =>
    safeLoadArray(FAVORITES_KEY),
  );
  const [notes, setNotes] = useState<Record<string, string>>(() =>
    safeLoadNotes(),
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(READ_KEY, JSON.stringify(readIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [readIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
    } catch {
      // Ignore storage quota errors
    }
  }, [notes]);

  const toggleRead = useCallback((id: string) => {
    setReadIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const markAsRead = useCallback((id: string) => {
    setReadIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  }, []);

  const toggleFavorite = useCallback((id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }, []);

  const saveNote = useCallback((id: string, text: string) => {
    setNotes((prev) => {
      const next = {...prev};
      if (text.trim() === '') {
        delete next[id];
      } else {
        next[id] = text;
      }
      return next;
    });
  }, []);

  const readNamesCount = useMemo(() => {
    const readSet = new Set(readIds);
    return ALL_DIVINE_NAMES.reduce(
      (sum, entry) =>
        readSet.has(entry.id) ? sum + entry.individualNames.length : sum,
      0,
    );
  }, [readIds]);

  const progressPercentage = useMemo(() => {
    if (TOTAL_NAMES_COUNT === 0) return 0;
    return Math.round((readNamesCount / TOTAL_NAMES_COUNT) * 100);
  }, [readNamesCount]);

  const dailyName = useMemo(() => {
    const idx = getDailyIndex(ALL_DIVINE_NAMES.length);
    return ALL_DIVINE_NAMES[idx] ?? ALL_DIVINE_NAMES[0];
  }, []);

  return {
    readIds,
    favoriteIds,
    notes,
    readNamesCount,
    progressPercentage,
    dailyName,
    toggleRead,
    markAsRead,
    toggleFavorite,
    saveNote,
  };
}
