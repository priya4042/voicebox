// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = '4e7b153c00';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-BJBE4Rot.js","./assets/about-BJBE4Rot.js","./assets/abtest-DwZWbd3s.js","./assets/anton-latin-400-normal-8lrlsFWU.js","./assets/asr.worker-14bNlztQ.js","./assets/chapters-A61w8HZP.js","./assets/contact-BJBE4Rot.js","./assets/depth.worker-OxNOh6EV.js","./assets/doc-De31Vyk4.js","./assets/doc-m5y2eyNI.css","./assets/editdraw-d4oFYVHg.js","./assets/editor-CP2fqL6W.js","./assets/editor-Cs8M3YIL.css","./assets/faq-BJBE4Rot.js","./assets/guides-BJBE4Rot.js","./assets/guides/add-subtitles-to-reels-Cs4ekZFe.js","./assets/guides/add-subtitles-to-reels/hi-D8fuZsnr.js","./assets/guides/auto-subtitles-for-any-video-Cs4ekZFe.js","./assets/guides/choosing-the-right-voice-Cs4ekZFe.js","./assets/guides/commercial-use-of-ai-voices-explained-Cs4ekZFe.js","./assets/guides/connect-youtube-Cs4ekZFe.js","./assets/guides/create-your-own-ai-voice-guide-Cs4ekZFe.js","./assets/guides/free-transcription-with-whisper-Cs4ekZFe.js","./assets/guides/get-free-pexels-and-pixabay-keys-Cs4ekZFe.js","./assets/guides/how-to-make-a-youtube-voiceover-Cs4ekZFe.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-D8fuZsnr.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-Cs4ekZFe.js","./assets/guides/make-a-youtube-thumbnail-that-gets-clicks-Cs4ekZFe.js","./assets/guides/make-an-audiobook-chapter-Cs4ekZFe.js","./assets/guides/promote-your-long-youtube-video-with-shorts-Cs4ekZFe.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-D8fuZsnr.js","./assets/guides/pronunciation-fixes-for-names-and-brands-Cs4ekZFe.js","./assets/guides/set-up-free-ai-images-with-cloudflare-Cs4ekZFe.js","./assets/guides/sound-effects-and-expression-tags-Cs4ekZFe.js","./assets/guides/text-to-speech-for-studying-Cs4ekZFe.js","./assets/guides/using-pauses-in-text-to-speech-Cs4ekZFe.js","./assets/guides/using-pauses-in-text-to-speech/hi-D8fuZsnr.js","./assets/guides/write-scripts-that-sound-natural-Cs4ekZFe.js","./assets/guides/write-scripts-that-sound-natural/hi-D8fuZsnr.js","./assets/how-it-works-BJBE4Rot.js","./assets/index-BwdVVyG2.css","./assets/index-D6GGECnV.js","./assets/keys-C4kuk82F.css","./assets/keys-D3f3vwsK.js","./assets/licences-BJBE4Rot.js","./assets/main-D1BjdUS0.js","./assets/main-DjwEdqDQ.css","./assets/mp3.worker-DUQ4OMHM.js","./assets/mt.worker-jnyIksqR.js","./assets/privacy-BJBE4Rot.js","./assets/projects-QjLST24b.js","./assets/terms-BJBE4Rot.js","./assets/thumbdraw-Cg0ZfBeP.js","./assets/thumbtext-CmVifjzf.js","./assets/translate-BxZ647jZ.js","./assets/tts.worker-Cd8G7bNn.js","./assets/use-BJBE4Rot.js","./assets/use/audiobook-maker-Cs4ekZFe.js","./assets/use/auto-subtitles-Cs4ekZFe.js","./assets/use/create-your-own-ai-voice-Cs4ekZFe.js","./assets/use/free-transcription-Cs4ekZFe.js","./assets/use/free-tts-for-students-Cs4ekZFe.js","./assets/use/hindi-text-to-speech-Cs4ekZFe.js","./assets/use/podcast-dialogue-voice-Cs4ekZFe.js","./assets/use/reels-shorts-voice-Cs4ekZFe.js","./assets/use/sound-effects-for-stories-Cs4ekZFe.js","./assets/use/story-to-shorts-Cs4ekZFe.js","./assets/use/story-to-video-Cs4ekZFe.js","./assets/use/subtitles-generator-Cs4ekZFe.js","./assets/use/video-with-voice-Cs4ekZFe.js","./assets/use/youtube-thumbnail-maker-Cs4ekZFe.js","./assets/use/youtube-voiceover-Cs4ekZFe.js","./assets/youtube-Y6M1R1si.css","./assets/youtube-oNJeJ67F.js","./assets/ytpkg-CQlRv5Ko.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
