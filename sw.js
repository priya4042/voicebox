// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = '6b708f6e88';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-BfcvLGj-.js","./assets/about-BfcvLGj-.js","./assets/asr.worker-14bNlztQ.js","./assets/contact-BfcvLGj-.js","./assets/doc-CCrUpcbw.js","./assets/doc-m5y2eyNI.css","./assets/faq-BfcvLGj-.js","./assets/guides-BfcvLGj-.js","./assets/guides/add-subtitles-to-reels-BR6bRJB4.js","./assets/guides/add-subtitles-to-reels/hi-Dq4FrC8p.js","./assets/guides/auto-subtitles-for-any-video-BR6bRJB4.js","./assets/guides/choosing-the-right-voice-BR6bRJB4.js","./assets/guides/commercial-use-of-ai-voices-explained-BR6bRJB4.js","./assets/guides/create-your-own-ai-voice-guide-BR6bRJB4.js","./assets/guides/free-transcription-with-whisper-BR6bRJB4.js","./assets/guides/get-free-pexels-and-pixabay-keys-BR6bRJB4.js","./assets/guides/how-to-make-a-youtube-voiceover-BR6bRJB4.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-Dq4FrC8p.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-BR6bRJB4.js","./assets/guides/make-a-youtube-thumbnail-that-gets-clicks-BR6bRJB4.js","./assets/guides/make-an-audiobook-chapter-BR6bRJB4.js","./assets/guides/promote-your-long-youtube-video-with-shorts-BR6bRJB4.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-Dq4FrC8p.js","./assets/guides/pronunciation-fixes-for-names-and-brands-BR6bRJB4.js","./assets/guides/set-up-free-ai-images-with-cloudflare-BR6bRJB4.js","./assets/guides/sound-effects-and-expression-tags-BR6bRJB4.js","./assets/guides/text-to-speech-for-studying-BR6bRJB4.js","./assets/guides/using-pauses-in-text-to-speech-BR6bRJB4.js","./assets/guides/using-pauses-in-text-to-speech/hi-Dq4FrC8p.js","./assets/guides/write-scripts-that-sound-natural-BR6bRJB4.js","./assets/guides/write-scripts-that-sound-natural/hi-Dq4FrC8p.js","./assets/how-it-works-BfcvLGj-.js","./assets/index-BmvGMUfH.css","./assets/index-Ckm0soxb.js","./assets/licences-BfcvLGj-.js","./assets/main-DQle7twP.js","./assets/main-DjwEdqDQ.css","./assets/mp3.worker-DUQ4OMHM.js","./assets/mt.worker-jnyIksqR.js","./assets/privacy-BfcvLGj-.js","./assets/projects-B4tLlXBv.js","./assets/projects-D-_ztvO7.js","./assets/projects-DVfhLlE5.css","./assets/terms-BfcvLGj-.js","./assets/tts.worker-Cd8G7bNn.js","./assets/use-BfcvLGj-.js","./assets/use/audiobook-maker-BR6bRJB4.js","./assets/use/auto-subtitles-BR6bRJB4.js","./assets/use/create-your-own-ai-voice-BR6bRJB4.js","./assets/use/free-transcription-BR6bRJB4.js","./assets/use/free-tts-for-students-BR6bRJB4.js","./assets/use/hindi-text-to-speech-BR6bRJB4.js","./assets/use/podcast-dialogue-voice-BR6bRJB4.js","./assets/use/reels-shorts-voice-BR6bRJB4.js","./assets/use/sound-effects-for-stories-BR6bRJB4.js","./assets/use/story-to-shorts-BR6bRJB4.js","./assets/use/story-to-video-BR6bRJB4.js","./assets/use/subtitles-generator-BR6bRJB4.js","./assets/use/video-with-voice-BR6bRJB4.js","./assets/use/youtube-thumbnail-maker-BR6bRJB4.js","./assets/use/youtube-voiceover-BR6bRJB4.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
