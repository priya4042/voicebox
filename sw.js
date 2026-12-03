// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = '86daf332b3';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-CRcJOiq1.js","./assets/about-CRcJOiq1.js","./assets/asr.worker-14bNlztQ.js","./assets/contact-CRcJOiq1.js","./assets/doc-CkKjH6XS.js","./assets/doc-m5y2eyNI.css","./assets/faq-CRcJOiq1.js","./assets/guides-CRcJOiq1.js","./assets/guides/add-subtitles-to-reels-Mw9TPFMb.js","./assets/guides/add-subtitles-to-reels/hi-DpX_FDPI.js","./assets/guides/choosing-the-right-voice-Mw9TPFMb.js","./assets/guides/commercial-use-of-ai-voices-explained-Mw9TPFMb.js","./assets/guides/get-free-pexels-and-pixabay-keys-Mw9TPFMb.js","./assets/guides/how-to-make-a-youtube-voiceover-Mw9TPFMb.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-DpX_FDPI.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-Mw9TPFMb.js","./assets/guides/make-an-audiobook-chapter-Mw9TPFMb.js","./assets/guides/promote-your-long-youtube-video-with-shorts-Mw9TPFMb.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-DpX_FDPI.js","./assets/guides/pronunciation-fixes-for-names-and-brands-Mw9TPFMb.js","./assets/guides/set-up-free-ai-images-with-cloudflare-Mw9TPFMb.js","./assets/guides/text-to-speech-for-studying-Mw9TPFMb.js","./assets/guides/using-pauses-in-text-to-speech-Mw9TPFMb.js","./assets/guides/using-pauses-in-text-to-speech/hi-DpX_FDPI.js","./assets/guides/write-scripts-that-sound-natural-Mw9TPFMb.js","./assets/guides/write-scripts-that-sound-natural/hi-DpX_FDPI.js","./assets/how-it-works-CRcJOiq1.js","./assets/index-BmvGMUfH.css","./assets/index-DE9gO6zw.js","./assets/licences-CRcJOiq1.js","./assets/main-DbaOID6f.js","./assets/main-DgOJOss3.css","./assets/mp3.worker-DUQ4OMHM.js","./assets/privacy-CRcJOiq1.js","./assets/projects--cGstpNi.css","./assets/projects-BOJviKnI.js","./assets/projects-UtcB9Gj6.js","./assets/terms-CRcJOiq1.js","./assets/tts.worker-Cd8G7bNn.js","./assets/use-CRcJOiq1.js","./assets/use/audiobook-maker-Mw9TPFMb.js","./assets/use/free-tts-for-students-Mw9TPFMb.js","./assets/use/hindi-text-to-speech-Mw9TPFMb.js","./assets/use/podcast-dialogue-voice-Mw9TPFMb.js","./assets/use/reels-shorts-voice-Mw9TPFMb.js","./assets/use/story-to-shorts-Mw9TPFMb.js","./assets/use/story-to-video-Mw9TPFMb.js","./assets/use/subtitles-generator-Mw9TPFMb.js","./assets/use/video-with-voice-Mw9TPFMb.js","./assets/use/youtube-voiceover-Mw9TPFMb.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
