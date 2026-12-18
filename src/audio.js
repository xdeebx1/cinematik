import manifest from "./audio-manifest.generated.js";

// كل الصوت يُخدَم من مستودع الوسائط الخاص بنا عبر jsDelivr:
// نوع المحتوى الصحيح، وبلا ترويسة attachment، فتعمل على iOS.
export const MEDIA_BASE = "https://cdn.jsdelivr.net/gh/xdeebx1/cinematik@media/";
export const audioManifest = manifest;

export const AUDIO_RELEASE = MEDIA_BASE + "songs/";
export const localAudio = Object.fromEntries(
  Object.entries(manifest.songs || {}).map(([id, v]) => [id, { u: `${MEDIA_BASE}songs/${id}.mp3`, d: v.duration, b: v.bytes }])
);

export const songAudio = (id) => (manifest.songs && manifest.songs[id] ? `${MEDIA_BASE}songs/${id}.mp3` : null);

export const NARRATION_RELEASE = MEDIA_BASE + "narration/";
export const narrationIds = Object.keys(manifest.narration || {});
export const narrationAudio = Object.fromEntries(
  Object.entries(manifest.narration || {}).map(([id, v]) => [id, { u: `${MEDIA_BASE}narration/${id}.mp3`, d: v.duration, b: v.bytes }])
);
