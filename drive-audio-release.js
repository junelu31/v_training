const MEDIA_ACTIONS = ['play', 'pause', 'stop', 'seekbackward', 'seekforward', 'previoustrack', 'nexttrack'];

function quiet(node) {
  try { node?.stop?.(); } catch { /* already stopped */ }
  try { node?.disconnect?.(); } catch { /* already disconnected */ }
  if (node?.port) node.port.onmessage = null;
  if (node) node.onaudioprocess = null;
}

function unloadMedia(element) {
  if (!element) return;
  try { element.pause?.(); } catch { /* already quiet */ }
  try { element.removeAttribute?.('src'); } catch { /* no src to drop */ }
  try { element.load?.(); } catch { /* not a media element */ }
}

/**
 * Drops the Drive audio route after the wrap-up line. Every track is stopped
 * and every context is closed before this resolves.
 */
export async function releaseDriveAudio({
  tracks = [],
  contexts = [],
  nodes = [],
  sources = [],
  audios = [],
  videos = [],
  speechSynthesis = null,
  mediaSession = null,
  audioSession = null,
  wakeLock = null
} = {}) {
  for (const source of sources) quiet(source);
  for (const node of nodes) quiet(node);
  for (const track of tracks) {
    try { track?.stop?.(); } catch { /* the track is already ended */ }
  }
  try { speechSynthesis?.cancel?.(); } catch { /* speech is already quiet */ }
  for (const audio of audios) unloadMedia(audio);
  for (const video of videos) unloadMedia(video);
  if (mediaSession) {
    try { mediaSession.metadata = null; } catch { /* metadata is already clear */ }
    try { mediaSession.playbackState = 'none'; } catch { /* playback state is fixed */ }
    for (const action of MEDIA_ACTIONS) {
      try { mediaSession.setActionHandler?.(action, null); } catch { /* this action is not set */ }
    }
  }
  if (audioSession && audioSession.type && audioSession.type !== 'auto') {
    try { audioSession.type = 'auto'; } catch { /* the browser keeps the route */ }
  }
  try { await wakeLock?.release?.(); } catch { /* the lock is already gone */ }
  for (const ctx of contexts) {
    try { if (ctx) ctx.onstatechange = null; } catch { /* the context is already closing */ }
    try { await ctx?.close?.(); } catch { /* already closed */ }
  }
}
