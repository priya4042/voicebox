// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = '1204f4621a';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-0n-b2KQc.js","./assets/about-0n-b2KQc.js","./assets/contact-0n-b2KQc.js","./assets/doc-D7ueaAFV.js","./assets/doc-m5y2eyNI.css","./assets/faq-0n-b2KQc.js","./assets/guides-0n-b2KQc.js","./assets/guides/add-subtitles-to-reels-qvrxX5B5.js","./assets/guides/add-subtitles-to-reels/hi-rB0LAxJv.js","./assets/guides/choosing-the-right-voice-qvrxX5B5.js","./assets/guides/commercial-use-of-ai-voices-explained-qvrxX5B5.js","./assets/guides/get-free-pexels-and-pixabay-keys-qvrxX5B5.js","./assets/guides/how-to-make-a-youtube-voiceover-qvrxX5B5.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-rB0LAxJv.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-qvrxX5B5.js","./assets/guides/make-an-audiobook-chapter-qvrxX5B5.js","./assets/guides/promote-your-long-youtube-video-with-shorts-qvrxX5B5.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-rB0LAxJv.js","./assets/guides/pronunciation-fixes-for-names-and-brands-qvrxX5B5.js","./assets/guides/set-up-free-ai-images-with-cloudflare-qvrxX5B5.js","./assets/guides/text-to-speech-for-studying-qvrxX5B5.js","./assets/guides/using-pauses-in-text-to-speech-qvrxX5B5.js","./assets/guides/using-pauses-in-text-to-speech/hi-rB0LAxJv.js","./assets/guides/write-scripts-that-sound-natural-qvrxX5B5.js","./assets/guides/write-scripts-that-sound-natural/hi-rB0LAxJv.js","./assets/how-it-works-0n-b2KQc.js","./assets/index-BmvGMUfH.css","./assets/index-DmjWR1b9.js","./assets/licences-0n-b2KQc.js","./assets/main-BzsXzc0I.js","./assets/main-DgOJOss3.css","./assets/mp3.worker-DUQ4OMHM.js","./assets/privacy-0n-b2KQc.js","./assets/projects-DFCjP5nu.js","./assets/projects-DpBcpFIr.js","./assets/projects-QqCmhDWk.css","./assets/terms-0n-b2KQc.js","./assets/tts.worker-Cd8G7bNn.js","./assets/use-0n-b2KQc.js","./assets/use/audiobook-maker-qvrxX5B5.js","./assets/use/free-tts-for-students-qvrxX5B5.js","./assets/use/hindi-text-to-speech-qvrxX5B5.js","./assets/use/podcast-dialogue-voice-qvrxX5B5.js","./assets/use/reels-shorts-voice-qvrxX5B5.js","./assets/use/story-to-shorts-qvrxX5B5.js","./assets/use/story-to-video-qvrxX5B5.js","./assets/use/subtitles-generator-qvrxX5B5.js","./assets/use/video-with-voice-qvrxX5B5.js","./assets/use/youtube-voiceover-qvrxX5B5.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
