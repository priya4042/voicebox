# VoiceBox AI Image Proxy (Optional)

A tiny Cloudflare Worker that lets VoiceBox Studio make realistic AI images with the Flux Schnell model
(`@cf/black-forest-labs/flux-1-schnell`, Apache 2.0) on **your own** free Cloudflare account. Browsers cannot call the
Cloudflare API directly (CORS, and it would expose your token), so the site calls this Worker instead.

The Worker:

- answers only requests from the origins in `ALLOWED_ORIGINS`;
- needs a shared token (`SHARED_TOKEN` secret) sent as `Authorization: Bearer <token>`;
- stops after `DAILY_CAP` images per day (counted in a KV namespace);
- uses the Workers AI binding, so no API token is stored anywhere;
- sends only `prompt` and `steps` to the model. Flux Schnell on Workers AI does not accept `width` or `height`
  (it fails with "AiError 5006: Additional or unevaluated properties"), so every image is **1024x1024 square**.
  VoiceBox crops it to 16:9 or 9:16 with a slow pan and zoom;
- answers `502` with a JSON error when the model call fails, `429` once the daily cap is reached and `401` for a wrong token.

## Deploy

1. Install Node.js 18 or newer and create a free Cloudflare account.
2. In this folder run `npx wrangler login` (it opens a browser window to approve access).
3. Create the counter: `npx wrangler kv namespace create CAP`, then paste the printed `id` into `wrangler.toml`.
4. Put your account id into `wrangler.toml` (`account_id = "..."`, shown on the dashboard's Workers & Pages overview).
5. Invent a long random password and store it: `npx wrangler secret put SHARED_TOKEN`.
6. If you use a custom domain for VoiceBox, add it to `ALLOWED_ORIGINS`.
7. `npx wrangler deploy` and copy the `https://voicebox-flux.<you>.workers.dev` address it prints.
8. In VoiceBox Studio open Settings, AI Images, and paste the Worker URL and your `SHARED_TOKEN`.

## Cost

Workers AI includes a free daily allowance. Each Flux Schnell image uses part of it; once it is used up, requests fail
until the next day on the free plan, and on a paid plan extra use is billed by Cloudflare. Check usage in the
dashboard under AI. `DAILY_CAP` is a second safety net.
