// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = 'b64bc78026';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-DRJS-8Hh.js","./assets/about-DRJS-8Hh.js","./assets/contact-DRJS-8Hh.js","./assets/doc-DTWVgIeW.js","./assets/doc-m5y2eyNI.css","./assets/faq-DRJS-8Hh.js","./assets/guides-DRJS-8Hh.js","./assets/guides/add-subtitles-to-reels-CeoEmIgh.js","./assets/guides/add-subtitles-to-reels/hi-DQaYo0Ma.js","./assets/guides/choosing-the-right-voice-CeoEmIgh.js","./assets/guides/commercial-use-of-ai-voices-explained-CeoEmIgh.js","./assets/guides/get-free-pexels-and-pixabay-keys-CeoEmIgh.js","./assets/guides/how-to-make-a-youtube-voiceover-CeoEmIgh.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-DQaYo0Ma.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-CeoEmIgh.js","./assets/guides/make-an-audiobook-chapter-CeoEmIgh.js","./assets/guides/promote-your-long-youtube-video-with-shorts-CeoEmIgh.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-DQaYo0Ma.js","./assets/guides/pronunciation-fixes-for-names-and-brands-CeoEmIgh.js","./assets/guides/set-up-free-ai-images-with-cloudflare-CeoEmIgh.js","./assets/guides/text-to-speech-for-studying-CeoEmIgh.js","./assets/guides/using-pauses-in-text-to-speech-CeoEmIgh.js","./assets/guides/using-pauses-in-text-to-speech/hi-DQaYo0Ma.js","./assets/guides/write-scripts-that-sound-natural-CeoEmIgh.js","./assets/guides/write-scripts-that-sound-natural/hi-DQaYo0Ma.js","./assets/how-it-works-DRJS-8Hh.js","./assets/index-BmvGMUfH.css","./assets/index-Ccr4JN5Z.js","./assets/licences-DRJS-8Hh.js","./assets/main-BlplHN8w.js","./assets/main-DgOJOss3.css","./assets/mp3.worker-DUQ4OMHM.js","./assets/privacy-DRJS-8Hh.js","./assets/projects-CzOWfecP.js","./assets/projects-DxjOa6YD.css","./assets/projects-Dzy2Tq7s.js","./assets/terms-DRJS-8Hh.js","./assets/tts.worker-Cd8G7bNn.js","./assets/use-DRJS-8Hh.js","./assets/use/audiobook-maker-CeoEmIgh.js","./assets/use/free-tts-for-students-CeoEmIgh.js","./assets/use/hindi-text-to-speech-CeoEmIgh.js","./assets/use/podcast-dialogue-voice-CeoEmIgh.js","./assets/use/reels-shorts-voice-CeoEmIgh.js","./assets/use/story-to-shorts-CeoEmIgh.js","./assets/use/story-to-video-CeoEmIgh.js","./assets/use/subtitles-generator-CeoEmIgh.js","./assets/use/video-with-voice-CeoEmIgh.js","./assets/use/youtube-voiceover-CeoEmIgh.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
