// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = '1daa8b922d';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-CwC46P_M.js","./assets/about-CwC46P_M.js","./assets/abtest-DwZWbd3s.js","./assets/asr.worker-14bNlztQ.js","./assets/audio-CHBy_uTA.js","./assets/chapters-B8wIftOW.js","./assets/check-CW31z96R.js","./assets/contact-CwC46P_M.js","./assets/depth.worker-OxNOh6EV.js","./assets/diskwrite.worker-P13CcyFC.js","./assets/doc-D3wRqUc7.js","./assets/doc-DulBHoSc.css","./assets/download-D35UdTc_.js","./assets/editor-BTZMJsZq.css","./assets/editor-D4ZI-xXB.js","./assets/faq-CwC46P_M.js","./assets/grid-BGeXJdBq.css","./assets/grid-BJsEVhl2.js","./assets/grid-DnxI_EcU.js","./assets/guides-CwC46P_M.js","./assets/guides/add-subtitles-to-reels-CuBkuglO.js","./assets/guides/add-subtitles-to-reels/hi-DrqaAp1b.js","./assets/guides/auto-subtitles-for-any-video-CuBkuglO.js","./assets/guides/choosing-the-right-voice-CuBkuglO.js","./assets/guides/commercial-use-of-ai-voices-explained-CuBkuglO.js","./assets/guides/connect-youtube-CuBkuglO.js","./assets/guides/create-your-own-ai-voice-guide-CuBkuglO.js","./assets/guides/free-transcription-with-whisper-CuBkuglO.js","./assets/guides/get-free-pexels-and-pixabay-keys-CuBkuglO.js","./assets/guides/how-to-make-a-youtube-voiceover-CuBkuglO.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-DrqaAp1b.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-CuBkuglO.js","./assets/guides/make-a-youtube-thumbnail-that-gets-clicks-CuBkuglO.js","./assets/guides/make-an-audiobook-chapter-CuBkuglO.js","./assets/guides/promote-your-long-youtube-video-with-shorts-CuBkuglO.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-DrqaAp1b.js","./assets/guides/pronunciation-fixes-for-names-and-brands-CuBkuglO.js","./assets/guides/set-up-free-ai-images-with-cloudflare-CuBkuglO.js","./assets/guides/sound-effects-and-expression-tags-CuBkuglO.js","./assets/guides/text-to-speech-for-studying-CuBkuglO.js","./assets/guides/using-pauses-in-text-to-speech-CuBkuglO.js","./assets/guides/using-pauses-in-text-to-speech/hi-DrqaAp1b.js","./assets/guides/write-scripts-that-sound-natural-CuBkuglO.js","./assets/guides/write-scripts-that-sound-natural/hi-DrqaAp1b.js","./assets/how-it-works-CwC46P_M.js","./assets/index-EXufB4nj.css","./assets/keys-Du_r9Y-f.js","./assets/library-ByxeXTjl.js","./assets/licences-CwC46P_M.js","./assets/lowmem-ui-15ni-dHQ.css","./assets/lowmem-ui-CUYT_ln1.js","./assets/mp3.worker-BLZxiZAC.js","./assets/mt.worker-jnyIksqR.js","./assets/pastein-CYviStuq.js","./assets/player-CSylwfnw.js","./assets/privacy-CwC46P_M.js","./assets/projects-DqXjUNDe.js","./assets/promptpack-ui-DEdXEbXw.css","./assets/series-B78Acft3.js","./assets/shortcta-CCjAXO__.js","./assets/storyseries-CJm6ptQs.js","./assets/storyseries-rtWfMDlz.css","./assets/subdesigner-ui-C04KyVzG.css","./assets/sync-ui-BCyNZnh-.css","./assets/templates-ui-ZZVeU9qt.css","./assets/terms-CwC46P_M.js","./assets/theme-CA47t-zi.js","./assets/theme-ndiZBI4t.css","./assets/thumbdraw-B9ix-jnX.js","./assets/thumbtext-Bu-bhb2u.js","./assets/tick.worker-DjBx1sXE.js","./assets/tour-ui-C4FECWuT.css","./assets/translate-BxZ647jZ.js","./assets/tts.worker-C3gJ0am5.js","./assets/upload-ui-DDRGhtUd.js","./assets/use-CwC46P_M.js","./assets/use/audiobook-maker-CuBkuglO.js","./assets/use/auto-subtitles-CuBkuglO.js","./assets/use/create-your-own-ai-voice-CuBkuglO.js","./assets/use/free-transcription-CuBkuglO.js","./assets/use/free-tts-for-students-CuBkuglO.js","./assets/use/hindi-text-to-speech-CuBkuglO.js","./assets/use/podcast-dialogue-voice-CuBkuglO.js","./assets/use/reels-shorts-voice-CuBkuglO.js","./assets/use/sound-effects-for-stories-CuBkuglO.js","./assets/use/story-to-shorts-CuBkuglO.js","./assets/use/story-to-video-CuBkuglO.js","./assets/use/subtitles-generator-CuBkuglO.js","./assets/use/video-with-voice-CuBkuglO.js","./assets/use/youtube-thumbnail-maker-CuBkuglO.js","./assets/use/youtube-voiceover-CuBkuglO.js","./assets/vision.worker-pmah13Rc.js","./assets/wav-Chy2COTC.css","./assets/wav-HkfjSDTn.js","./assets/work-DShEue1h.js","./assets/writer-Css1gPI1.js","./assets/writer-ui-DzNxKIxs.css","./assets/youtube-BsnLRof0.js","./assets/youtube-Y6M1R1si.css","./assets/ytpkg-DnhqOivj.js","./assets/ytupload-D88I5lpt.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
  // model files go straight to the network: the app keeps them in its own model cache, so they are never stored twice or fetched again here
  if (/\/model\//.test(url.pathname)) return;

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
