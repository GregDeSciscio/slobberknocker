const STORAGE_PREFIX = 'slobberknocker:';

export function saveState<T>(key: string, data: T): void {
  try {
    const json = JSON.stringify(data);
    localStorage.setItem(STORAGE_PREFIX + key, json);
  } catch {
    // localStorage may be unavailable or full — silently fail
  }
}

export function loadState<T>(key: string, fallback: T): T {
  try {
    const json = localStorage.getItem(STORAGE_PREFIX + key);
    if (json === null) return fallback;
    return JSON.parse(json) as T;
  } catch {
    return fallback;
  }
}

export function clearState(key: string): void {
  try {
    localStorage.removeItem(STORAGE_PREFIX + key);
  } catch {
    // silently fail
  }
}
