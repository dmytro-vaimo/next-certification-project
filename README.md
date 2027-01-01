# Vercel Daily

A fictional news site built for the **Next.js 16 certification**. It has a homepage, article pages with a cookie-based paywall, and a server-side search with URL-persisted state. The focus is on Next.js 16 features: **Cache Components / Partial Prerendering**, `use cache`, streaming with `<Suspense>`, Server Actions, the Metadata API and Partial Prefetching.

- **Stack:** Next.js 16.5 (App Router, Turbopack), React 19.3, TypeScript, Tailwind CSS 4
- **Data:** Vercel Daily News API (articles, categories, trending, breaking news)

## Getting started

```bash
cp .env.example .env     # then fill in the values below
npm install
npm run dev              # http://localhost:3000
```

Production build (recommended for evaluating caching and prerendering):

```bash
npm run build && npm run start
```

### Environment variables

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_API_URL` | yes | Base URL of the news API |
| `API_PROTECTION_BYPASS_TOKEN` | yes | Sent as the `x-vercel-protection-bypass` header on every API request. **Server-only** (no `NEXT_PUBLIC_` prefix) and never committed. |
| `VERCEL_PROJECT_PRODUCTION_URL` | automatic | Set by Vercel; used for `metadataBase` (falls back to `http://localhost:3000`). |

All API calls go through one server-only helper, [`libs/api-helpers/api-fetch.ts`](libs/api-helpers/api-fetch.ts) (`import "server-only"`), so the token can't end up in client bundles.

## Requirements → implementation

| Requirement | Where / how |
| --- | --- |
| Header (logo, Home, Search), footer (© + year), shared layout | [`app/layout.tsx`](app/layout.tsx), [`header`](libs/components/header/header.tsx), [`footer`](libs/components/footer/footer.tsx). The year is computed in a `use cache` function so it can be prerendered. |
| Responsive | Tailwind; grids are 1 column (mobile) → 2 (tablet) → 3 (desktop); no horizontal overflow from 360 px up. |
| Root and page metadata, Open Graph | Root: `metadataBase`, title template `%s \| Vercel Daily`, default OG ([`layout.tsx`](app/layout.tsx), [`libs/utils/metadata.ts`](libs/utils/metadata.ts)). Each page exports its own `metadata`/`generateMetadata`; articles use `og:type=article` with the article image, publish date, author and section. Twitter/X tags are derived from OG automatically. |
| Cache Components | `cacheComponents: true` (plus `partialPrefetching: true`) in [`next.config.ts`](next.config.ts). |
| **Homepage**: hero, breaking news, ≥ 6 featured articles | [`app/page.tsx`](app/page.tsx). The hero image is `next/image` (eager, `fetchPriority="high"`). Breaking news is fetched at request time in its own `<Suspense>`. |
| **Article**: header (title, author, date, category), featured image, content, 3 trending, subscribe CTA | [`app/articles/[article]/page.tsx`](app/articles/[article]/page.tsx), [`article-item`](libs/components/article-item/article-item.tsx). Trending is fetched at request time in `<Suspense>`. |
| **Subscription**: subscribe, unsubscribe, header status, session persistence | Server Actions set or delete an `httpOnly` **session cookie** ([`libs/actions/subscription.ts`](libs/actions/subscription.ts)). A shared `useTransition` context ([`subscription-provider`](libs/components/subscription-provider/subscription-provider.tsx)) gives the header toggle and the article CTA one pending state. |
| **Paywall** | Enforced on the server: [`article-item.wrapper.tsx`](libs/components/article-item/article-item.wrapper.tsx) reads the cookie and renders either the full content or the [`Paywall`](libs/components/paywall/paywall.tsx) (headline, image, excerpt teaser and CTA). Non-subscribers never receive the full article text in the HTML or the RSC payload. |
| **Search**: input, category, debounce, Enter/button, clearing, default state, ≤ 5 results, empty and loading states, URL persistence | [`app/search/page.tsx`](app/search/page.tsx) (server-side filtering from `searchParams`) and [`search-form.tsx`](libs/components/search-form/search-form.tsx) (client; only updates the URL). |

