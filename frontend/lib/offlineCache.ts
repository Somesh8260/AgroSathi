import { AgroAdvisoryItem, LanguageCode } from '@/lib/types/agriculture';

export interface CachedAdvisoryPayload {
  presetId: string;
  presetName?: string;
  farmerName?: string;
  primaryCrop?: string;
  state?: string;
  district?: string;
  language: LanguageCode;
  advisories: AgroAdvisoryItem[];
  overviewText: string;
  cachedAt: string; // ISO string
  formattedTime: string;
  isGeneratedByAI?: boolean;
  soilHealthScore?: number;
  ndvi?: number;
  weatherCondition?: string;
}

const ADVISORY_CACHE_KEY_PREFIX = 'agrosathi_advisory_cache_';
const LAST_PRESET_KEY = 'agrosathi_last_preset_id';
const LAST_LANGUAGE_KEY = 'agrosathi_last_language';
const ALL_KEYS_REGISTRY = 'agrosathi_cache_index';

// Helper to safely access window.localStorage in Next.js
function isStorageAvailable(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const testKey = '__agro_storage_test__';
    window.localStorage.setItem(testKey, '1');
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

// In-memory memory fallback if localStorage is disabled or throws quota exception
const memoryCacheFallback: Map<string, CachedAdvisoryPayload> = new Map();

/**
 * Saves fetched advisory data to persistent localStorage and returns formatted cache time
 */
export function saveAdvisoryToCache(payload: Omit<CachedAdvisoryPayload, 'cachedAt' | 'formattedTime'>): string {
  const now = new Date();
  const formattedTime = now.toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  const fullPayload: CachedAdvisoryPayload = {
    ...payload,
    cachedAt: now.toISOString(),
    formattedTime,
  };

  const key = `${ADVISORY_CACHE_KEY_PREFIX}${payload.presetId}_${payload.language}`;

  // Always update memory fallback
  memoryCacheFallback.set(key, fullPayload);

  if (!isStorageAvailable()) {
    return formattedTime;
  }

  try {
    window.localStorage.setItem(key, JSON.stringify(fullPayload));

    // Update index of cached keys
    const indexRaw = window.localStorage.getItem(ALL_KEYS_REGISTRY);
    const indexSet = new Set<string>(indexRaw ? JSON.parse(indexRaw) : []);
    indexSet.add(key);
    window.localStorage.setItem(ALL_KEYS_REGISTRY, JSON.stringify(Array.from(indexSet)));

    // Save active preset & language
    window.localStorage.setItem(LAST_PRESET_KEY, payload.presetId);
    window.localStorage.setItem(LAST_LANGUAGE_KEY, payload.language);
    return formattedTime;
  } catch (err) {
    console.warn('[AgroSathi Offline Cache] Failed to write to localStorage:', err);
    return formattedTime;
  }
}

/**
 * Retrieves the cached advisory for a given preset and language
 */
export function getAdvisoryFromCache(presetId: string, language: LanguageCode = 'en'): CachedAdvisoryPayload | null {
  const key = `${ADVISORY_CACHE_KEY_PREFIX}${presetId}_${language}`;

  if (!isStorageAvailable()) {
    return memoryCacheFallback.get(key) || null;
  }

  try {
    const raw = window.localStorage.getItem(key);
    if (raw) {
      return JSON.parse(raw) as CachedAdvisoryPayload;
    }

    // If specific language is not cached, check if English or any language exists for this preset
    const fallbackKeyEn = `${ADVISORY_CACHE_KEY_PREFIX}${presetId}_en`;
    const fallbackRaw = window.localStorage.getItem(fallbackKeyEn);
    if (fallbackRaw) {
      return JSON.parse(fallbackRaw) as CachedAdvisoryPayload;
    }

    return memoryCacheFallback.get(key) || null;
  } catch (err) {
    console.warn('[AgroSathi Offline Cache] Failed to read from localStorage:', err);
    return memoryCacheFallback.get(key) || null;
  }
}

/**
 * Retrieves all stored advisory caches to display offline synchronization summaries
 */
export function getAllCachedAdvisories(): CachedAdvisoryPayload[] {
  if (!isStorageAvailable()) {
    return Array.from(memoryCacheFallback.values());
  }

  try {
    const indexRaw = window.localStorage.getItem(ALL_KEYS_REGISTRY);
    if (!indexRaw) return Array.from(memoryCacheFallback.values());

    const keys: string[] = JSON.parse(indexRaw);
    const results: CachedAdvisoryPayload[] = [];

    for (const k of keys) {
      const item = window.localStorage.getItem(k);
      if (item) {
        results.push(JSON.parse(item));
      }
    }
    return results;
  } catch (err) {
    console.warn('[AgroSathi Offline Cache] Error listing caches:', err);
    return Array.from(memoryCacheFallback.values());
  }
}

/**
 * Retrieves last saved active preset ID from prior session
 */
export function getLastActivePresetId(): string | null {
  if (!isStorageAvailable()) return null;
  try {
    return window.localStorage.getItem(LAST_PRESET_KEY);
  } catch {
    return null;
  }
}

/**
 * Retrieves last saved active language from prior session
 */
export function getLastActiveLanguage(): LanguageCode | null {
  if (!isStorageAvailable()) return null;
  try {
    return (window.localStorage.getItem(LAST_LANGUAGE_KEY) as LanguageCode) || null;
  } catch {
    return null;
  }
}
