// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = '48313e1ad8';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-DRvtviLD.js","./assets/about-DRvtviLD.js","./assets/asr.worker-14bNlztQ.js","./assets/contact-DRvtviLD.js","./assets/doc-DcjIGu9i.js","./assets/doc-m5y2eyNI.css","./assets/faq-DRvtviLD.js","./assets/guides-DRvtviLD.js","./assets/guides/add-subtitles-to-reels-BwkAacKo.js","./assets/guides/add-subtitles-to-reels/hi-DxOCvdpU.js","./assets/guides/choosing-the-right-voice-BwkAacKo.js","./assets/guides/commercial-use-of-ai-voices-explained-BwkAacKo.js","./assets/guides/get-free-pexels-and-pixabay-keys-BwkAacKo.js","./assets/guides/how-to-make-a-youtube-voiceover-BwkAacKo.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-DxOCvdpU.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-BwkAacKo.js","./assets/guides/make-an-audiobook-chapter-BwkAacKo.js","./assets/guides/promote-your-long-youtube-video-with-shorts-BwkAacKo.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-DxOCvdpU.js","./assets/guides/pronunciation-fixes-for-names-and-brands-BwkAacKo.js","./assets/guides/set-up-free-ai-images-with-cloudflare-BwkAacKo.js","./assets/guides/text-to-speech-for-studying-BwkAacKo.js","./assets/guides/using-pauses-in-text-to-speech-BwkAacKo.js","./assets/guides/using-pauses-in-text-to-speech/hi-DxOCvdpU.js","./assets/guides/write-scripts-that-sound-natural-BwkAacKo.js","./assets/guides/write-scripts-that-sound-natural/hi-DxOCvdpU.js","./assets/how-it-works-DRvtviLD.js","./assets/index-BmvGMUfH.css","./assets/index-CwAFbidG.js","./assets/licences-DRvtviLD.js","./assets/main-Cof1xrqp.js","./assets/main-DgOJOss3.css","./assets/mp3.worker-DUQ4OMHM.js","./assets/mt.worker-jnyIksqR.js","./assets/privacy-DRvtviLD.js","./assets/projects-DVfhLlE5.css","./assets/projects-Dht-_wbO.js","./assets/projects-Dom1hgew.js","./assets/terms-DRvtviLD.js","./assets/tts.worker-Cd8G7bNn.js","./assets/use-DRvtviLD.js","./assets/use/audiobook-maker-BwkAacKo.js","./assets/use/free-tts-for-students-BwkAacKo.js","./assets/use/hindi-text-to-speech-BwkAacKo.js","./assets/use/podcast-dialogue-voice-BwkAacKo.js","./assets/use/reels-shorts-voice-BwkAacKo.js","./assets/use/story-to-shorts-BwkAacKo.js","./assets/use/story-to-video-BwkAacKo.js","./assets/use/subtitles-generator-BwkAacKo.js","./assets/use/video-with-voice-BwkAacKo.js","./assets/use/youtube-voiceover-BwkAacKo.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
