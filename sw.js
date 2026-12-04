// VoiceBox Studio service worker: offline app shell + cross-origin isolation headers
const VERSION = '1a30954247';
const ISOLATE = true;
const PRECACHE = ["./","./assets/404-CMg2niM-.js","./assets/about-CMg2niM-.js","./assets/abtest-DwZWbd3s.js","./assets/anton-latin-400-normal-8lrlsFWU.js","./assets/asr.worker-14bNlztQ.js","./assets/chapters-CTHYrNEt.js","./assets/check-Dg4SjUmT.js","./assets/contact-CMg2niM-.js","./assets/depth.worker-OxNOh6EV.js","./assets/doc-C-BUCzHp.js","./assets/doc-m5y2eyNI.css","./assets/editdraw-Cti8Y3Ua.js","./assets/editor-BUc0hVHi.css","./assets/editor-CMfa1-N1.js","./assets/engine-DrCal_-q.js","./assets/faq-CMg2niM-.js","./assets/features-BVdyJDrJ.css","./assets/features-XWG6bVG4.js","./assets/guides-CMg2niM-.js","./assets/guides/add-subtitles-to-reels-BY7hdjYn.js","./assets/guides/add-subtitles-to-reels/hi-Bc7RvTTi.js","./assets/guides/auto-subtitles-for-any-video-BY7hdjYn.js","./assets/guides/choosing-the-right-voice-BY7hdjYn.js","./assets/guides/commercial-use-of-ai-voices-explained-BY7hdjYn.js","./assets/guides/connect-youtube-BY7hdjYn.js","./assets/guides/create-your-own-ai-voice-guide-BY7hdjYn.js","./assets/guides/free-transcription-with-whisper-BY7hdjYn.js","./assets/guides/get-free-pexels-and-pixabay-keys-BY7hdjYn.js","./assets/guides/how-to-make-a-youtube-voiceover-BY7hdjYn.js","./assets/guides/how-to-make-a-youtube-voiceover/hi-Bc7RvTTi.js","./assets/guides/make-a-dialogue-or-podcast-with-multiple-voices-BY7hdjYn.js","./assets/guides/make-a-youtube-thumbnail-that-gets-clicks-BY7hdjYn.js","./assets/guides/make-an-audiobook-chapter-BY7hdjYn.js","./assets/guides/promote-your-long-youtube-video-with-shorts-BY7hdjYn.js","./assets/guides/promote-your-long-youtube-video-with-shorts/hi-Bc7RvTTi.js","./assets/guides/pronunciation-fixes-for-names-and-brands-BY7hdjYn.js","./assets/guides/set-up-free-ai-images-with-cloudflare-BY7hdjYn.js","./assets/guides/sound-effects-and-expression-tags-BY7hdjYn.js","./assets/guides/text-to-speech-for-studying-BY7hdjYn.js","./assets/guides/using-pauses-in-text-to-speech-BY7hdjYn.js","./assets/guides/using-pauses-in-text-to-speech/hi-Bc7RvTTi.js","./assets/guides/write-scripts-that-sound-natural-BY7hdjYn.js","./assets/guides/write-scripts-that-sound-natural/hi-Bc7RvTTi.js","./assets/how-it-works-CMg2niM-.js","./assets/index-5yNwbqy2.js","./assets/index-BwdVVyG2.css","./assets/keys-BwnVj17Q.js","./assets/licences-CMg2niM-.js","./assets/main-DC_DW229.js","./assets/main-DmCVu96D.css","./assets/mp3.worker-DUQ4OMHM.js","./assets/mt.worker-jnyIksqR.js","./assets/privacy-CMg2niM-.js","./assets/projects-B1VX8cy3.js","./assets/terms-CMg2niM-.js","./assets/thumbdraw-C9k4GF4S.js","./assets/thumbtext-qYuUf4iN.js","./assets/translate-BxZ647jZ.js","./assets/tts.worker-JZSCfDFL.js","./assets/use-CMg2niM-.js","./assets/use/audiobook-maker-BY7hdjYn.js","./assets/use/auto-subtitles-BY7hdjYn.js","./assets/use/create-your-own-ai-voice-BY7hdjYn.js","./assets/use/free-transcription-BY7hdjYn.js","./assets/use/free-tts-for-students-BY7hdjYn.js","./assets/use/hindi-text-to-speech-BY7hdjYn.js","./assets/use/podcast-dialogue-voice-BY7hdjYn.js","./assets/use/reels-shorts-voice-BY7hdjYn.js","./assets/use/sound-effects-for-stories-BY7hdjYn.js","./assets/use/story-to-shorts-BY7hdjYn.js","./assets/use/story-to-video-BY7hdjYn.js","./assets/use/subtitles-generator-BY7hdjYn.js","./assets/use/video-with-voice-BY7hdjYn.js","./assets/use/youtube-thumbnail-maker-BY7hdjYn.js","./assets/use/youtube-voiceover-BY7hdjYn.js","./assets/youtube-Y6M1R1si.css","./assets/youtube-fzX6ERC9.js","./assets/ytpkg-BQot7OFR.js","./favicon.svg","./icons/apple-touch-icon.png","./icons/icon-128.png","./icons/icon-144.png","./icons/icon-152.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-384.png","./icons/icon-48.png","./icons/icon-512.png","./icons/icon-72.png","./icons/icon-96.png","./icons/maskable-192.png","./icons/maskable-512.png","./icons/og.png","./manifest.webmanifest","./ort/ort-wasm-simd-threaded.jsep.mjs","./ort/ort-wasm-simd-threaded.jsep.wasm","./theme-init.js"];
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