## Rendering and caching

Every route is **partially prerendered (◐)**: a static shell is served immediately, and request-specific parts stream in behind `<Suspense>`.

| Data | Fetcher | Caching | Where it renders |
| --- | --- | --- | --- |
| Featured articles | `fetchArticles({ featured })` | `use cache`, `cacheLife("hours")` | Static shell |
| Article | `fetchArticleItem(slug)` | `use cache`, `cacheLife("hours")` | Static shell (6 slugs via `generateStaticParams`, the rest via ISR after the first visit) |
| Categories | `fetchCategories()` | `use cache`, `cacheLife("hours")` | Static shell |
| Search results | `fetchArticles({ search, category })` | `use cache`, `cacheLife("minutes")` | Request time (depends on `searchParams`) |
| Breaking news, trending | `fetchBreakingNews`, `fetchTrendingArticles` | Not cached (intentionally dynamic) | Request time, streamed |
| Subscription state | `cookies()` | n/a | Request time, streamed |

Key decisions:

- **Keep the request-specific part small.** On the article page only the body (full content or paywall) reads the cookie. The header and featured image stay in the static shell and are rendered once.
- **Unknown article slugs** are served the App Shell (the `loading.tsx` skeleton), then upgraded in the background and cached for the next visitor (ISR with Cache Components).
- **Search metadata** reads `searchParams`, so it's computed per request and streamed; HTML-limited bots get it in `<head>`. Search pages are `noindex, follow`.

## Search behaviour

- Typing restarts a **400 ms debounce**. Automatic search starts at **3 characters**.
- **Enter or the Search button** cancels the pending debounce and searches immediately, including 1–2 character queries (e.g. "AI").
- **Clearing the input** removes `q` from the URL straight away, so stale results disappear and the default "Latest articles" list shows.
- The **category** applies immediately.
- The URL (`?q=…&category=…`) is the single source of truth. It's updated with `router.replace` inside a transition, the server renders the results, and a refresh or shared link shows the same results.
- **Loading feedback:** the button shows "Searching…", and the results `<Suspense>` is keyed by query and category, so each new search shows a skeleton.
- The form falls back to a native `GET /search` submission before JavaScript has loaded.

## Error handling

- [`app/not-found.tsx`](app/not-found.tsx): styled 404 for unknown URLs (HTTP **404**) and for missing articles.
  - A missing article calls `notFound()` in both the page and `generateMetadata`.
  - Because the article route streams (App Shell first), a missing article returns **200 with `<meta name="robots" content="noindex">`**. This is documented Cache Components behaviour; a real 404 would need a slug check in Proxy.
- [`app/error.tsx`](app/error.tsx): minimal error boundary using the Next.js 16 `retry()` API. In production it shows the error `digest` so it can be matched with server logs.

## Verifying

```bash
npm run lint
npm run build            # route table should show ◐ (Partial Prerender) for all routes
npm run start

# Observe ISR / "use cache" hits and misses in the server log
NEXT_PRIVATE_DEBUG_CACHE=1 npm run start

# See the metadata as a link-preview bot sees it
curl -s -A "facebookexternalhit/1.1" http://localhost:3000/articles/building-secure-ai-agents | grep -o '<meta property="og:[^>]*>'
```

## Project structure

```
app/                       routes: layout, homepage, articles/[article], search, not-found, error
libs/actions/              Server Actions (subscribe / unsubscribe)
libs/api-helpers/          server-only API client and cached fetchers
libs/components/           UI components (one folder per component; *.wrapper = server data wrapper, *.skeleton = loading UI)
libs/utils/                formatting, metadata defaults, subscription cookie helper, button styles
```
