// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = '944c7cf42e';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-2NrRzeph.js","./assets/about-2NrRzeph.js","./assets/contact-2NrRzeph.js","./assets/doc-BSbPO7O8.js","./assets/doc-m5y2eyNI.css","./assets/faq-2NrRzeph.js","./assets/guides-2NrRzeph.js","./assets/guides/add-subtitles-to-reels-DWdyHh76.js","./assets/guides/add-subtitles-to-reels/hi-CcedPsWo.js","./assets/guides/choosing-the-right-voice-DWdyHh76.js","./assets/guides/commercial-use-of-ai-voices-explained-DWdyHh76.js","./assets/guides/get-free-pexels-and-pixabay-keys-DWdyHh76.js","./assets/guides/how-to-make-a-youtube-voiceover-DWdyHh76.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-CcedPsWo.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-DWdyHh76.js","./assets/guides/make-an-audiobook-chapter-DWdyHh76.js","./assets/guides/promote-your-long-youtube-video-with-shorts-DWdyHh76.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-CcedPsWo.js","./assets/guides/pronunciation-fixes-for-names-and-brands-DWdyHh76.js","./assets/guides/set-up-free-ai-images-with-cloudflare-DWdyHh76.js","./assets/guides/text-to-speech-for-studying-DWdyHh76.js","./assets/guides/using-pauses-in-text-to-speech-DWdyHh76.js","./assets/guides/using-pauses-in-text-to-speech/hi-CcedPsWo.js","./assets/guides/write-scripts-that-sound-natural-DWdyHh76.js","./assets/guides/write-scripts-that-sound-natural/hi-CcedPsWo.js","./assets/how-it-works-2NrRzeph.js","./assets/index-BmvGMUfH.css","./assets/index-DRFz5lLT.js","./assets/licences-2NrRzeph.js","./assets/main-B7PW_sMw.js","./assets/main-D8e8tkz1.css","./assets/mp3.worker-DUQ4OMHM.js","./assets/privacy-2NrRzeph.js","./assets/projects-BPyJWi0s.js","./assets/projects-DkN0d8aE.css","./assets/projects-DkmxUfFj.js","./assets/terms-2NrRzeph.js","./assets/tts.worker-DY72nXoi.js","./assets/use-2NrRzeph.js","./assets/use/audiobook-maker-DWdyHh76.js","./assets/use/free-tts-for-students-DWdyHh76.js","./assets/use/hindi-text-to-speech-DWdyHh76.js","./assets/use/podcast-dialogue-voice-DWdyHh76.js","./assets/use/reels-shorts-voice-DWdyHh76.js","./assets/use/story-to-shorts-DWdyHh76.js","./assets/use/story-to-video-DWdyHh76.js","./assets/use/subtitles-generator-DWdyHh76.js","./assets/use/video-with-voice-DWdyHh76.js","./assets/use/youtube-voiceover-DWdyHh76.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
