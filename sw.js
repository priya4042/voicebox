// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = 'b5ef6c8259';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-BWAtp74h.js","./assets/about-BWAtp74h.js","./assets/anton-latin-400-normal-8lrlsFWU.js","./assets/asr.worker-14bNlztQ.js","./assets/chapters-BcpSsh7q.js","./assets/contact-BWAtp74h.js","./assets/depth.worker-OxNOh6EV.js","./assets/doc-BpGApJg2.js","./assets/doc-m5y2eyNI.css","./assets/editdraw-DfOFNEil.js","./assets/editor-CP2fqL6W.js","./assets/editor-Cs8M3YIL.css","./assets/faq-BWAtp74h.js","./assets/guides-BWAtp74h.js","./assets/guides/add-subtitles-to-reels-CyDWl9B5.js","./assets/guides/add-subtitles-to-reels/hi-CmOe76gM.js","./assets/guides/auto-subtitles-for-any-video-CyDWl9B5.js","./assets/guides/choosing-the-right-voice-CyDWl9B5.js","./assets/guides/commercial-use-of-ai-voices-explained-CyDWl9B5.js","./assets/guides/connect-youtube-CyDWl9B5.js","./assets/guides/create-your-own-ai-voice-guide-CyDWl9B5.js","./assets/guides/free-transcription-with-whisper-CyDWl9B5.js","./assets/guides/get-free-pexels-and-pixabay-keys-CyDWl9B5.js","./assets/guides/how-to-make-a-youtube-voiceover-CyDWl9B5.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-CmOe76gM.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-CyDWl9B5.js","./assets/guides/make-a-youtube-thumbnail-that-gets-clicks-CyDWl9B5.js","./assets/guides/make-an-audiobook-chapter-CyDWl9B5.js","./assets/guides/promote-your-long-youtube-video-with-shorts-CyDWl9B5.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-CmOe76gM.js","./assets/guides/pronunciation-fixes-for-names-and-brands-CyDWl9B5.js","./assets/guides/set-up-free-ai-images-with-cloudflare-CyDWl9B5.js","./assets/guides/sound-effects-and-expression-tags-CyDWl9B5.js","./assets/guides/text-to-speech-for-studying-CyDWl9B5.js","./assets/guides/using-pauses-in-text-to-speech-CyDWl9B5.js","./assets/guides/using-pauses-in-text-to-speech/hi-CmOe76gM.js","./assets/guides/write-scripts-that-sound-natural-CyDWl9B5.js","./assets/guides/write-scripts-that-sound-natural/hi-CmOe76gM.js","./assets/how-it-works-BWAtp74h.js","./assets/index-BwdVVyG2.css","./assets/index-DSTyZSJ0.js","./assets/keys-Cb8OTKme.css","./assets/keys-D0EGJDT6.js","./assets/licences-BWAtp74h.js","./assets/main-Bcvfx54p.js","./assets/main-DjwEdqDQ.css","./assets/mp3.worker-DUQ4OMHM.js","./assets/mt.worker-jnyIksqR.js","./assets/privacy-BWAtp74h.js","./assets/projects-D4O1GdFK.js","./assets/terms-BWAtp74h.js","./assets/thumbdraw-NnvUZQVE.js","./assets/thumbtext-DjoaPUzT.js","./assets/translate-BxZ647jZ.js","./assets/tts.worker-Cd8G7bNn.js","./assets/use-BWAtp74h.js","./assets/use/audiobook-maker-CyDWl9B5.js","./assets/use/auto-subtitles-CyDWl9B5.js","./assets/use/create-your-own-ai-voice-CyDWl9B5.js","./assets/use/free-transcription-CyDWl9B5.js","./assets/use/free-tts-for-students-CyDWl9B5.js","./assets/use/hindi-text-to-speech-CyDWl9B5.js","./assets/use/podcast-dialogue-voice-CyDWl9B5.js","./assets/use/reels-shorts-voice-CyDWl9B5.js","./assets/use/sound-effects-for-stories-CyDWl9B5.js","./assets/use/story-to-shorts-CyDWl9B5.js","./assets/use/story-to-video-CyDWl9B5.js","./assets/use/subtitles-generator-CyDWl9B5.js","./assets/use/video-with-voice-CyDWl9B5.js","./assets/use/youtube-thumbnail-maker-CyDWl9B5.js","./assets/use/youtube-voiceover-CyDWl9B5.js","./assets/youtube-B6zTcCHS.css","./assets/youtube-PUrJbPth.js","./assets/ytpkg-Bj4fPByJ.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
