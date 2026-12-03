// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = '7b709851b9';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-CwD1x9G0.js","./assets/about-CwD1x9G0.js","./assets/anton-latin-400-normal-8lrlsFWU.js","./assets/asr.worker-14bNlztQ.js","./assets/chapters-BM_u_clX.js","./assets/contact-CwD1x9G0.js","./assets/depth.worker-OxNOh6EV.js","./assets/doc-ClDzfLu7.js","./assets/doc-m5y2eyNI.css","./assets/editdraw-D2vV3-L1.js","./assets/editor-CP2fqL6W.js","./assets/editor-Cs8M3YIL.css","./assets/faq-CwD1x9G0.js","./assets/guides-CwD1x9G0.js","./assets/guides/add-subtitles-to-reels-BYd91jVW.js","./assets/guides/add-subtitles-to-reels/hi-Cf-Z0TuB.js","./assets/guides/auto-subtitles-for-any-video-BYd91jVW.js","./assets/guides/choosing-the-right-voice-BYd91jVW.js","./assets/guides/commercial-use-of-ai-voices-explained-BYd91jVW.js","./assets/guides/connect-youtube-BYd91jVW.js","./assets/guides/create-your-own-ai-voice-guide-BYd91jVW.js","./assets/guides/free-transcription-with-whisper-BYd91jVW.js","./assets/guides/get-free-pexels-and-pixabay-keys-BYd91jVW.js","./assets/guides/how-to-make-a-youtube-voiceover-BYd91jVW.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-Cf-Z0TuB.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-BYd91jVW.js","./assets/guides/make-a-youtube-thumbnail-that-gets-clicks-BYd91jVW.js","./assets/guides/make-an-audiobook-chapter-BYd91jVW.js","./assets/guides/promote-your-long-youtube-video-with-shorts-BYd91jVW.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-Cf-Z0TuB.js","./assets/guides/pronunciation-fixes-for-names-and-brands-BYd91jVW.js","./assets/guides/set-up-free-ai-images-with-cloudflare-BYd91jVW.js","./assets/guides/sound-effects-and-expression-tags-BYd91jVW.js","./assets/guides/text-to-speech-for-studying-BYd91jVW.js","./assets/guides/using-pauses-in-text-to-speech-BYd91jVW.js","./assets/guides/using-pauses-in-text-to-speech/hi-Cf-Z0TuB.js","./assets/guides/write-scripts-that-sound-natural-BYd91jVW.js","./assets/guides/write-scripts-that-sound-natural/hi-Cf-Z0TuB.js","./assets/history-BUfkkLqC.css","./assets/history-CHKLv4uL.js","./assets/how-it-works-CwD1x9G0.js","./assets/index-BwdVVyG2.css","./assets/licences-CwD1x9G0.js","./assets/main-BXtHIyy2.js","./assets/main-DjwEdqDQ.css","./assets/mp3.worker-DUQ4OMHM.js","./assets/mt.worker-jnyIksqR.js","./assets/privacy-CwD1x9G0.js","./assets/projects-DXmfWJRp.js","./assets/projects-fss7Zmri.js","./assets/terms-CwD1x9G0.js","./assets/thumbdraw-CTYnpBEK.js","./assets/thumbtext-B-TmGFTO.js","./assets/translate-BxZ647jZ.js","./assets/tts.worker-Cd8G7bNn.js","./assets/use-CwD1x9G0.js","./assets/use/audiobook-maker-BYd91jVW.js","./assets/use/auto-subtitles-BYd91jVW.js","./assets/use/create-your-own-ai-voice-BYd91jVW.js","./assets/use/free-transcription-BYd91jVW.js","./assets/use/free-tts-for-students-BYd91jVW.js","./assets/use/hindi-text-to-speech-BYd91jVW.js","./assets/use/podcast-dialogue-voice-BYd91jVW.js","./assets/use/reels-shorts-voice-BYd91jVW.js","./assets/use/sound-effects-for-stories-BYd91jVW.js","./assets/use/story-to-shorts-BYd91jVW.js","./assets/use/story-to-video-BYd91jVW.js","./assets/use/subtitles-generator-BYd91jVW.js","./assets/use/video-with-voice-BYd91jVW.js","./assets/use/youtube-thumbnail-maker-BYd91jVW.js","./assets/use/youtube-voiceover-BYd91jVW.js","./assets/youtube-B6zTcCHS.css","./assets/youtube-Bvrv0ugc.js","./assets/ytpkg-Du-Gqp-Y.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
