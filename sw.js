// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = 'a8b7d4e81d';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-BBwhzvZq.js","./assets/about-BBwhzvZq.js","./assets/anton-latin-400-normal-8lrlsFWU.js","./assets/asr.worker-14bNlztQ.js","./assets/chapters-BqbItc-h.js","./assets/contact-BBwhzvZq.js","./assets/doc-BLR7Fyha.js","./assets/doc-m5y2eyNI.css","./assets/editdraw-CsGA2r7c.js","./assets/editor-CP2fqL6W.js","./assets/editor-Cs8M3YIL.css","./assets/faq-BBwhzvZq.js","./assets/guides-BBwhzvZq.js","./assets/guides/add-subtitles-to-reels-DC3k4q4_.js","./assets/guides/add-subtitles-to-reels/hi-xI6AHlos.js","./assets/guides/auto-subtitles-for-any-video-DC3k4q4_.js","./assets/guides/choosing-the-right-voice-DC3k4q4_.js","./assets/guides/commercial-use-of-ai-voices-explained-DC3k4q4_.js","./assets/guides/connect-youtube-DC3k4q4_.js","./assets/guides/create-your-own-ai-voice-guide-DC3k4q4_.js","./assets/guides/free-transcription-with-whisper-DC3k4q4_.js","./assets/guides/get-free-pexels-and-pixabay-keys-DC3k4q4_.js","./assets/guides/how-to-make-a-youtube-voiceover-DC3k4q4_.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-xI6AHlos.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-DC3k4q4_.js","./assets/guides/make-a-youtube-thumbnail-that-gets-clicks-DC3k4q4_.js","./assets/guides/make-an-audiobook-chapter-DC3k4q4_.js","./assets/guides/promote-your-long-youtube-video-with-shorts-DC3k4q4_.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-xI6AHlos.js","./assets/guides/pronunciation-fixes-for-names-and-brands-DC3k4q4_.js","./assets/guides/set-up-free-ai-images-with-cloudflare-DC3k4q4_.js","./assets/guides/sound-effects-and-expression-tags-DC3k4q4_.js","./assets/guides/text-to-speech-for-studying-DC3k4q4_.js","./assets/guides/using-pauses-in-text-to-speech-DC3k4q4_.js","./assets/guides/using-pauses-in-text-to-speech/hi-xI6AHlos.js","./assets/guides/write-scripts-that-sound-natural-DC3k4q4_.js","./assets/guides/write-scripts-that-sound-natural/hi-xI6AHlos.js","./assets/history-euyOBn_w.js","./assets/history-yHzo6PKE.css","./assets/how-it-works-BBwhzvZq.js","./assets/index-CMWTlLeJ.css","./assets/licences-BBwhzvZq.js","./assets/main-DJ0xuQRd.js","./assets/main-DjwEdqDQ.css","./assets/mp3.worker-DUQ4OMHM.js","./assets/mt.worker-jnyIksqR.js","./assets/privacy-BBwhzvZq.js","./assets/projects-B56jT4Am.js","./assets/projects-CjCtXoIk.js","./assets/terms-BBwhzvZq.js","./assets/thumbtext-Z3erN2wB.js","./assets/translate-BxZ647jZ.js","./assets/tts.worker-Cd8G7bNn.js","./assets/use-BBwhzvZq.js","./assets/use/audiobook-maker-DC3k4q4_.js","./assets/use/auto-subtitles-DC3k4q4_.js","./assets/use/create-your-own-ai-voice-DC3k4q4_.js","./assets/use/free-transcription-DC3k4q4_.js","./assets/use/free-tts-for-students-DC3k4q4_.js","./assets/use/hindi-text-to-speech-DC3k4q4_.js","./assets/use/podcast-dialogue-voice-DC3k4q4_.js","./assets/use/reels-shorts-voice-DC3k4q4_.js","./assets/use/sound-effects-for-stories-DC3k4q4_.js","./assets/use/story-to-shorts-DC3k4q4_.js","./assets/use/story-to-video-DC3k4q4_.js","./assets/use/subtitles-generator-DC3k4q4_.js","./assets/use/video-with-voice-DC3k4q4_.js","./assets/use/youtube-thumbnail-maker-DC3k4q4_.js","./assets/use/youtube-voiceover-DC3k4q4_.js","./assets/youtube-B6zTcCHS.css","./assets/youtube-BSg58eaw.js","./assets/ytpkg-BRmB1xNH.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
    // Google sign-in needs its popup to talk back, which an isolated page forbids
    const iso = !/\/youtube\/?$|\/youtube\/index\.html$/.test(url.pathname);
    const head = (r) => (iso ? withHeaders(r) : r);
    e.respondWith(
      (async () => {
        try {
          const net = await Promise.race([fetch(req), new Promise((_, rej) => setTimeout(() => rej(new Error('slow')), 4000))]);
          if (net.ok) {
            const cache = await caches.open(SHELL);
            cache.put(shellKey(req.url), net.clone());
          }
          return head(net);
        } catch (_) {
          const hit = (await fromShell(req.url)) || (await fromShell(scopeUrl('./')));
          return head(hit || Response.error());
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
