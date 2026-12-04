// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = '7ca5ad1eab';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-D-kPOZ6F.js","./assets/about-D-kPOZ6F.js","./assets/abtest-DwZWbd3s.js","./assets/anton-latin-400-normal-8lrlsFWU.js","./assets/asr.worker-14bNlztQ.js","./assets/chapters-DrtODrVS.js","./assets/check-Bg7HTCV_.js","./assets/contact-D-kPOZ6F.js","./assets/depth.worker-OxNOh6EV.js","./assets/doc-Ds8iQjRw.js","./assets/doc-DulBHoSc.css","./assets/editdraw-Df4jBVCj.js","./assets/editor-Cf4xtLE8.js","./assets/editor-DNJHpuWv.css","./assets/engine-D9HvCiph.js","./assets/faq-D-kPOZ6F.js","./assets/features-BX7i1Uzi.js","./assets/features-BhFKCe5z.css","./assets/guides-D-kPOZ6F.js","./assets/guides/add-subtitles-to-reels-GfE39T3C.js","./assets/guides/add-subtitles-to-reels/hi-CaXSlxtc.js","./assets/guides/auto-subtitles-for-any-video-GfE39T3C.js","./assets/guides/choosing-the-right-voice-GfE39T3C.js","./assets/guides/commercial-use-of-ai-voices-explained-GfE39T3C.js","./assets/guides/connect-youtube-GfE39T3C.js","./assets/guides/create-your-own-ai-voice-guide-GfE39T3C.js","./assets/guides/free-transcription-with-whisper-GfE39T3C.js","./assets/guides/get-free-pexels-and-pixabay-keys-GfE39T3C.js","./assets/guides/how-to-make-a-youtube-voiceover-GfE39T3C.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-CaXSlxtc.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-GfE39T3C.js","./assets/guides/make-a-youtube-thumbnail-that-gets-clicks-GfE39T3C.js","./assets/guides/make-an-audiobook-chapter-GfE39T3C.js","./assets/guides/promote-your-long-youtube-video-with-shorts-GfE39T3C.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-CaXSlxtc.js","./assets/guides/pronunciation-fixes-for-names-and-brands-GfE39T3C.js","./assets/guides/set-up-free-ai-images-with-cloudflare-GfE39T3C.js","./assets/guides/sound-effects-and-expression-tags-GfE39T3C.js","./assets/guides/text-to-speech-for-studying-GfE39T3C.js","./assets/guides/using-pauses-in-text-to-speech-GfE39T3C.js","./assets/guides/using-pauses-in-text-to-speech/hi-CaXSlxtc.js","./assets/guides/write-scripts-that-sound-natural-GfE39T3C.js","./assets/guides/write-scripts-that-sound-natural/hi-CaXSlxtc.js","./assets/how-it-works-D-kPOZ6F.js","./assets/imagelib-ui-D_WkJoXc.js","./assets/index-CumzuaGe.css","./assets/keys-Du_r9Y-f.js","./assets/library-D8xSee1z.js","./assets/licences-D-kPOZ6F.js","./assets/mp3.worker-DUQ4OMHM.js","./assets/mt.worker-jnyIksqR.js","./assets/privacy-D-kPOZ6F.js","./assets/projects-BCoiHsOt.js","./assets/templates-ui-ZZVeU9qt.css","./assets/terms-D-kPOZ6F.js","./assets/theme-D-8Z-CPX.css","./assets/theme-DvO6vdJV.js","./assets/thumbdraw-BUDo8yPD.js","./assets/thumbtext-Cp_6cUvl.js","./assets/tour-ui-C4FECWuT.css","./assets/translate-BxZ647jZ.js","./assets/tts.worker-JZSCfDFL.js","./assets/upload-ui-84RDMEL7.js","./assets/use-D-kPOZ6F.js","./assets/use/audiobook-maker-GfE39T3C.js","./assets/use/auto-subtitles-GfE39T3C.js","./assets/use/create-your-own-ai-voice-GfE39T3C.js","./assets/use/free-transcription-GfE39T3C.js","./assets/use/free-tts-for-students-GfE39T3C.js","./assets/use/hindi-text-to-speech-GfE39T3C.js","./assets/use/podcast-dialogue-voice-GfE39T3C.js","./assets/use/reels-shorts-voice-GfE39T3C.js","./assets/use/sound-effects-for-stories-GfE39T3C.js","./assets/use/story-to-shorts-GfE39T3C.js","./assets/use/story-to-video-GfE39T3C.js","./assets/use/subtitles-generator-GfE39T3C.js","./assets/use/video-with-voice-GfE39T3C.js","./assets/use/youtube-thumbnail-maker-GfE39T3C.js","./assets/use/youtube-voiceover-GfE39T3C.js","./assets/youtube-C98l0RhY.js","./assets/youtube-Y6M1R1si.css","./assets/ytpkg-CT-Y_wIZ.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
