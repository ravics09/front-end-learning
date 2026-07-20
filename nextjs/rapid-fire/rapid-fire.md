# Next.js Rapid Fire

Quick-hit facts for last-minute revision. One line each — if you can't answer in a sentence, revisit the [interview-preparation](../interview-preparation) files. Grouped by topic, App Router + Next.js 14/15 + React 19.

---

## Index
- [Fundamentals & Routing](#fundamentals--routing)
- [File Conventions](#file-conventions)
- [Server vs Client Components](#server-vs-client-components)
- [Rendering Strategies](#rendering-strategies)
- [Data Fetching](#data-fetching)
- [Caching (the 4 layers)](#caching-the-4-layers)
- [Revalidation](#revalidation)
- [Server Actions & Forms](#server-actions--forms)
- [Streaming & Suspense](#streaming--suspense)
- [Advanced Routing](#advanced-routing)
- [Security](#security)
- [Performance & Core Web Vitals](#performance--core-web-vitals)
- [Middleware](#middleware)
- [Deployment](#deployment)
- [Next.js 15 Gotchas](#nextjs-15-gotchas)
- ["Difference Between" Hits](#difference-between-hits)

---

## Fundamentals & Routing
- **Next.js** = full-stack React framework: SSR/SSG/ISR, RSC, routing, backend, optimizations.
- **App Router** (`app/`) = modern default, RSC-based; **Pages Router** (`pages/`) = legacy.
- **File-based routing**: a folder + `page.tsx` = a route.
- **Dynamic**: `[id]`; **catch-all**: `[...slug]`; **optional catch-all**: `[[...slug]]`.
- **Route groups**: `(group)` organizes files without adding a URL segment.
- **`<Link>`** = declarative client nav + prefetch; **`useRouter`** (`next/navigation`) = programmatic.
- App Router imports from `next/navigation`, NOT `next/router`.

## File Conventions
- `page.tsx` = route UI; `layout.tsx` = persistent wrapper; `template.tsx` = fresh instance per nav.
- `loading.tsx` = auto Suspense fallback; `error.tsx` = segment error boundary (Client Component).
- `not-found.tsx` = `notFound()` UI; `route.ts` = API endpoint; `global-error.tsx` = root boundary.
- `default.tsx` = fallback for unmatched parallel-route slots.
- Root `layout.tsx` must render `<html>` and `<body>`.

## Server vs Client Components
- **RSC = default**; runs only on server; no JS shipped; can `await` data & use secrets.
- **Client Component** = `"use client"`; hydrates in browser; needed for state/effects/events/browser APIs.
- `"use client"` is a **boundary** — all imported children become client too.
- Push `"use client"` **as far down the tree as possible**.
- RSC can pass Server Components as `children` into a Client Component.
- Pass **serializable primitives** to client components, not whole DB records.

## Rendering Strategies
- **SSG** = build-time HTML; **SSR** = per-request; **ISR** = static + background regeneration; **CSR** = client.
- Rendering mode is **inferred** from data access, not chosen by name.
- `generateStaticParams` = pre-render dynamic params at build time (replaces `getStaticPaths`).
- `export const dynamic = "force-dynamic" | "force-static"` to override.

## Data Fetching
- Fetch in `async` Server Components; `await` directly (no `useEffect`).
- Can use ORM/DB client directly in RSC.
- **Request Memoization** dedupes identical `fetch`es within one render.
- Wrap non-`fetch` functions in React `cache()` to dedupe.
- Client-side data → **TanStack Query / SWR** in a Client Component.

## Caching (the 4 layers)
- **Request Memoization** — dedupe fetches within one render (per-request, ephemeral).
- **Data Cache** — persist fetch results across requests/deploys (revalidation targets this).
- **Full Route Cache** — cache rendered HTML + RSC payload of static routes.
- **Router Cache** — client-side RSC payload cache for instant navigation.
- Mnemonic: dedupe-in-render / dedupe-across-requests / cache-static-HTML / cache-client-nav.

## Revalidation
- **Time-based**: `next: { revalidate: n }` or `export const revalidate = n`.
- **On-demand path**: `revalidatePath("/blog")` — purge a path.
- **On-demand tag**: `revalidateTag("products")` — surgical purge by logical tag.
- Tag fetches: `fetch(url, { next: { tags: ["products"] } })`.
- `router.refresh()` = refetch current route's server data.
- High-traffic pattern: time-based backstop + on-demand tag purge on mutations.

## Server Actions & Forms
- `"use server"` = async function running on the server; call from `<form action={...}>`.
- Eliminate boilerplate API routes for your own mutations.
- Treat like a public endpoint: **validate + authorize inside**.
- `useActionState(action, initial)` → `[state, formAction, isPending]` (React 19; was `useFormState`).
- `useFormStatus()` (from `react-dom`) → `{ pending }` for reusable submit buttons.
- `useOptimistic` → show expected result instantly, reconcile on server response.
- Action signature with `useActionState`: `(prevState, formData)`; **return** errors, don't throw.

## Streaming & Suspense
- Send HTML shell instantly; stream slow parts over the same connection.
- Independent `<Suspense>` boundaries resolve in **parallel** → fixes waterfalls.
- `loading.tsx` = auto top-level Suspense boundary for a segment.
- Parallelize independent fetches (`Promise.all` or separate Suspense boundaries).

## Advanced Routing
- **Parallel Routes** = `@folder` slots; render multiple independent trees in one layout.
- Slots arrive as layout props; unmatched → `default.tsx`.
- **Intercepting Routes** = `(.)`, `(..)`, `(...)`; load a route within the current layout (overlay).
- Modal pattern: intercepted route + parallel `@modal` slot → modal on nav, full page on refresh/share.

## Security
- Only `NEXT_PUBLIC_` vars reach the browser; keep secrets server-only.
- **`server-only`** package = build error if a module is imported client-side (`client-only` = reverse).
- **`experimental_taintObjectReference`** = block passing a sensitive object to the client.
- **`experimental_taintUniqueValue`** = block passing a sensitive value (token/secret) to the client.
- Shape **DTOs** — return only fields the client needs, not raw records.
- Authorize at the **data access layer**, on the server, every time.

## Performance & Core Web Vitals
- **`next/image`**: modern formats, lazy load, `width`/`height` or `fill` to prevent **CLS**.
- `sizes` attribute → serve exact breakpoint size (LCP + bandwidth); `priority` → preload LCP hero.
- **`next/font`**: self-host at build time, `size-adjust` fallback → strips font layout shift.
- **`next/script`** strategies: `beforeInteractive` / `afterInteractive` (default) / `lazyOnload`.
- **`@next/bundle-analyzer`** to profile First Load JS; set a budget in CI.
- **`next/dynamic`** (`ssr: false`) to lazy-load heavy client libs (charts, editors, maps).
- Biggest lever: move logic/deps to Server Components so they never reach the client.

## Middleware
- Runs on the **Edge**, on **every matched request**, before completion.
- Good for: auth gate, redirects, i18n, rewrites, headers/cookies.
- **Never** do heavy DB queries / slow I/O in middleware.
- Scope tightly with a `matcher` (exclude static assets, images).
- Prefer stateless token checks; do authoritative DB checks downstream.

## Deployment
- **Vercel/Edge** = zero-config ISR/image/edge/multi-region caching; risk of lock-in + serverless limits.
- **Docker on ECS/K8s** = full control/portability; must self-configure image optimization, shared ISR cache, edge routing.
- `output: "standalone"` for lean Docker images.
- Custom **cache handler** (Redis/S3) for shared ISR cache across pods/regions.

## Next.js 15 Gotchas
- **`fetch` is NOT cached by default** anymore (was `force-cache` in 14) → opt in explicitly.
- **`GET` Route Handlers not cached by default.**
- **`params`, `searchParams`, `cookies()`, `headers()` are now async** → must `await`.
- Client **Router Cache `staleTime` = 0** for page segments by default (tune via `staleTimes`).
- `useFormState` → **`useActionState`** (import from `"react"`).

## "Difference Between" Hits
- **App Router vs Pages Router** → RSC/default-server vs client-default + `getXxxProps`.
- **Server vs Client Component** → server-only/no-JS vs hydrates/interactive.
- **Layout vs Template** → persists across nav vs fresh instance per nav.
- **`loading.tsx` vs `<Suspense>`** → auto segment fallback vs granular streaming.
- **`revalidatePath` vs `revalidateTag`** → purge a path vs purge by logical tag.
- **Data Cache vs Router Cache** → server persistent vs client in-memory.
- **Request Memoization vs Data Cache** → within one render vs across requests.
- **Route Handler vs Server Action** → public API endpoint vs internal UI mutation.
- **SSG vs ISR** → fixed at build vs background regeneration.
- **`next/router` vs `next/navigation`** → Pages Router vs App Router.
- **`useFormStatus` vs `useActionState`** → parent form pending flag vs action state + pending + errors.
