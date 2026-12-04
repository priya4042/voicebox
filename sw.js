// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = 'a2eea84974';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-SSfgavIO.js","./assets/about-SSfgavIO.js","./assets/abtest-DwZWbd3s.js","./assets/anton-latin-400-normal-8lrlsFWU.js","./assets/asr.worker-14bNlztQ.js","./assets/chapters-BIqQhkNw.js","./assets/check-8kcIJxf0.js","./assets/contact-SSfgavIO.js","./assets/depth.worker-OxNOh6EV.js","./assets/doc-m5y2eyNI.css","./assets/doc-u8-ZqRiz.js","./assets/editdraw-CmnIV2bs.js","./assets/editor-BUc0hVHi.css","./assets/editor-CMfa1-N1.js","./assets/engine-CDF2T8rh.js","./assets/faq-SSfgavIO.js","./assets/features-CWwepo6X.js","./assets/features-qTgtwYY6.css","./assets/guides-SSfgavIO.js","./assets/guides/add-subtitles-to-reels-CrMzxp5n.js","./assets/guides/add-subtitles-to-reels/hi-Bk38x2jb.js","./assets/guides/auto-subtitles-for-any-video-CrMzxp5n.js","./assets/guides/choosing-the-right-voice-CrMzxp5n.js","./assets/guides/commercial-use-of-ai-voices-explained-CrMzxp5n.js","./assets/guides/connect-youtube-CrMzxp5n.js","./assets/guides/create-your-own-ai-voice-guide-CrMzxp5n.js","./assets/guides/free-transcription-with-whisper-CrMzxp5n.js","./assets/guides/get-free-pexels-and-pixabay-keys-CrMzxp5n.js","./assets/guides/how-to-make-a-youtube-voiceover-CrMzxp5n.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-Bk38x2jb.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-CrMzxp5n.js","./assets/guides/make-a-youtube-thumbnail-that-gets-clicks-CrMzxp5n.js","./assets/guides/make-an-audiobook-chapter-CrMzxp5n.js","./assets/guides/promote-your-long-youtube-video-with-shorts-CrMzxp5n.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-Bk38x2jb.js","./assets/guides/pronunciation-fixes-for-names-and-brands-CrMzxp5n.js","./assets/guides/set-up-free-ai-images-with-cloudflare-CrMzxp5n.js","./assets/guides/sound-effects-and-expression-tags-CrMzxp5n.js","./assets/guides/text-to-speech-for-studying-CrMzxp5n.js","./assets/guides/using-pauses-in-text-to-speech-CrMzxp5n.js","./assets/guides/using-pauses-in-text-to-speech/hi-Bk38x2jb.js","./assets/guides/write-scripts-that-sound-natural-CrMzxp5n.js","./assets/guides/write-scripts-that-sound-natural/hi-Bk38x2jb.js","./assets/how-it-works-SSfgavIO.js","./assets/index-BwdVVyG2.css","./assets/index-gWNUzxD5.js","./assets/keys-BwnVj17Q.js","./assets/licences-SSfgavIO.js","./assets/main-DmCVu96D.css","./assets/main-UOJ4M1-F.js","./assets/mp3.worker-DUQ4OMHM.js","./assets/mt.worker-jnyIksqR.js","./assets/privacy-SSfgavIO.js","./assets/projects-DdEPugVM.js","./assets/terms-SSfgavIO.js","./assets/thumbdraw-DZEzeI0J.js","./assets/thumbtext-BCC23VaZ.js","./assets/translate-BxZ647jZ.js","./assets/tts.worker-JZSCfDFL.js","./assets/use-SSfgavIO.js","./assets/use/audiobook-maker-CrMzxp5n.js","./assets/use/auto-subtitles-CrMzxp5n.js","./assets/use/create-your-own-ai-voice-CrMzxp5n.js","./assets/use/free-transcription-CrMzxp5n.js","./assets/use/free-tts-for-students-CrMzxp5n.js","./assets/use/hindi-text-to-speech-CrMzxp5n.js","./assets/use/podcast-dialogue-voice-CrMzxp5n.js","./assets/use/reels-shorts-voice-CrMzxp5n.js","./assets/use/sound-effects-for-stories-CrMzxp5n.js","./assets/use/story-to-shorts-CrMzxp5n.js","./assets/use/story-to-video-CrMzxp5n.js","./assets/use/subtitles-generator-CrMzxp5n.js","./assets/use/video-with-voice-CrMzxp5n.js","./assets/use/youtube-thumbnail-maker-CrMzxp5n.js","./assets/use/youtube-voiceover-CrMzxp5n.js","./assets/youtube-DC4Eg4KN.js","./assets/youtube-Y6M1R1si.css","./assets/ytpkg-ChB7blxs.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
