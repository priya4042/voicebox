// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = '4a65949289';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-Dt_ZElmf.js","./assets/about-Dt_ZElmf.js","./assets/abtest-DwZWbd3s.js","./assets/asr.worker-14bNlztQ.js","./assets/audio-CmlBNYmg.js","./assets/chapters-B8wIftOW.js","./assets/check-C_csSXCH.js","./assets/contact-Dt_ZElmf.js","./assets/depth.worker-OxNOh6EV.js","./assets/diskwrite.worker-P13CcyFC.js","./assets/doc-Bop9ji9y.js","./assets/doc-DulBHoSc.css","./assets/download-CnVJjF7d.js","./assets/editor-BTZMJsZq.css","./assets/editor-D4ZI-xXB.js","./assets/faq-Dt_ZElmf.js","./assets/grid-BGeXJdBq.css","./assets/grid-BJsEVhl2.js","./assets/grid-BtZNaVY5.js","./assets/gridassign-qYAIWDte.css","./assets/guides-Dt_ZElmf.js","./assets/guides/add-subtitles-to-reels-D-uviRCd.js","./assets/guides/add-subtitles-to-reels/hi-BfYotPOG.js","./assets/guides/auto-subtitles-for-any-video-D-uviRCd.js","./assets/guides/choosing-the-right-voice-D-uviRCd.js","./assets/guides/commercial-use-of-ai-voices-explained-D-uviRCd.js","./assets/guides/connect-youtube-D-uviRCd.js","./assets/guides/create-your-own-ai-voice-guide-D-uviRCd.js","./assets/guides/free-transcription-with-whisper-D-uviRCd.js","./assets/guides/get-free-pexels-and-pixabay-keys-D-uviRCd.js","./assets/guides/how-to-make-a-youtube-voiceover-D-uviRCd.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-BfYotPOG.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-D-uviRCd.js","./assets/guides/make-a-youtube-thumbnail-that-gets-clicks-D-uviRCd.js","./assets/guides/make-an-audiobook-chapter-D-uviRCd.js","./assets/guides/promote-your-long-youtube-video-with-shorts-D-uviRCd.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-BfYotPOG.js","./assets/guides/pronunciation-fixes-for-names-and-brands-D-uviRCd.js","./assets/guides/set-up-free-ai-images-with-cloudflare-D-uviRCd.js","./assets/guides/sound-effects-and-expression-tags-D-uviRCd.js","./assets/guides/text-to-speech-for-studying-D-uviRCd.js","./assets/guides/using-pauses-in-text-to-speech-D-uviRCd.js","./assets/guides/using-pauses-in-text-to-speech/hi-BfYotPOG.js","./assets/guides/write-scripts-that-sound-natural-D-uviRCd.js","./assets/guides/write-scripts-that-sound-natural/hi-BfYotPOG.js","./assets/how-it-works-Dt_ZElmf.js","./assets/index-GvqKfVVv.css","./assets/keys-Du_r9Y-f.js","./assets/library-naghzZLz.js","./assets/licences-Dt_ZElmf.js","./assets/lowmem-ui-15ni-dHQ.css","./assets/lowmem-ui-BIW2bHTF.js","./assets/mp3.worker-BLZxiZAC.js","./assets/mt.worker-jnyIksqR.js","./assets/pastein-CYviStuq.js","./assets/player-CSylwfnw.js","./assets/privacy-Dt_ZElmf.js","./assets/projects-Cu585yDz.js","./assets/promptpack-ui-DEdXEbXw.css","./assets/series-CmBsNnqk.js","./assets/shortcta-CCjAXO__.js","./assets/storyseries-CJm6ptQs.js","./assets/storyseries-rtWfMDlz.css","./assets/subdesigner-ui-C04KyVzG.css","./assets/sync-ui-BCyNZnh-.css","./assets/templates-ui-ZZVeU9qt.css","./assets/terms-Dt_ZElmf.js","./assets/theme-CVzhNNx1.js","./assets/theme-ndiZBI4t.css","./assets/thumbdraw-Cpo6Qxbh.js","./assets/thumbtext-B060ppxa.js","./assets/tick.worker-DjBx1sXE.js","./assets/tour-ui-C4FECWuT.css","./assets/translate-BxZ647jZ.js","./assets/tts.worker-C3gJ0am5.js","./assets/upload-ui-C1FC4irF.js","./assets/use-Dt_ZElmf.js","./assets/use/audiobook-maker-D-uviRCd.js","./assets/use/auto-subtitles-D-uviRCd.js","./assets/use/create-your-own-ai-voice-D-uviRCd.js","./assets/use/free-transcription-D-uviRCd.js","./assets/use/free-tts-for-students-D-uviRCd.js","./assets/use/hindi-text-to-speech-D-uviRCd.js","./assets/use/podcast-dialogue-voice-D-uviRCd.js","./assets/use/reels-shorts-voice-D-uviRCd.js","./assets/use/sound-effects-for-stories-D-uviRCd.js","./assets/use/story-to-shorts-D-uviRCd.js","./assets/use/story-to-video-D-uviRCd.js","./assets/use/subtitles-generator-D-uviRCd.js","./assets/use/video-with-voice-D-uviRCd.js","./assets/use/youtube-thumbnail-maker-D-uviRCd.js","./assets/use/youtube-voiceover-D-uviRCd.js","./assets/vision.worker-pmah13Rc.js","./assets/wav-D6h3JhMq.js","./assets/wav-Dbev2hjS.css","./assets/work-C3NffVuH.js","./assets/writer-Css1gPI1.js","./assets/writer-ui-DzNxKIxs.css","./assets/youtube-536VT-Qd.js","./assets/youtube-Y6M1R1si.css","./assets/ytpkg-DnhqOivj.js","./assets/ytupload-D88I5lpt.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
