// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = 'ea2a6e0f68';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-CDpSo30o.js","./assets/about-CDpSo30o.js","./assets/abtest-DwZWbd3s.js","./assets/anton-latin-400-normal-8lrlsFWU.js","./assets/asr.worker-14bNlztQ.js","./assets/chapters-B8wIftOW.js","./assets/check-B0m3Peuo.js","./assets/contact-CDpSo30o.js","./assets/depth.worker-OxNOh6EV.js","./assets/doc-D1AVTU6a.js","./assets/doc-DulBHoSc.css","./assets/editdraw-DW8wyeJa.js","./assets/editor-Cf4xtLE8.js","./assets/editor-DNJHpuWv.css","./assets/engine-d8PDZ_PV.js","./assets/faq-CDpSo30o.js","./assets/features-BiuPyH4i.css","./assets/features-C9tNCkUp.js","./assets/grid-BGeXJdBq.css","./assets/grid-BJsEVhl2.js","./assets/grid-DnxI_EcU.js","./assets/guides-CDpSo30o.js","./assets/guides/add-subtitles-to-reels-Ayf8Tvm2.js","./assets/guides/add-subtitles-to-reels/hi-BxfQKrnU.js","./assets/guides/auto-subtitles-for-any-video-Ayf8Tvm2.js","./assets/guides/choosing-the-right-voice-Ayf8Tvm2.js","./assets/guides/commercial-use-of-ai-voices-explained-Ayf8Tvm2.js","./assets/guides/connect-youtube-Ayf8Tvm2.js","./assets/guides/create-your-own-ai-voice-guide-Ayf8Tvm2.js","./assets/guides/free-transcription-with-whisper-Ayf8Tvm2.js","./assets/guides/get-free-pexels-and-pixabay-keys-Ayf8Tvm2.js","./assets/guides/how-to-make-a-youtube-voiceover-Ayf8Tvm2.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-BxfQKrnU.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-Ayf8Tvm2.js","./assets/guides/make-a-youtube-thumbnail-that-gets-clicks-Ayf8Tvm2.js","./assets/guides/make-an-audiobook-chapter-Ayf8Tvm2.js","./assets/guides/promote-your-long-youtube-video-with-shorts-Ayf8Tvm2.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-BxfQKrnU.js","./assets/guides/pronunciation-fixes-for-names-and-brands-Ayf8Tvm2.js","./assets/guides/set-up-free-ai-images-with-cloudflare-Ayf8Tvm2.js","./assets/guides/sound-effects-and-expression-tags-Ayf8Tvm2.js","./assets/guides/text-to-speech-for-studying-Ayf8Tvm2.js","./assets/guides/using-pauses-in-text-to-speech-Ayf8Tvm2.js","./assets/guides/using-pauses-in-text-to-speech/hi-BxfQKrnU.js","./assets/guides/write-scripts-that-sound-natural-Ayf8Tvm2.js","./assets/guides/write-scripts-that-sound-natural/hi-BxfQKrnU.js","./assets/how-it-works-CDpSo30o.js","./assets/imagelib-ui-BarXB7se.js","./assets/index-Dri5XXJm.css","./assets/keys-Du_r9Y-f.js","./assets/library-CaYbhNbD.js","./assets/licences-CDpSo30o.js","./assets/mp3.worker-DUQ4OMHM.js","./assets/mt.worker-jnyIksqR.js","./assets/pastein-CYviStuq.js","./assets/privacy-CDpSo30o.js","./assets/projects-CVwRcbj0.js","./assets/promptpack-ui-BXdXsIXb.css","./assets/templates-ui-ZZVeU9qt.css","./assets/terms-CDpSo30o.js","./assets/theme-Dsf5H7-z.css","./assets/theme-bWApnNm2.js","./assets/thumbdraw-DkA2Tn3n.js","./assets/thumbtext-BObXsMI9.js","./assets/tour-ui-C4FECWuT.css","./assets/translate-BxZ647jZ.js","./assets/tts.worker-JZSCfDFL.js","./assets/upload-ui-D7GNPxyq.js","./assets/use-CDpSo30o.js","./assets/use/audiobook-maker-Ayf8Tvm2.js","./assets/use/auto-subtitles-Ayf8Tvm2.js","./assets/use/create-your-own-ai-voice-Ayf8Tvm2.js","./assets/use/free-transcription-Ayf8Tvm2.js","./assets/use/free-tts-for-students-Ayf8Tvm2.js","./assets/use/hindi-text-to-speech-Ayf8Tvm2.js","./assets/use/podcast-dialogue-voice-Ayf8Tvm2.js","./assets/use/reels-shorts-voice-Ayf8Tvm2.js","./assets/use/sound-effects-for-stories-Ayf8Tvm2.js","./assets/use/story-to-shorts-Ayf8Tvm2.js","./assets/use/story-to-video-Ayf8Tvm2.js","./assets/use/subtitles-generator-Ayf8Tvm2.js","./assets/use/video-with-voice-Ayf8Tvm2.js","./assets/use/youtube-thumbnail-maker-Ayf8Tvm2.js","./assets/use/youtube-voiceover-Ayf8Tvm2.js","./assets/vision-D2s7WVZO.js","./assets/vision.worker-pmah13Rc.js","./assets/work-DK9gh6qb.js","./assets/youtube-BtCc3HFN.js","./assets/youtube-Y6M1R1si.css","./assets/ytpkg-DqTCubTS.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
