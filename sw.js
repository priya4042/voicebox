// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = '3d72086efb';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-BtC9T15d.js","./assets/about-BtC9T15d.js","./assets/abtest-DwZWbd3s.js","./assets/anton-latin-400-normal-8lrlsFWU.js","./assets/asr.worker-14bNlztQ.js","./assets/chapters-B8wIftOW.js","./assets/check-BjRT_l6k.js","./assets/contact-BtC9T15d.js","./assets/depth.worker-OxNOh6EV.js","./assets/doc-D-KGgYmG.js","./assets/doc-DulBHoSc.css","./assets/editdraw-CVJKQ_C2.js","./assets/editor-Cf4xtLE8.js","./assets/editor-DNJHpuWv.css","./assets/faq-BtC9T15d.js","./assets/features-BiuPyH4i.css","./assets/features-C9tNCkUp.js","./assets/grid-BGeXJdBq.css","./assets/grid-BJsEVhl2.js","./assets/grid-DnxI_EcU.js","./assets/guides-BtC9T15d.js","./assets/guides/add-subtitles-to-reels-DAnkDDsx.js","./assets/guides/add-subtitles-to-reels/hi-C_QemgfZ.js","./assets/guides/auto-subtitles-for-any-video-DAnkDDsx.js","./assets/guides/choosing-the-right-voice-DAnkDDsx.js","./assets/guides/commercial-use-of-ai-voices-explained-DAnkDDsx.js","./assets/guides/connect-youtube-DAnkDDsx.js","./assets/guides/create-your-own-ai-voice-guide-DAnkDDsx.js","./assets/guides/free-transcription-with-whisper-DAnkDDsx.js","./assets/guides/get-free-pexels-and-pixabay-keys-DAnkDDsx.js","./assets/guides/how-to-make-a-youtube-voiceover-DAnkDDsx.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-C_QemgfZ.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-DAnkDDsx.js","./assets/guides/make-a-youtube-thumbnail-that-gets-clicks-DAnkDDsx.js","./assets/guides/make-an-audiobook-chapter-DAnkDDsx.js","./assets/guides/promote-your-long-youtube-video-with-shorts-DAnkDDsx.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-C_QemgfZ.js","./assets/guides/pronunciation-fixes-for-names-and-brands-DAnkDDsx.js","./assets/guides/set-up-free-ai-images-with-cloudflare-DAnkDDsx.js","./assets/guides/sound-effects-and-expression-tags-DAnkDDsx.js","./assets/guides/text-to-speech-for-studying-DAnkDDsx.js","./assets/guides/using-pauses-in-text-to-speech-DAnkDDsx.js","./assets/guides/using-pauses-in-text-to-speech/hi-C_QemgfZ.js","./assets/guides/write-scripts-that-sound-natural-DAnkDDsx.js","./assets/guides/write-scripts-that-sound-natural/hi-C_QemgfZ.js","./assets/how-it-works-BtC9T15d.js","./assets/imagelib-ui-BEe2YzIV.js","./assets/index-Bz-udcsa.css","./assets/keys-Du_r9Y-f.js","./assets/library-BvF1X81c.js","./assets/licences-BtC9T15d.js","./assets/mp3.worker-BLZxiZAC.js","./assets/mt.worker-jnyIksqR.js","./assets/pastein-CYviStuq.js","./assets/player-xuLpyBgA.js","./assets/privacy-BtC9T15d.js","./assets/projects-CVI_pNxT.js","./assets/promptpack-ui-BXdXsIXb.css","./assets/soundcheck-CiMXIOzX.css","./assets/soundcheck-D6YjUt7O.js","./assets/templates-ui-ZZVeU9qt.css","./assets/terms-BtC9T15d.js","./assets/theme-CypKym4o.js","./assets/theme-ndiZBI4t.css","./assets/thumbdraw-ODgTbOxT.js","./assets/thumbtext-CL_2qZBS.js","./assets/tick.worker-DjBx1sXE.js","./assets/tour-ui-C4FECWuT.css","./assets/translate-BxZ647jZ.js","./assets/tts.worker-BMNtAjAt.js","./assets/upload-ui-CC_Kwafk.js","./assets/use-BtC9T15d.js","./assets/use/audiobook-maker-DAnkDDsx.js","./assets/use/auto-subtitles-DAnkDDsx.js","./assets/use/create-your-own-ai-voice-DAnkDDsx.js","./assets/use/free-transcription-DAnkDDsx.js","./assets/use/free-tts-for-students-DAnkDDsx.js","./assets/use/hindi-text-to-speech-DAnkDDsx.js","./assets/use/podcast-dialogue-voice-DAnkDDsx.js","./assets/use/reels-shorts-voice-DAnkDDsx.js","./assets/use/sound-effects-for-stories-DAnkDDsx.js","./assets/use/story-to-shorts-DAnkDDsx.js","./assets/use/story-to-video-DAnkDDsx.js","./assets/use/subtitles-generator-DAnkDDsx.js","./assets/use/video-with-voice-DAnkDDsx.js","./assets/use/youtube-thumbnail-maker-DAnkDDsx.js","./assets/use/youtube-voiceover-DAnkDDsx.js","./assets/vision-D2s7WVZO.js","./assets/vision.worker-pmah13Rc.js","./assets/work-BkhJrfiD.js","./assets/youtube-Db76M0EC.js","./assets/youtube-Y6M1R1si.css","./assets/ytpkg-DqTCubTS.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
