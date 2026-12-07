// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = '8f4fd1f840';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-BwcNTdGu.js","./assets/about-BwcNTdGu.js","./assets/abtest-DwZWbd3s.js","./assets/anton-latin-400-normal-8lrlsFWU.js","./assets/asr.worker-14bNlztQ.js","./assets/chapters-B8wIftOW.js","./assets/check-BXBvxf29.js","./assets/contact-BwcNTdGu.js","./assets/depth.worker-OxNOh6EV.js","./assets/doc-CoZdScMW.js","./assets/doc-DulBHoSc.css","./assets/editdraw-C_gKoasD.js","./assets/editor-Cf4xtLE8.js","./assets/editor-DNJHpuWv.css","./assets/faq-BwcNTdGu.js","./assets/features-BFhyKo-i.js","./assets/features-D2d4Z6La.css","./assets/grid-BGeXJdBq.css","./assets/grid-BJsEVhl2.js","./assets/grid-DnxI_EcU.js","./assets/guides-BwcNTdGu.js","./assets/guides/add-subtitles-to-reels-Bdo9y3DF.js","./assets/guides/add-subtitles-to-reels/hi-Pu6Shg5M.js","./assets/guides/auto-subtitles-for-any-video-Bdo9y3DF.js","./assets/guides/choosing-the-right-voice-Bdo9y3DF.js","./assets/guides/commercial-use-of-ai-voices-explained-Bdo9y3DF.js","./assets/guides/connect-youtube-Bdo9y3DF.js","./assets/guides/create-your-own-ai-voice-guide-Bdo9y3DF.js","./assets/guides/free-transcription-with-whisper-Bdo9y3DF.js","./assets/guides/get-free-pexels-and-pixabay-keys-Bdo9y3DF.js","./assets/guides/how-to-make-a-youtube-voiceover-Bdo9y3DF.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-Pu6Shg5M.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-Bdo9y3DF.js","./assets/guides/make-a-youtube-thumbnail-that-gets-clicks-Bdo9y3DF.js","./assets/guides/make-an-audiobook-chapter-Bdo9y3DF.js","./assets/guides/promote-your-long-youtube-video-with-shorts-Bdo9y3DF.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-Pu6Shg5M.js","./assets/guides/pronunciation-fixes-for-names-and-brands-Bdo9y3DF.js","./assets/guides/set-up-free-ai-images-with-cloudflare-Bdo9y3DF.js","./assets/guides/sound-effects-and-expression-tags-Bdo9y3DF.js","./assets/guides/text-to-speech-for-studying-Bdo9y3DF.js","./assets/guides/using-pauses-in-text-to-speech-Bdo9y3DF.js","./assets/guides/using-pauses-in-text-to-speech/hi-Pu6Shg5M.js","./assets/guides/write-scripts-that-sound-natural-Bdo9y3DF.js","./assets/guides/write-scripts-that-sound-natural/hi-Pu6Shg5M.js","./assets/how-it-works-BwcNTdGu.js","./assets/imagelib-ui-BahcurAT.js","./assets/index-CHhwUQZ6.css","./assets/keys-Du_r9Y-f.js","./assets/library-Cb-W93SS.js","./assets/licences-BwcNTdGu.js","./assets/mp3.worker-BLZxiZAC.js","./assets/mt.worker-jnyIksqR.js","./assets/pastein-CYviStuq.js","./assets/player-xuLpyBgA.js","./assets/privacy-BwcNTdGu.js","./assets/projects-D7JLK6QA.js","./assets/promptpack-ui-BXdXsIXb.css","./assets/series-9VgAIS8H.js","./assets/shortcta-CCjAXO__.js","./assets/soundcheck-CiMXIOzX.css","./assets/soundcheck-CvE7XK9d.js","./assets/storyseries-CJm6ptQs.js","./assets/storyseries-rtWfMDlz.css","./assets/templates-ui-ZZVeU9qt.css","./assets/terms-BwcNTdGu.js","./assets/theme-DFh43wVF.js","./assets/theme-ndiZBI4t.css","./assets/thumbdraw-4VAT6WN1.js","./assets/thumbtext-CYG7c_e3.js","./assets/tick.worker-DjBx1sXE.js","./assets/tour-ui-C4FECWuT.css","./assets/translate-BxZ647jZ.js","./assets/tts.worker-CZU3-RAH.js","./assets/upload-ui-D95MAEpM.js","./assets/use-BwcNTdGu.js","./assets/use/audiobook-maker-Bdo9y3DF.js","./assets/use/auto-subtitles-Bdo9y3DF.js","./assets/use/create-your-own-ai-voice-Bdo9y3DF.js","./assets/use/free-transcription-Bdo9y3DF.js","./assets/use/free-tts-for-students-Bdo9y3DF.js","./assets/use/hindi-text-to-speech-Bdo9y3DF.js","./assets/use/podcast-dialogue-voice-Bdo9y3DF.js","./assets/use/reels-shorts-voice-Bdo9y3DF.js","./assets/use/sound-effects-for-stories-Bdo9y3DF.js","./assets/use/story-to-shorts-Bdo9y3DF.js","./assets/use/story-to-video-Bdo9y3DF.js","./assets/use/subtitles-generator-Bdo9y3DF.js","./assets/use/video-with-voice-Bdo9y3DF.js","./assets/use/youtube-thumbnail-maker-Bdo9y3DF.js","./assets/use/youtube-voiceover-Bdo9y3DF.js","./assets/vision-D2s7WVZO.js","./assets/vision.worker-pmah13Rc.js","./assets/work-DKJkzqSP.js","./assets/writer-Css1gPI1.js","./assets/writer-ui-DzNxKIxs.css","./assets/youtube-CcHJwdmQ.js","./assets/youtube-Y6M1R1si.css","./assets/ytpkg-DnhqOivj.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
