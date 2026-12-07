// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = '62e6f1fb2f';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-B704PpNY.js","./assets/about-B704PpNY.js","./assets/abtest-DwZWbd3s.js","./assets/anton-latin-400-normal-8lrlsFWU.js","./assets/asr.worker-14bNlztQ.js","./assets/chapters-B8wIftOW.js","./assets/check-C14DX1Tg.js","./assets/contact-B704PpNY.js","./assets/depth.worker-OxNOh6EV.js","./assets/doc-CW83h__R.js","./assets/doc-DulBHoSc.css","./assets/editdraw-BP5OGsiH.js","./assets/editor-Cf4xtLE8.js","./assets/editor-DNJHpuWv.css","./assets/faq-B704PpNY.js","./assets/features-BFhyKo-i.js","./assets/features-D2d4Z6La.css","./assets/grid-BGeXJdBq.css","./assets/grid-BJsEVhl2.js","./assets/grid-DnxI_EcU.js","./assets/guides-B704PpNY.js","./assets/guides/add-subtitles-to-reels-oZ-eSGwq.js","./assets/guides/add-subtitles-to-reels/hi-CVmWap-v.js","./assets/guides/auto-subtitles-for-any-video-oZ-eSGwq.js","./assets/guides/choosing-the-right-voice-oZ-eSGwq.js","./assets/guides/commercial-use-of-ai-voices-explained-oZ-eSGwq.js","./assets/guides/connect-youtube-oZ-eSGwq.js","./assets/guides/create-your-own-ai-voice-guide-oZ-eSGwq.js","./assets/guides/free-transcription-with-whisper-oZ-eSGwq.js","./assets/guides/get-free-pexels-and-pixabay-keys-oZ-eSGwq.js","./assets/guides/how-to-make-a-youtube-voiceover-oZ-eSGwq.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-CVmWap-v.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-oZ-eSGwq.js","./assets/guides/make-a-youtube-thumbnail-that-gets-clicks-oZ-eSGwq.js","./assets/guides/make-an-audiobook-chapter-oZ-eSGwq.js","./assets/guides/promote-your-long-youtube-video-with-shorts-oZ-eSGwq.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-CVmWap-v.js","./assets/guides/pronunciation-fixes-for-names-and-brands-oZ-eSGwq.js","./assets/guides/set-up-free-ai-images-with-cloudflare-oZ-eSGwq.js","./assets/guides/sound-effects-and-expression-tags-oZ-eSGwq.js","./assets/guides/text-to-speech-for-studying-oZ-eSGwq.js","./assets/guides/using-pauses-in-text-to-speech-oZ-eSGwq.js","./assets/guides/using-pauses-in-text-to-speech/hi-CVmWap-v.js","./assets/guides/write-scripts-that-sound-natural-oZ-eSGwq.js","./assets/guides/write-scripts-that-sound-natural/hi-CVmWap-v.js","./assets/how-it-works-B704PpNY.js","./assets/imagelib-ui-DCzMxSOv.js","./assets/index-Bz-udcsa.css","./assets/keys-Du_r9Y-f.js","./assets/library-Caf_a_Hp.js","./assets/licences-B704PpNY.js","./assets/mp3.worker-BLZxiZAC.js","./assets/mt.worker-jnyIksqR.js","./assets/pastein-CYviStuq.js","./assets/player-xuLpyBgA.js","./assets/privacy-B704PpNY.js","./assets/projects-DE4DUiBl.js","./assets/promptpack-ui-BXdXsIXb.css","./assets/soundcheck-CiMXIOzX.css","./assets/soundcheck-D4n84fUx.js","./assets/templates-ui-ZZVeU9qt.css","./assets/terms-B704PpNY.js","./assets/theme-C9wul2wJ.js","./assets/theme-ndiZBI4t.css","./assets/thumbdraw-CxKucGl-.js","./assets/thumbtext-BWq__wsp.js","./assets/tick.worker-DjBx1sXE.js","./assets/tour-ui-C4FECWuT.css","./assets/translate-BxZ647jZ.js","./assets/tts.worker-BMNtAjAt.js","./assets/upload-ui-DeX5r2sa.js","./assets/use-B704PpNY.js","./assets/use/audiobook-maker-oZ-eSGwq.js","./assets/use/auto-subtitles-oZ-eSGwq.js","./assets/use/create-your-own-ai-voice-oZ-eSGwq.js","./assets/use/free-transcription-oZ-eSGwq.js","./assets/use/free-tts-for-students-oZ-eSGwq.js","./assets/use/hindi-text-to-speech-oZ-eSGwq.js","./assets/use/podcast-dialogue-voice-oZ-eSGwq.js","./assets/use/reels-shorts-voice-oZ-eSGwq.js","./assets/use/sound-effects-for-stories-oZ-eSGwq.js","./assets/use/story-to-shorts-oZ-eSGwq.js","./assets/use/story-to-video-oZ-eSGwq.js","./assets/use/subtitles-generator-oZ-eSGwq.js","./assets/use/video-with-voice-oZ-eSGwq.js","./assets/use/youtube-thumbnail-maker-oZ-eSGwq.js","./assets/use/youtube-voiceover-oZ-eSGwq.js","./assets/vision-D2s7WVZO.js","./assets/vision.worker-pmah13Rc.js","./assets/work-Bjfn8tby.js","./assets/youtube-DW_W901g.js","./assets/youtube-Y6M1R1si.css","./assets/ytpkg-DnhqOivj.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
