// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = 'd097dc01e1';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-CxGCx3CM.js","./assets/about-CxGCx3CM.js","./assets/abtest-DwZWbd3s.js","./assets/anton-latin-400-normal-8lrlsFWU.js","./assets/asr.worker-14bNlztQ.js","./assets/chapters-Dc7p5xfR.js","./assets/check-Dfl6ggu2.js","./assets/contact-CxGCx3CM.js","./assets/depth.worker-OxNOh6EV.js","./assets/doc-C6ufrkDh.js","./assets/doc-m5y2eyNI.css","./assets/download-CysQv69M.js","./assets/editdraw-Cb1M3tUx.js","./assets/editor-Cf4xtLE8.js","./assets/editor-DNJHpuWv.css","./assets/engine-BveOJxlc.js","./assets/faq-CxGCx3CM.js","./assets/features-BFBCTGda.css","./assets/features-CWFPy4jW.js","./assets/guides-CxGCx3CM.js","./assets/guides/add-subtitles-to-reels-ZEIdjikF.js","./assets/guides/add-subtitles-to-reels/hi-pLHJKhFq.js","./assets/guides/auto-subtitles-for-any-video-ZEIdjikF.js","./assets/guides/choosing-the-right-voice-ZEIdjikF.js","./assets/guides/commercial-use-of-ai-voices-explained-ZEIdjikF.js","./assets/guides/connect-youtube-ZEIdjikF.js","./assets/guides/create-your-own-ai-voice-guide-ZEIdjikF.js","./assets/guides/free-transcription-with-whisper-ZEIdjikF.js","./assets/guides/get-free-pexels-and-pixabay-keys-ZEIdjikF.js","./assets/guides/how-to-make-a-youtube-voiceover-ZEIdjikF.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-pLHJKhFq.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-ZEIdjikF.js","./assets/guides/make-a-youtube-thumbnail-that-gets-clicks-ZEIdjikF.js","./assets/guides/make-an-audiobook-chapter-ZEIdjikF.js","./assets/guides/promote-your-long-youtube-video-with-shorts-ZEIdjikF.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-pLHJKhFq.js","./assets/guides/pronunciation-fixes-for-names-and-brands-ZEIdjikF.js","./assets/guides/set-up-free-ai-images-with-cloudflare-ZEIdjikF.js","./assets/guides/sound-effects-and-expression-tags-ZEIdjikF.js","./assets/guides/text-to-speech-for-studying-ZEIdjikF.js","./assets/guides/using-pauses-in-text-to-speech-ZEIdjikF.js","./assets/guides/using-pauses-in-text-to-speech/hi-pLHJKhFq.js","./assets/guides/write-scripts-that-sound-natural-ZEIdjikF.js","./assets/guides/write-scripts-that-sound-natural/hi-pLHJKhFq.js","./assets/how-it-works-CxGCx3CM.js","./assets/imagelib-ui-CSIoCCnj.js","./assets/index-HsXKYVqa.css","./assets/keys-Du_r9Y-f.js","./assets/library-Cdvi8ykx.js","./assets/licences-CxGCx3CM.js","./assets/main-CtRjV7UC.js","./assets/main-T73hK35f.css","./assets/mp3.worker-DUQ4OMHM.js","./assets/mt.worker-jnyIksqR.js","./assets/privacy-CxGCx3CM.js","./assets/projects-w6wqDcae.js","./assets/templates-ui-ZZVeU9qt.css","./assets/terms-CxGCx3CM.js","./assets/thumbdraw-CJoXt-u8.js","./assets/thumbtext-BGRlAH5E.js","./assets/tour-ui-C4FECWuT.css","./assets/translate-BxZ647jZ.js","./assets/tts.worker-JZSCfDFL.js","./assets/upload-ui-CzMrGVUM.js","./assets/use-CxGCx3CM.js","./assets/use/audiobook-maker-ZEIdjikF.js","./assets/use/auto-subtitles-ZEIdjikF.js","./assets/use/create-your-own-ai-voice-ZEIdjikF.js","./assets/use/free-transcription-ZEIdjikF.js","./assets/use/free-tts-for-students-ZEIdjikF.js","./assets/use/hindi-text-to-speech-ZEIdjikF.js","./assets/use/podcast-dialogue-voice-ZEIdjikF.js","./assets/use/reels-shorts-voice-ZEIdjikF.js","./assets/use/sound-effects-for-stories-ZEIdjikF.js","./assets/use/story-to-shorts-ZEIdjikF.js","./assets/use/story-to-video-ZEIdjikF.js","./assets/use/subtitles-generator-ZEIdjikF.js","./assets/use/video-with-voice-ZEIdjikF.js","./assets/use/youtube-thumbnail-maker-ZEIdjikF.js","./assets/use/youtube-voiceover-ZEIdjikF.js","./assets/youtube-JtGGwoC4.js","./assets/youtube-Y6M1R1si.css","./assets/ytpkg-CzrJv9FY.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
        try {
          const net = await Promise.race([fetch(req), new Promise((_, rej) => setTimeout(() => rej(new Error('slow')), 4000))]);
          if (net.ok) {
            const cache = await caches.open(SHELL);
            cache.put(shellKey(req.url), net.clone());
          }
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
