// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = '973f250217';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-KNVOhPoU.js","./assets/about-KNVOhPoU.js","./assets/anton-latin-400-normal-8lrlsFWU.js","./assets/asr.worker-14bNlztQ.js","./assets/contact-KNVOhPoU.js","./assets/doc-DY21rJcx.js","./assets/doc-m5y2eyNI.css","./assets/editor-DUZ3M52g.js","./assets/editor-TZKzoeQ5.css","./assets/faq-KNVOhPoU.js","./assets/guides-KNVOhPoU.js","./assets/guides/add-subtitles-to-reels-DMvUuJZo.js","./assets/guides/add-subtitles-to-reels/hi-mSfXCxJe.js","./assets/guides/auto-subtitles-for-any-video-DMvUuJZo.js","./assets/guides/choosing-the-right-voice-DMvUuJZo.js","./assets/guides/commercial-use-of-ai-voices-explained-DMvUuJZo.js","./assets/guides/create-your-own-ai-voice-guide-DMvUuJZo.js","./assets/guides/free-transcription-with-whisper-DMvUuJZo.js","./assets/guides/get-free-pexels-and-pixabay-keys-DMvUuJZo.js","./assets/guides/how-to-make-a-youtube-voiceover-DMvUuJZo.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-mSfXCxJe.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-DMvUuJZo.js","./assets/guides/make-a-youtube-thumbnail-that-gets-clicks-DMvUuJZo.js","./assets/guides/make-an-audiobook-chapter-DMvUuJZo.js","./assets/guides/promote-your-long-youtube-video-with-shorts-DMvUuJZo.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-mSfXCxJe.js","./assets/guides/pronunciation-fixes-for-names-and-brands-DMvUuJZo.js","./assets/guides/set-up-free-ai-images-with-cloudflare-DMvUuJZo.js","./assets/guides/sound-effects-and-expression-tags-DMvUuJZo.js","./assets/guides/text-to-speech-for-studying-DMvUuJZo.js","./assets/guides/using-pauses-in-text-to-speech-DMvUuJZo.js","./assets/guides/using-pauses-in-text-to-speech/hi-mSfXCxJe.js","./assets/guides/write-scripts-that-sound-natural-DMvUuJZo.js","./assets/guides/write-scripts-that-sound-natural/hi-mSfXCxJe.js","./assets/how-it-works-KNVOhPoU.js","./assets/index-BmvGMUfH.css","./assets/licences-KNVOhPoU.js","./assets/main-DjIJVCDG.js","./assets/main-DjwEdqDQ.css","./assets/mp3.worker-DUQ4OMHM.js","./assets/mt.worker-jnyIksqR.js","./assets/privacy-KNVOhPoU.js","./assets/projects-ByfFkdcx.js","./assets/projects-C72PT5BW.js","./assets/projects-DVfhLlE5.css","./assets/terms-KNVOhPoU.js","./assets/translate-BxZ647jZ.js","./assets/tts.worker-Cd8G7bNn.js","./assets/use-KNVOhPoU.js","./assets/use/audiobook-maker-DMvUuJZo.js","./assets/use/auto-subtitles-DMvUuJZo.js","./assets/use/create-your-own-ai-voice-DMvUuJZo.js","./assets/use/free-transcription-DMvUuJZo.js","./assets/use/free-tts-for-students-DMvUuJZo.js","./assets/use/hindi-text-to-speech-DMvUuJZo.js","./assets/use/podcast-dialogue-voice-DMvUuJZo.js","./assets/use/reels-shorts-voice-DMvUuJZo.js","./assets/use/sound-effects-for-stories-DMvUuJZo.js","./assets/use/story-to-shorts-DMvUuJZo.js","./assets/use/story-to-video-DMvUuJZo.js","./assets/use/subtitles-generator-DMvUuJZo.js","./assets/use/video-with-voice-DMvUuJZo.js","./assets/use/youtube-thumbnail-maker-DMvUuJZo.js","./assets/use/youtube-voiceover-DMvUuJZo.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
const SHELL = 'vb-shell-' + VERSION;
const RUNTIME = 'vb-runtime';

const scopeUrl = (p) => new URL(p, self.registration.scope).href;

self.addEventListener('install', (e) => {
  e.waitUntil(
    (async () => {
      const cache = await caches.open(SHELL);
      // retry each file so a flaky network does not break install
      for (const p of PRECACHE) {
        for (let i = 0; i < 3; i++) {
          try {
            const res = await fetch(scopeUrl(p), { cache: 'reload' });
            if (res.ok) {
              await cache.put(scopeUrl(p), res);
              break;
            }
          } catch (_) {
            await new Promise((r) => setTimeout(r, 1000 * (i + 1)));
          }
        }
      }
      await self.skipWaiting();
    })(),
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    (async () => {
      const keys = await caches.keys();
      // only remove our own old shells, never the model caches
      await Promise.all(keys.filter((k) => k.startsWith('vb-shell-') && k !== SHELL).map((k) => caches.delete(k)));
      await self.clients.claim();
    })(),
  );
});

function withHeaders(res) {
  if (!ISOLATE || !res || res.status === 0 || res.type === 'opaque') return res;
  const h = new Headers(res.headers);
  h.set('Cross-Origin-Opener-Policy', 'same-origin');
  h.set('Cross-Origin-Embedder-Policy', 'credentialless');
  h.set('Cross-Origin-Resource-Policy', 'same-origin');
  return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
}

function shellKey(url) {
  const u = new URL(url);
  u.search = '';
  u.hash = '';
  if (u.pathname.endsWith('/')) u.pathname += 'index.html';
  return u.href;
}

async function fromShell(url) {
  const cache = await caches.open(SHELL);
  return (await cache.match(shellKey(url))) || (await cache.match(url, { ignoreSearch: true }));
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(
      (async () => {
        try {
          const net = await Promise.race([fetch(req), new Promise((_, rej) => setTimeout(() => rej(new Error('slow')), 4000))]);
          if (net.ok) {
            const cache = await caches.open(SHELL);
            cache.put(shellKey(req.url), net.clone());
          }
          return withHeaders(net);
        } catch (_) {
          const hit = (await fromShell(req.url)) || (await fromShell(scopeUrl('./')));
          return withHeaders(hit || Response.error());
        }
      })(),
    );
    return;
  }

  e.respondWith(
    (async () => {
      const hit = (await fromShell(req.url)) || (await (await caches.open(RUNTIME)).match(req));
      if (hit) return withHeaders(hit);
      const net = await fetch(req);
      if (net.ok && /\/(assets|espeak)\//.test(url.pathname)) {
        const cache = await caches.open(RUNTIME);
        cache.put(req, net.clone());
      }
      return withHeaders(net);
    })(),
  );
});
