import manifest from "./audio-manifest.generated.js";
import { archiveTracks, archiveTracksHi } from "./audio-archive.generated.js";

// كل الصوت يُخدَم من مستودع الوسائط الخاص بنا عبر jsDelivr:
// نوع المحتوى الصحيح، وبلا ترويسة attachment، فتعمل على iOS.
export const MEDIA_BASE = "https://cdn.jsdelivr.net/gh/xdeebx1/cinematik@media/";
// الملفات الكبيرة (أكبر من حد jsDelivr) تُخدَم من GitHub Pages، بنوع صوتي وRange.
export const MEDIA_HI_BASE = "https://xdeebx1.github.io/cinematik/";
export const audioManifest = manifest;

export const AUDIO_RELEASE = MEDIA_BASE + "songs/";
export const localAudio = Object.fromEntries(
  Object.entries(manifest.songs || {}).map(([id, v]) => [id, { u: `${MEDIA_BASE}songs/${id}.mp3`, d: v.duration, b: v.bytes }])
);

const TRACKS = new Set(archiveTracks || []);
const TRACKS_HI = new Set(archiveTracksHi || []);
// الأولوية لملفنا نحن: نسخة المستودع (tracks) قبل نسخة الأرشيف المحلي (songs).
// الملفات الكبيرة (tracks-hi) مستبعدة لحد ما يتأكد إن ليها رابط بيشتغل على الموبايل.
export const songAudio = (id) =>
  TRACKS.has(id) ? `${MEDIA_BASE}tracks/${id}.mp3`
  : TRACKS_HI.has(id) ? `${MEDIA_HI_BASE}${id}.mp3`
  : manifest.songs && manifest.songs[id] ? `${MEDIA_BASE}songs/${id}.mp3`
  : null;


export const NARRATION_RELEASE = MEDIA_BASE + "narration/";
export const narrationIds = Object.keys(manifest.narration || {});
export const narrationAudio = Object.fromEntries(
  Object.entries(manifest.narration || {}).map(([id, v]) => [id, { u: `${MEDIA_BASE}narration/${id}.mp3`, d: v.duration, b: v.bytes }])
);
