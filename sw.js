// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = 'b9e1a7cde0';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-Bjt7_46z.js","./assets/about-Bjt7_46z.js","./assets/abtest-DwZWbd3s.js","./assets/anton-latin-400-normal-8lrlsFWU.js","./assets/asr.worker-14bNlztQ.js","./assets/chapters-BQYl8otX.js","./assets/check-BmJWsDkV.js","./assets/contact-Bjt7_46z.js","./assets/depth.worker-OxNOh6EV.js","./assets/doc-BGw9l1hr.js","./assets/doc-m5y2eyNI.css","./assets/editdraw-67UMi6pE.js","./assets/editor-Cf4xtLE8.js","./assets/editor-DNJHpuWv.css","./assets/engine-C-xyNaD_.js","./assets/faq-Bjt7_46z.js","./assets/features-7rAQJk29.js","./assets/features-V40LHMpP.css","./assets/guides-Bjt7_46z.js","./assets/guides/add-subtitles-to-reels-Bg7dYr8s.js","./assets/guides/add-subtitles-to-reels/hi-DPswLFn9.js","./assets/guides/auto-subtitles-for-any-video-Bg7dYr8s.js","./assets/guides/choosing-the-right-voice-Bg7dYr8s.js","./assets/guides/commercial-use-of-ai-voices-explained-Bg7dYr8s.js","./assets/guides/connect-youtube-Bg7dYr8s.js","./assets/guides/create-your-own-ai-voice-guide-Bg7dYr8s.js","./assets/guides/free-transcription-with-whisper-Bg7dYr8s.js","./assets/guides/get-free-pexels-and-pixabay-keys-Bg7dYr8s.js","./assets/guides/how-to-make-a-youtube-voiceover-Bg7dYr8s.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-DPswLFn9.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-Bg7dYr8s.js","./assets/guides/make-a-youtube-thumbnail-that-gets-clicks-Bg7dYr8s.js","./assets/guides/make-an-audiobook-chapter-Bg7dYr8s.js","./assets/guides/promote-your-long-youtube-video-with-shorts-Bg7dYr8s.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-DPswLFn9.js","./assets/guides/pronunciation-fixes-for-names-and-brands-Bg7dYr8s.js","./assets/guides/set-up-free-ai-images-with-cloudflare-Bg7dYr8s.js","./assets/guides/sound-effects-and-expression-tags-Bg7dYr8s.js","./assets/guides/text-to-speech-for-studying-Bg7dYr8s.js","./assets/guides/using-pauses-in-text-to-speech-Bg7dYr8s.js","./assets/guides/using-pauses-in-text-to-speech/hi-DPswLFn9.js","./assets/guides/write-scripts-that-sound-natural-Bg7dYr8s.js","./assets/guides/write-scripts-that-sound-natural/hi-DPswLFn9.js","./assets/how-it-works-Bjt7_46z.js","./assets/index-HsXKYVqa.css","./assets/keys-PTIHGCqg.js","./assets/licences-Bjt7_46z.js","./assets/main-C8TqXwbN.js","./assets/main-T73hK35f.css","./assets/mp3.worker-DUQ4OMHM.js","./assets/mt.worker-jnyIksqR.js","./assets/privacy-Bjt7_46z.js","./assets/projects-Dl1SpyN2.js","./assets/templates-ui-ZZVeU9qt.css","./assets/terms-Bjt7_46z.js","./assets/thumbdraw-DWq858jJ.js","./assets/thumbtext-CyoCNayR.js","./assets/tour-ui-C4FECWuT.css","./assets/translate-BxZ647jZ.js","./assets/tts.worker-JZSCfDFL.js","./assets/use-Bjt7_46z.js","./assets/use/audiobook-maker-Bg7dYr8s.js","./assets/use/auto-subtitles-Bg7dYr8s.js","./assets/use/create-your-own-ai-voice-Bg7dYr8s.js","./assets/use/free-transcription-Bg7dYr8s.js","./assets/use/free-tts-for-students-Bg7dYr8s.js","./assets/use/hindi-text-to-speech-Bg7dYr8s.js","./assets/use/podcast-dialogue-voice-Bg7dYr8s.js","./assets/use/reels-shorts-voice-Bg7dYr8s.js","./assets/use/sound-effects-for-stories-Bg7dYr8s.js","./assets/use/story-to-shorts-Bg7dYr8s.js","./assets/use/story-to-video-Bg7dYr8s.js","./assets/use/subtitles-generator-Bg7dYr8s.js","./assets/use/video-with-voice-Bg7dYr8s.js","./assets/use/youtube-thumbnail-maker-Bg7dYr8s.js","./assets/use/youtube-voiceover-Bg7dYr8s.js","./assets/youtube-FGcEoeXd.js","./assets/youtube-Y6M1R1si.css","./assets/ytpkg-cAWzoqkw.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
