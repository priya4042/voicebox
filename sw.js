// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = 'd0dc466a0f';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-D_m3pDzg.js","./assets/about-D_m3pDzg.js","./assets/abtest-DwZWbd3s.js","./assets/anton-latin-400-normal-8lrlsFWU.js","./assets/asr.worker-14bNlztQ.js","./assets/chapters-Dn3JJwsI.js","./assets/check-Eqv6yBKc.js","./assets/contact-D_m3pDzg.js","./assets/depth.worker-OxNOh6EV.js","./assets/doc-DCHAmeHa.js","./assets/doc-m5y2eyNI.css","./assets/editdraw-DqlOrkjN.js","./assets/editor-Cf4xtLE8.js","./assets/editor-DNJHpuWv.css","./assets/engine-BpGgpfCl.js","./assets/faq-D_m3pDzg.js","./assets/features-BX7i1Uzi.js","./assets/features-BhFKCe5z.css","./assets/guides-D_m3pDzg.js","./assets/guides/add-subtitles-to-reels-CoZv6ynU.js","./assets/guides/add-subtitles-to-reels/hi-plaQdZYZ.js","./assets/guides/auto-subtitles-for-any-video-CoZv6ynU.js","./assets/guides/choosing-the-right-voice-CoZv6ynU.js","./assets/guides/commercial-use-of-ai-voices-explained-CoZv6ynU.js","./assets/guides/connect-youtube-CoZv6ynU.js","./assets/guides/create-your-own-ai-voice-guide-CoZv6ynU.js","./assets/guides/free-transcription-with-whisper-CoZv6ynU.js","./assets/guides/get-free-pexels-and-pixabay-keys-CoZv6ynU.js","./assets/guides/how-to-make-a-youtube-voiceover-CoZv6ynU.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-plaQdZYZ.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-CoZv6ynU.js","./assets/guides/make-a-youtube-thumbnail-that-gets-clicks-CoZv6ynU.js","./assets/guides/make-an-audiobook-chapter-CoZv6ynU.js","./assets/guides/promote-your-long-youtube-video-with-shorts-CoZv6ynU.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-plaQdZYZ.js","./assets/guides/pronunciation-fixes-for-names-and-brands-CoZv6ynU.js","./assets/guides/set-up-free-ai-images-with-cloudflare-CoZv6ynU.js","./assets/guides/sound-effects-and-expression-tags-CoZv6ynU.js","./assets/guides/text-to-speech-for-studying-CoZv6ynU.js","./assets/guides/using-pauses-in-text-to-speech-CoZv6ynU.js","./assets/guides/using-pauses-in-text-to-speech/hi-plaQdZYZ.js","./assets/guides/write-scripts-that-sound-natural-CoZv6ynU.js","./assets/guides/write-scripts-that-sound-natural/hi-plaQdZYZ.js","./assets/how-it-works-D_m3pDzg.js","./assets/imagelib-ui-C-m051Fx.js","./assets/index-B8rhXNJy.css","./assets/keys-Du_r9Y-f.js","./assets/library-B1H2QQy8.js","./assets/licences-D_m3pDzg.js","./assets/mp3.worker-DUQ4OMHM.js","./assets/mt.worker-jnyIksqR.js","./assets/privacy-D_m3pDzg.js","./assets/projects-D2aWLKSE.js","./assets/templates-ui-ZZVeU9qt.css","./assets/terms-D_m3pDzg.js","./assets/theme-BEOFwdqw.css","./assets/theme-CSiZUHgm.js","./assets/thumbdraw-D8W0qnX8.js","./assets/thumbtext-CY5SvOVd.js","./assets/tour-ui-C4FECWuT.css","./assets/translate-BxZ647jZ.js","./assets/tts.worker-JZSCfDFL.js","./assets/upload-ui-DEBtQW6U.js","./assets/use-D_m3pDzg.js","./assets/use/audiobook-maker-CoZv6ynU.js","./assets/use/auto-subtitles-CoZv6ynU.js","./assets/use/create-your-own-ai-voice-CoZv6ynU.js","./assets/use/free-transcription-CoZv6ynU.js","./assets/use/free-tts-for-students-CoZv6ynU.js","./assets/use/hindi-text-to-speech-CoZv6ynU.js","./assets/use/podcast-dialogue-voice-CoZv6ynU.js","./assets/use/reels-shorts-voice-CoZv6ynU.js","./assets/use/sound-effects-for-stories-CoZv6ynU.js","./assets/use/story-to-shorts-CoZv6ynU.js","./assets/use/story-to-video-CoZv6ynU.js","./assets/use/subtitles-generator-CoZv6ynU.js","./assets/use/video-with-voice-CoZv6ynU.js","./assets/use/youtube-thumbnail-maker-CoZv6ynU.js","./assets/use/youtube-voiceover-CoZv6ynU.js","./assets/youtube-BU8vGpxs.js","./assets/youtube-Y6M1R1si.css","./assets/ytpkg-BaL-gt6N.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
