// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = '448da8b2a0';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-Dib8ivoB.js","./assets/about-Dib8ivoB.js","./assets/abtest-DwZWbd3s.js","./assets/anton-latin-400-normal-8lrlsFWU.js","./assets/asr.worker-14bNlztQ.js","./assets/chapters-XGfqH3Yy.js","./assets/check-BErTSnSO.js","./assets/contact-Dib8ivoB.js","./assets/depth.worker-OxNOh6EV.js","./assets/doc-CI6wzj9x.js","./assets/doc-m5y2eyNI.css","./assets/download-CysQv69M.js","./assets/editdraw-IqUoPCqE.js","./assets/editor-Cf4xtLE8.js","./assets/editor-DNJHpuWv.css","./assets/engine-DlCv-lKn.js","./assets/faq-Dib8ivoB.js","./assets/features-BX7i1Uzi.js","./assets/features-BhFKCe5z.css","./assets/guides-Dib8ivoB.js","./assets/guides/add-subtitles-to-reels-DrZwAn8c.js","./assets/guides/add-subtitles-to-reels/hi-0FjPB7sB.js","./assets/guides/auto-subtitles-for-any-video-DrZwAn8c.js","./assets/guides/choosing-the-right-voice-DrZwAn8c.js","./assets/guides/commercial-use-of-ai-voices-explained-DrZwAn8c.js","./assets/guides/connect-youtube-DrZwAn8c.js","./assets/guides/create-your-own-ai-voice-guide-DrZwAn8c.js","./assets/guides/free-transcription-with-whisper-DrZwAn8c.js","./assets/guides/get-free-pexels-and-pixabay-keys-DrZwAn8c.js","./assets/guides/how-to-make-a-youtube-voiceover-DrZwAn8c.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-0FjPB7sB.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-DrZwAn8c.js","./assets/guides/make-a-youtube-thumbnail-that-gets-clicks-DrZwAn8c.js","./assets/guides/make-an-audiobook-chapter-DrZwAn8c.js","./assets/guides/promote-your-long-youtube-video-with-shorts-DrZwAn8c.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-0FjPB7sB.js","./assets/guides/pronunciation-fixes-for-names-and-brands-DrZwAn8c.js","./assets/guides/set-up-free-ai-images-with-cloudflare-DrZwAn8c.js","./assets/guides/sound-effects-and-expression-tags-DrZwAn8c.js","./assets/guides/text-to-speech-for-studying-DrZwAn8c.js","./assets/guides/using-pauses-in-text-to-speech-DrZwAn8c.js","./assets/guides/using-pauses-in-text-to-speech/hi-0FjPB7sB.js","./assets/guides/write-scripts-that-sound-natural-DrZwAn8c.js","./assets/guides/write-scripts-that-sound-natural/hi-0FjPB7sB.js","./assets/how-it-works-Dib8ivoB.js","./assets/imagelib-ui-DtRJKPpm.js","./assets/index-HsXKYVqa.css","./assets/keys-Du_r9Y-f.js","./assets/library-DFjZfJ9d.js","./assets/licences-Dib8ivoB.js","./assets/main-DOlWswG8.js","./assets/main-T73hK35f.css","./assets/mp3.worker-DUQ4OMHM.js","./assets/mt.worker-jnyIksqR.js","./assets/privacy-Dib8ivoB.js","./assets/projects-CXpldHUC.js","./assets/templates-ui-ZZVeU9qt.css","./assets/terms-Dib8ivoB.js","./assets/thumbdraw-5MviJtEB.js","./assets/thumbtext-CLziCl-A.js","./assets/tour-ui-C4FECWuT.css","./assets/translate-BxZ647jZ.js","./assets/tts.worker-JZSCfDFL.js","./assets/upload-ui-DzlVFYqN.js","./assets/use-Dib8ivoB.js","./assets/use/audiobook-maker-DrZwAn8c.js","./assets/use/auto-subtitles-DrZwAn8c.js","./assets/use/create-your-own-ai-voice-DrZwAn8c.js","./assets/use/free-transcription-DrZwAn8c.js","./assets/use/free-tts-for-students-DrZwAn8c.js","./assets/use/hindi-text-to-speech-DrZwAn8c.js","./assets/use/podcast-dialogue-voice-DrZwAn8c.js","./assets/use/reels-shorts-voice-DrZwAn8c.js","./assets/use/sound-effects-for-stories-DrZwAn8c.js","./assets/use/story-to-shorts-DrZwAn8c.js","./assets/use/story-to-video-DrZwAn8c.js","./assets/use/subtitles-generator-DrZwAn8c.js","./assets/use/video-with-voice-DrZwAn8c.js","./assets/use/youtube-thumbnail-maker-DrZwAn8c.js","./assets/use/youtube-voiceover-DrZwAn8c.js","./assets/youtube-Cm4Ajdvc.js","./assets/youtube-Y6M1R1si.css","./assets/ytpkg-BKWyKsXR.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
        // the page still finishes downloading after a slow answer, so the next visit gets the new build instead of the old copy
        const live = fetch(req).then(async (net) => {
          if (net.ok) await (await caches.open(SHELL)).put(shellKey(req.url), net.clone());
          return net;
        });
        e.waitUntil(live.catch(() => undefined));
        try {
          const net = await Promise.race([live, new Promise((_, rej) => setTimeout(() => rej(new Error('slow')), 4000))]);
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
