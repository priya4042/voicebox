// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = 'aa158e2a13';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-CaMnoXbz.js","./assets/about-CaMnoXbz.js","./assets/abtest-DwZWbd3s.js","./assets/anton-latin-400-normal-8lrlsFWU.js","./assets/asr.worker-14bNlztQ.js","./assets/chapters-SayoNvuA.js","./assets/check-B6nGptI6.js","./assets/contact-CaMnoXbz.js","./assets/depth.worker-OxNOh6EV.js","./assets/doc-BMBtm5wr.js","./assets/doc-DulBHoSc.css","./assets/editdraw-BoQmtYpK.js","./assets/editor-Cf4xtLE8.js","./assets/editor-DNJHpuWv.css","./assets/engine-D_nw1kaN.js","./assets/faq-CaMnoXbz.js","./assets/features-BX7i1Uzi.js","./assets/features-BhFKCe5z.css","./assets/guides-CaMnoXbz.js","./assets/guides/add-subtitles-to-reels-Cx-0NaWF.js","./assets/guides/add-subtitles-to-reels/hi-BP6CsZQA.js","./assets/guides/auto-subtitles-for-any-video-Cx-0NaWF.js","./assets/guides/choosing-the-right-voice-Cx-0NaWF.js","./assets/guides/commercial-use-of-ai-voices-explained-Cx-0NaWF.js","./assets/guides/connect-youtube-Cx-0NaWF.js","./assets/guides/create-your-own-ai-voice-guide-Cx-0NaWF.js","./assets/guides/free-transcription-with-whisper-Cx-0NaWF.js","./assets/guides/get-free-pexels-and-pixabay-keys-Cx-0NaWF.js","./assets/guides/how-to-make-a-youtube-voiceover-Cx-0NaWF.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-BP6CsZQA.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-Cx-0NaWF.js","./assets/guides/make-a-youtube-thumbnail-that-gets-clicks-Cx-0NaWF.js","./assets/guides/make-an-audiobook-chapter-Cx-0NaWF.js","./assets/guides/promote-your-long-youtube-video-with-shorts-Cx-0NaWF.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-BP6CsZQA.js","./assets/guides/pronunciation-fixes-for-names-and-brands-Cx-0NaWF.js","./assets/guides/set-up-free-ai-images-with-cloudflare-Cx-0NaWF.js","./assets/guides/sound-effects-and-expression-tags-Cx-0NaWF.js","./assets/guides/text-to-speech-for-studying-Cx-0NaWF.js","./assets/guides/using-pauses-in-text-to-speech-Cx-0NaWF.js","./assets/guides/using-pauses-in-text-to-speech/hi-BP6CsZQA.js","./assets/guides/write-scripts-that-sound-natural-Cx-0NaWF.js","./assets/guides/write-scripts-that-sound-natural/hi-BP6CsZQA.js","./assets/how-it-works-CaMnoXbz.js","./assets/imagelib-ui-Z4iYSyFV.js","./assets/index-Dri5XXJm.css","./assets/keys-Du_r9Y-f.js","./assets/library-CVCyjZgu.js","./assets/licences-CaMnoXbz.js","./assets/mp3.worker-DUQ4OMHM.js","./assets/mt.worker-jnyIksqR.js","./assets/privacy-CaMnoXbz.js","./assets/projects-ByP60aFL.js","./assets/promptpack-ui-BXdXsIXb.css","./assets/templates-ui-ZZVeU9qt.css","./assets/terms-CaMnoXbz.js","./assets/theme-CS3ZbJ2f.js","./assets/theme-Dsf5H7-z.css","./assets/thumbdraw-DJ130CnJ.js","./assets/thumbtext-CAwK2nia.js","./assets/tour-ui-C4FECWuT.css","./assets/translate-BxZ647jZ.js","./assets/tts.worker-JZSCfDFL.js","./assets/upload-ui-D-5lha29.js","./assets/use-CaMnoXbz.js","./assets/use/audiobook-maker-Cx-0NaWF.js","./assets/use/auto-subtitles-Cx-0NaWF.js","./assets/use/create-your-own-ai-voice-Cx-0NaWF.js","./assets/use/free-transcription-Cx-0NaWF.js","./assets/use/free-tts-for-students-Cx-0NaWF.js","./assets/use/hindi-text-to-speech-Cx-0NaWF.js","./assets/use/podcast-dialogue-voice-Cx-0NaWF.js","./assets/use/reels-shorts-voice-Cx-0NaWF.js","./assets/use/sound-effects-for-stories-Cx-0NaWF.js","./assets/use/story-to-shorts-Cx-0NaWF.js","./assets/use/story-to-video-Cx-0NaWF.js","./assets/use/subtitles-generator-Cx-0NaWF.js","./assets/use/video-with-voice-Cx-0NaWF.js","./assets/use/youtube-thumbnail-maker-Cx-0NaWF.js","./assets/use/youtube-voiceover-Cx-0NaWF.js","./assets/youtube-Y6M1R1si.css","./assets/youtube-yXtYPuid.js","./assets/ytpkg-Dewur0fR.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
