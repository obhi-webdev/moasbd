# Blog read counter (one-time setup)

1. Vercel dashboard → your project → Storage → Create / Connect → **Upstash for Redis** (free plan) → connect to this project (Production + Preview).
2. Vercel adds `KV_REST_API_URL` and `KV_REST_API_TOKEN` automatically.
3. Redeploy (`npx vercel --prod --force`).

Counts appear under every blog post and the blog page shows the most-read posts first.
Until Redis is connected the site works normally and simply hides the counters.
To see raw numbers: Upstash console → Data Browser → key `blog:views`.
