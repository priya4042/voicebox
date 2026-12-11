// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = '2effc5b567';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-BCIj_FhI.js","./assets/about-BCIj_FhI.js","./assets/abtest-DwZWbd3s.js","./assets/asr.worker-14bNlztQ.js","./assets/audio-17mQmgKP.js","./assets/chapters-B8wIftOW.js","./assets/check-B9JJKcMk.js","./assets/contact-BCIj_FhI.js","./assets/depth.worker-OxNOh6EV.js","./assets/diskwrite.worker-P13CcyFC.js","./assets/doc-DulBHoSc.css","./assets/doc-mKNmtDSB.js","./assets/download-CbZ0_m2j.js","./assets/editor-BTZMJsZq.css","./assets/editor-D4ZI-xXB.js","./assets/faq-BCIj_FhI.js","./assets/grid-BGeXJdBq.css","./assets/grid-BJsEVhl2.js","./assets/grid-BtZNaVY5.js","./assets/gridassign-qYAIWDte.css","./assets/guides-BCIj_FhI.js","./assets/guides/add-subtitles-to-reels-C5YRn7F-.js","./assets/guides/add-subtitles-to-reels/hi-BY-7rJSh.js","./assets/guides/auto-subtitles-for-any-video-C5YRn7F-.js","./assets/guides/choosing-the-right-voice-C5YRn7F-.js","./assets/guides/commercial-use-of-ai-voices-explained-C5YRn7F-.js","./assets/guides/connect-youtube-C5YRn7F-.js","./assets/guides/create-your-own-ai-voice-guide-C5YRn7F-.js","./assets/guides/free-transcription-with-whisper-C5YRn7F-.js","./assets/guides/get-free-pexels-and-pixabay-keys-C5YRn7F-.js","./assets/guides/how-to-make-a-youtube-voiceover-C5YRn7F-.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-BY-7rJSh.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-C5YRn7F-.js","./assets/guides/make-a-youtube-thumbnail-that-gets-clicks-C5YRn7F-.js","./assets/guides/make-an-audiobook-chapter-C5YRn7F-.js","./assets/guides/promote-your-long-youtube-video-with-shorts-C5YRn7F-.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-BY-7rJSh.js","./assets/guides/pronunciation-fixes-for-names-and-brands-C5YRn7F-.js","./assets/guides/set-up-free-ai-images-with-cloudflare-C5YRn7F-.js","./assets/guides/sound-effects-and-expression-tags-C5YRn7F-.js","./assets/guides/text-to-speech-for-studying-C5YRn7F-.js","./assets/guides/using-pauses-in-text-to-speech-C5YRn7F-.js","./assets/guides/using-pauses-in-text-to-speech/hi-BY-7rJSh.js","./assets/guides/write-scripts-that-sound-natural-C5YRn7F-.js","./assets/guides/write-scripts-that-sound-natural/hi-BY-7rJSh.js","./assets/how-it-works-BCIj_FhI.js","./assets/index-EXufB4nj.css","./assets/keys-Du_r9Y-f.js","./assets/library-3pb2uWdZ.js","./assets/licences-BCIj_FhI.js","./assets/lowmem-ui-15ni-dHQ.css","./assets/lowmem-ui-Cce8U9Vz.js","./assets/mp3.worker-BLZxiZAC.js","./assets/mt.worker-jnyIksqR.js","./assets/pastein-CYviStuq.js","./assets/player-CSylwfnw.js","./assets/privacy-BCIj_FhI.js","./assets/projects-Cse3Gz3n.js","./assets/promptpack-ui-DEdXEbXw.css","./assets/series-BVNlWRYF.js","./assets/shortcta-CCjAXO__.js","./assets/storyseries-CJm6ptQs.js","./assets/storyseries-rtWfMDlz.css","./assets/subdesigner-ui-C04KyVzG.css","./assets/sync-ui-BCyNZnh-.css","./assets/templates-ui-ZZVeU9qt.css","./assets/terms-BCIj_FhI.js","./assets/theme-BDU-oXlG.js","./assets/theme-ndiZBI4t.css","./assets/thumbdraw-BA9Dou7p.js","./assets/thumbtext-DJX8dMTH.js","./assets/tick.worker-DjBx1sXE.js","./assets/tour-ui-C4FECWuT.css","./assets/translate-BxZ647jZ.js","./assets/tts.worker-C3gJ0am5.js","./assets/upload-ui-DVlrgrM6.js","./assets/use-BCIj_FhI.js","./assets/use/audiobook-maker-C5YRn7F-.js","./assets/use/auto-subtitles-C5YRn7F-.js","./assets/use/create-your-own-ai-voice-C5YRn7F-.js","./assets/use/free-transcription-C5YRn7F-.js","./assets/use/free-tts-for-students-C5YRn7F-.js","./assets/use/hindi-text-to-speech-C5YRn7F-.js","./assets/use/podcast-dialogue-voice-C5YRn7F-.js","./assets/use/reels-shorts-voice-C5YRn7F-.js","./assets/use/sound-effects-for-stories-C5YRn7F-.js","./assets/use/story-to-shorts-C5YRn7F-.js","./assets/use/story-to-video-C5YRn7F-.js","./assets/use/subtitles-generator-C5YRn7F-.js","./assets/use/video-with-voice-C5YRn7F-.js","./assets/use/youtube-thumbnail-maker-C5YRn7F-.js","./assets/use/youtube-voiceover-C5YRn7F-.js","./assets/vision.worker-pmah13Rc.js","./assets/wav-Chy2COTC.css","./assets/wav-HkfjSDTn.js","./assets/work-Bl0rTAQ-.js","./assets/writer-Css1gPI1.js","./assets/writer-ui-DzNxKIxs.css","./assets/youtube-Y6M1R1si.css","./assets/youtube-YaEyl7DR.js","./assets/ytpkg-DnhqOivj.js","./assets/ytupload-D88I5lpt.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
