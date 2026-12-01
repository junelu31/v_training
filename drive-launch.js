// Hands-free start from a Siri Shortcut. The page reads ?drive=start or #drive=start,
// then drops it from the address so a refresh does not start another session.

export const DRIVE_MODE_KEY = 'lilt-drive-mode';

export function parseDriveStart(locationLike = {}) {
  const search = String(locationLike.search || '');
  if (new URLSearchParams(search).get('drive') === 'start') return true;
  const hash = String(locationLike.hash || '');
  const body = hash.startsWith('#') ? hash.slice(1) : hash;
  if (!body) return false;
  if (body === 'drive=start') return true;
  return new URLSearchParams(body).get('drive') === 'start';
}

/** Path, query, and hash with the start request removed. */
export function stripDriveStart(href) {
  const url = new URL(href, 'https://lilt.local');
  url.searchParams.delete('drive');
  const body = url.hash.startsWith('#') ? url.hash.slice(1) : '';
  if (body === 'drive=start' || (body && new URLSearchParams(body).get('drive') === 'start')) url.hash = '';
  return `${url.pathname}${url.search}${url.hash}`;
}

/** Phrases is the default. A stored Japanese choice falls back to Phrases. */
export function readPracticeMode(storage) {
  try {
    return storage?.getItem?.(DRIVE_MODE_KEY) === 'conversation' ? 'conversation' : 'phrases';
  } catch {
    return 'phrases';
  }
}

export function writePracticeMode(storage, mode) {
  const next = mode === 'conversation' ? 'conversation' : 'phrases';
  try { storage?.setItem?.(DRIVE_MODE_KEY, next); } catch { /* this browser is not storing settings */ }
  return next;
}
