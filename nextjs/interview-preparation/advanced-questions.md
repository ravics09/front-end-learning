# Next.js Interview Preparation — Advanced Questions

Senior-to-lead depth for product-based companies. These questions probe architecture decisions, the caching/security model, rendering orchestration, Core Web Vitals, and production infrastructure trade-offs. The bar here is: can you *design* systems and *defend* the trade-offs, not just recite APIs.

Targets **Next.js 14/15 + React 19**.

---

## Index

### Architecture & Hydration
1. [Design a strict RSC vs Client Component architecture.](#1-design-a-strict-rsc-vs-client-component-architecture)
2. [What causes hydration mismatches and how do you fix them?](#2-what-causes-hydration-mismatches-and-how-do-you-fix-them)
3. [Layouts vs Templates at the architecture level — state persistence implications.](#3-layouts-vs-templates-at-the-architecture-level--state-persistence-implications)

### Caching & Security
4. [Contrast HTTP caching with the Next.js caching paradigms.](#4-contrast-http-caching-with-the-nextjs-caching-paradigms)
5. [Design a revalidation strategy for a high-traffic app.](#5-design-a-revalidation-strategy-for-a-high-traffic-app)
6. [How do you isolate backend logic and prevent data leakage (`server-only`, taint APIs)?](#6-how-do-you-isolate-backend-logic-and-prevent-data-leakage-server-only-taint-apis)

### Data Flow & Rendering Orchestration
7. [Server Actions in depth: security, optimistic UI, and validation.](#7-server-actions-in-depth-security-optimistic-ui-and-validation)
8. [How do streaming and Suspense unblock backend waterfalls?](#8-how-do-streaming-and-suspense-unblock-backend-waterfalls)
9. [Design UIs with Parallel Routes and Intercepted Routes.](#9-design-uis-with-parallel-routes-and-intercepted-routes)
10. [What is Partial Prerendering (PPR)?](#10-what-is-partial-prerendering-ppr)

### Performance & Core Web Vitals
11. [How do you optimize images, fonts, and third-party scripts for CWV?](#11-how-do-you-optimize-images-fonts-and-third-party-scripts-for-cwv)
12. [Bundle budgeting and dynamic imports.](#12-bundle-budgeting-and-dynamic-imports)

### Infrastructure, Deployment & Scale
13. [Compare deployment targets: Vercel/Edge vs containerized (Docker/K8s).](#13-compare-deployment-targets-verceledge-vs-containerized-dockerk8s)
14. [Middleware bottlenecks and how to avoid them.](#14-middleware-bottlenecks-and-how-to-avoid-them)
15. [How would you architect authentication and authorization securely?](#15-how-would-you-architect-authentication-and-authorization-securely)
16. [How do you approach a large-scale Pages → App Router migration?](#16-how-do-you-approach-a-large-scale-pages--app-router-migration)

---

## Architecture & Hydration

### 1. Design a strict RSC vs Client Component architecture.

The principle: **Server Components own data and structure; Client Components own interactivity — and the client boundary lives as far down the tree as possible.**

React Server Components execute **strictly on the server** and **never leak into the client bundle** — their code, imports (e.g. a heavy markdown parser, DB client), and secrets stay server-side. So the strict architecture I design is:

1. **RSCs fetch data** (DB/ORM directly, or `fetch`) and render the static structure.
2. They pass **minimal, serializable primitive props** down to **thin, highly interactive Client Components** (`"use client"`) — an id, a string, a number, a pre-formatted value — not entire DB records or functions.
3. Interactive leaves (buttons, inputs, menus) are small `"use client"` islands; everything around them stays server-rendered with zero client JS.

```tsx
// Server Component — fetches, formats, passes primitives
export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = await db.product.findUnique({ where: { id } }); // stays on server
  return (
    <section>
      <h1>{product.name}</h1>
      {/* pass only what the client needs, not the whole record */}
      <AddToCartButton productId={product.id} price={product.price} />
    </section>
  );
}
```

```tsx
"use client";
export function AddToCartButton({ productId, price }: { productId: string; price: number }) {
  const [adding, setAdding] = useState(false);
  // interactivity only
}
```

Why it matters: this keeps the **client bundle tiny**, keeps **secrets and business logic on the server**, and still delivers a fully interactive UI. The anti-pattern to call out is a giant top-level `"use client"` that drags the whole tree (and its dependencies) into the browser bundle.

Composition trick: a Client Component can accept **Server Components as `children`/props**, so a client wrapper (say, a tab panel) can render server-rendered content inside it without that content becoming client code.

---

### 2. What causes hydration mismatches and how do you fix them?

A hydration mismatch happens when the **first client render doesn't match the server-generated HTML structure**. React hydrates by walking the server HTML and attaching listeners; if what it renders on the client differs, it throws a mismatch warning and may discard and re-render the subtree (hurting performance and sometimes correctness).

Common causes:
- Using **browser-only values during render**: `window`, `localStorage`, `navigator`, `document`.
- **Non-deterministic output**: `Date.now()`, `new Date().toLocaleString()`, `Math.random()`, `crypto.randomUUID()` rendered directly.
- **Locale/timezone differences** between server and client formatting.
- Invalid HTML nesting (e.g. a `<div>` inside a `<p>`) that the browser auto-corrects.
- Extensions or `localStorage`-driven theming that changes markup before hydration.

Senior-level remediations:
1. **Move browser-specific work into `useEffect`** so it runs only on the client after hydration:
   ```tsx
   const [now, setNow] = useState<string | null>(null);
   useEffect(() => setNow(new Date().toLocaleTimeString()), []);
   return <span>{now ?? "—"}</span>; // consistent server/first-client render
   ```
2. **`suppressHydrationWarning`** for a small, known-divergent node (e.g. a timestamp) — used surgically, not app-wide.
3. **Client-only rendering** for inherently browser-dependent widgets via `next/dynamic` with `{ ssr: false }`:
   ```tsx
   const Chart = dynamic(() => import("./Chart"), { ssr: false });
   ```
4. Read cookies/theme **on the server** (via `cookies()`) so the first render already matches, instead of reading `localStorage` on the client.

The framing: don't silence the warning blindly — identify *which* value diverges and either make the first render deterministic or defer it to the client.

---

### 3. Layouts vs Templates at the architecture level — state persistence implications.

The distinction drives real UX and lifecycle decisions:

- **Layouts persist.** A `layout.tsx` **does not re-render or remount across route changes** within its subtree. State (a collapsed sidebar, a scroll position, an open panel), DOM, and effects are **preserved** as the user navigates between sibling pages. This is what makes App Router navigation feel like a SPA.
- **Templates reset.** A `template.tsx` **creates a completely fresh instance on each navigation** — it remounts, resets its state, and **re-triggers lifecycle hooks** (effects run again) every time you move between the routes it wraps.

Architectural consequences:
- Put **persistent chrome** (nav, sidebar, providers you don't want to remount) in **layouts** — you don't want a context provider or a WebSocket re-initializing on every navigation.
- Use a **template** when you specifically need per-navigation behavior: **enter/exit animations**, logging a **page-view analytics event on every visit**, or resetting a form/scroll on each route change.
- If both are present, the layout wraps the template, so you can have a persistent shell with a resetting inner region.

A subtle gotcha worth mentioning: because layouts persist, effects in a layout **don't re-run** on navigation — if you (wrongly) rely on a layout effect to react to route changes, use a template or a `usePathname()`-driven effect in a client component instead.

---

## Caching & Security

### 4. Contrast HTTP caching with the Next.js caching paradigms.

**Standard HTTP caching** is transport-level: `Cache-Control` headers tell browsers and CDNs how long to store a *response*. It's coarse (whole responses), keyed by URL, and has no concept of your data's logical identity.

Next.js layers **application-aware caches** on top (see the medium file for the full four-layer breakdown):
1. **Request Memoization** — dedupes identical `fetch`es **within one render pass** (per-request, ephemeral). HTTP caching has no equivalent to this in-render dedupe.
2. **Data Cache** — persists **data-fetch results across requests and deployments**, independent of HTTP semantics. Revalidation (`revalidateTag`/time) targets *this*, letting you invalidate **by logical tag** rather than by URL.
3. **Full Route Cache** — caches the **rendered RSC payload + HTML** of static routes at build/revalidation time.
4. **Router Cache** — client-side, in-memory RSC payload cache for **instant navigation** within a session.

The key contrast: HTTP caching says "this URL's bytes are fresh for N seconds." Next.js caching says "this *piece of data* (tag `products`) is fresh until a mutation purges it, this *route* is static until revalidated, and don't re-fetch during this render or this client session." That granularity — especially **tag-based invalidation tied to mutations** — is what HTTP caching alone can't express. (Remember: Next 15 makes `fetch` uncached by default, so you opt into the Data Cache explicitly.)

---

### 5. Design a revalidation strategy for a high-traffic app.

I'd combine layers so reads are cheap and writes propagate instantly:

1. **Static-first with the Data Cache.** Cache expensive reads (`fetch(..., { next: { tags, revalidate } })` or `unstable_cache`/`"use cache"` for DB queries) so most requests are served from cache and the DB isn't hit per request.
2. **Time-based revalidation as a safety net.** A modest `revalidate` (e.g. 60–300s) guarantees data can't be infinitely stale even if an invalidation is missed.
3. **On-demand tag-based revalidation on mutations.** Tag reads logically (`tags: ["product:123", "products"]`); in the Server Action / webhook that writes, call `revalidateTag("product:123")` to **instantly purge only the affected entries** — users see fresh data right after a write without a global rebuild.
4. **Granular tags** to avoid over-invalidation (purging one product shouldn't blow away the whole catalog).
5. **Webhooks from the CMS/DB** hitting a revalidation endpoint so external content changes propagate.

```ts
// read
const product = await fetch(`/api/product/${id}`, {
  next: { tags: [`product:${id}`], revalidate: 300 },
});

// write (Server Action)
"use server";
export async function updateProduct(id, data) {
  await db.product.update({ where: { id }, data });
  revalidateTag(`product:${id}`); // surgical purge
}
```

Trade-off to state: pure time-based revalidation is simple but can show stale data; pure on-demand is fresh but risks missed invalidations. High-traffic apps use **both** — on-demand for correctness, time-based as a backstop.

---

### 6. How do you isolate backend logic and prevent data leakage (`server-only`, taint APIs)?

Two complementary safeguards:

**`server-only`** — a package that makes a module **throw at build time if it's ever imported into a Client Component**. Put it at the top of files holding DB access, secrets, or business logic so a refactor can't accidentally pull server code (and its env vars) into the client bundle.

```ts
import "server-only"; // build error if imported client-side
export async function getSecretConfig() {
  return { apiKey: process.env.INTERNAL_API_KEY };
}
```
(There's also `client-only` for the reverse.)

**Tainting (React experimental APIs)** — defense-in-depth against accidentally passing sensitive values across the server→client boundary:
- **`experimental_taintObjectReference(msg, obj)`** — marks an object (e.g. a full user DB record) so that passing *that object* to a Client Component throws.
- **`experimental_taintUniqueValue(msg, lifetime, value)`** — marks a specific value (a token, a secret string) so it can't be handed to the client.

```ts
import { experimental_taintObjectReference as taint } from "react";
const user = await db.user.findUnique(...);
taint("Do not pass the full user record to the client", user);
// now passing `user` (with password hash, internal fields) to a client component throws
```

The layered story: `NEXT_PUBLIC_` discipline keeps secrets out of the client, `server-only` prevents importing server modules client-side, and **taint APIs catch the subtle case** where you pass an over-broad object/value across the boundary. At senior level, also mention DTO shaping — return **only the fields the client needs**, not raw records.

---

## Data Flow & Rendering Orchestration

### 7. Server Actions in depth: security, optimistic UI, and validation.

Server Actions (`"use server"`) remove the need for boilerplate API endpoints for your own mutations, but at senior level you must treat them like **public endpoints**:

**Security:**
- **Always authenticate and authorize inside the action** — it can be invoked directly, so never assume the UI gated it.
- **Validate every input** (e.g. with Zod); never trust `formData`.
- Be aware Next.js generates secure action IDs, but access control is *your* job.

**Optimistic UI with `useOptimistic`** — show the expected result immediately, reconcile when the server responds:
```tsx
"use client";
const [optimisticTodos, addOptimistic] = useOptimistic(
  todos,
  (state, newTodo) => [...state, { ...newTodo, pending: true }]
);
async function action(formData) {
  addOptimistic({ title: formData.get("title") }); // instant UI
  await createTodo(formData);                        // server reconciles + revalidates
}
```

**Validation / form errors with `useActionState`** — return structured errors from the action and render them; `isPending` drives the loading state (see medium file).

```ts
"use server";
export async function createTodo(prev, formData) {
  const parsed = TodoSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { errors: parsed.error.flatten().fieldErrors };
  await requireUser();                 // authz
  await db.todo.create({ data: parsed.data });
  revalidateTag("todos");              // refresh caches
  return { success: true };
}
```

The complete answer weaves all three: **secure + validated** action, **optimistic** client update for snappiness, **`useActionState`** for pending/error UI, and **revalidation** so the cache reflects the mutation.

---

### 8. How do streaming and Suspense unblock backend waterfalls?

A **waterfall** is serial dependency: the page waits for query A, then B, then C before sending anything — the slowest query gates the whole response. Streaming with `<Suspense>` breaks this:

- Next.js sends an **interactive HTML shell immediately**, with skeletons where slow content will go.
- Each `<Suspense>` boundary's server payload is **streamed over the same connection** as it resolves, and **independent boundaries resolve in parallel**.
- So the user sees and can interact with the fast parts right away (better FCP/TTFB), and heavy widgets fill in progressively.

```tsx
export default function Dashboard() {
  return (
    <>
      <Nav />                                 {/* instant */}
      <Suspense fallback={<StatsSkeleton />}>
        <Stats />                             {/* slow query A, streams in */}
      </Suspense>
      <Suspense fallback={<FeedSkeleton />}>
        <Feed />                              {/* slow query B, in parallel */}
      </Suspense>
    </>
  );
}
```

Two senior refinements:
- **Don't `await` sequentially in one component** if the fetches are independent — either split them into separate Suspense-wrapped components or use `Promise.all` to parallelize.
- Streaming pairs with **PPR** (next question): a static shell prerendered at build time, dynamic holes streamed at request time.

---

### 9. Design UIs with Parallel Routes and Intercepted Routes.

**Parallel Routes** (`@folder` "slots") let a layout render **multiple independent page trees simultaneously**, each navigable on its own. You define slots like `@team` and `@analytics`; the layout receives them as props.

```
app/
├── layout.tsx          // receives { children, team, analytics }
├── @team/page.tsx
├── @analytics/page.tsx
└── page.tsx
```
```tsx
export default function Layout({ children, team, analytics }) {
  return <>{children}{team}{analytics}</>; // dashboard with independent regions
}
```
Great for **dashboards** (independently loading/erroring widgets — each slot can have its own `loading`/`error`), or a **social feed** with a side panel that navigates separately. Unmatched slots fall back to `default.tsx`.

**Intercepted Routes** (`(.)`, `(..)`, `(...)` conventions) let you **load a route within the current layout** — visually overlaying it — **without changing context or the shareable URL semantics**. The canonical use is a **modal that's also deep-linkable**:

```
app/
├── feed/page.tsx
├── photo/[id]/page.tsx          // full page (on refresh / direct link)
└── feed/(..)photo/[id]/page.tsx // intercepts navigation from the feed → shows modal
```

So clicking a photo in the feed opens it **as a modal over the feed** (context preserved), but the URL is `/photo/123`, so **refreshing or sharing that URL renders the full page**. Combined with a parallel `@modal` slot, this is the standard pattern for e-commerce quick-view / checkout modals and Instagram-style photo modals — you get overlay UX **and** shareable, refresh-safe URLs.

---

### 10. What is Partial Prerendering (PPR)?

PPR combines **static and dynamic rendering in a single route**. At build time, Next.js prerenders a **static HTML shell** (the parts that don't depend on the request) and marks **dynamic holes** wrapped in `<Suspense>`. At request time, the static shell is served **instantly from the edge/CDN**, and the dynamic portions are **rendered and streamed** into their holes.

```tsx
export const experimental_ppr = true;

export default function Page() {
  return (
    <>
      <StaticHeader />                       {/* prerendered shell */}
      <Suspense fallback={<Skeleton />}>
        <PersonalizedFeed />                 {/* dynamic hole, streamed per request */}
      </Suspense>
    </>
  );
}
```

Why it's a big deal: historically a page was **either** fully static (fast, but no per-request data) **or** fully dynamic (personalized, but slower TTFB). PPR gives you **static-shell speed *and* dynamic personalization in one route**, with a single round trip — no client-side fetch waterfall. It's still experimental/opt-in per route, but knowing the model (static shell + streamed dynamic holes via Suspense) is a strong senior signal.

---

## Performance & Core Web Vitals

### 11. How do you optimize images, fonts, and third-party scripts for CWV?

I'd map each optimization to the metric it improves — especially **CLS** (layout shift), **LCP** (largest contentful paint), and blocking of the main thread:

**Images (`next/image`)** — avoid **CLS** by always giving dimensions (`width`/`height` or `fill` + a sized container). Use the **`sizes`** attribute so the browser downloads the **exact breakpoint size** instead of an oversized image (helps LCP and bandwidth). Mark the hero with **`priority`** to preload it for LCP; let the rest lazy-load.
```tsx
<Image src="/hero.jpg" alt="" fill sizes="(max-width:768px) 100vw, 50vw" priority />
```

**Fonts (`next/font`)** — self-hosts fonts at build time (no runtime request to Google), and generates a matched fallback with `size-adjust` to **strip font-swap layout shift** (CLS). Also removes a render-blocking external request.

**Third-party scripts (`next/script`)** — control when trackers/SDKs load with the `strategy` prop:
- `beforeInteractive` — critical, before hydration (rare);
- `afterInteractive` (default) — after hydration, for analytics/tag managers;
- `lazyOnload` — during idle time, for chat widgets/non-critical scripts.
```tsx
<Script src="https://analytics.example.com/a.js" strategy="afterInteractive" />
```

The senior framing: most CWV wins come from **reserving space (CLS), preloading the LCP element, serving right-sized assets, and deferring non-critical JS** off the critical path — and Next's built-ins (`next/image`, `next/font`, `next/script`) exist precisely to make those defaults easy.

---

### 12. Bundle budgeting and dynamic imports.

**Profiling:** use **`@next/bundle-analyzer`** to visualize what's in each bundle and catch a heavy dependency inflating the client JS. Watch the **First Load JS** numbers in the build output and set a **budget** you don't exceed in CI.

**Dynamic imports (`next/dynamic`)** isolate heavy **client-side** libraries so they download **only when needed** — a complex charting library, a rich markdown editor, a map widget, a big date picker:
```tsx
const RichEditor = dynamic(() => import("./RichEditor"), {
  ssr: false,                 // skip SSR for browser-only libs
  loading: () => <EditorSkeleton />,
});
```

Tactics I'd list:
- **Code-split by interaction/route** — don't ship the editor to users who never open it.
- **`ssr: false`** for components that break during SSR (or that don't need it), which also keeps them out of the server render path.
- Prefer **Server Components** to move logic/deps off the client entirely (the biggest lever — a dependency used only in an RSC never reaches the browser).
- **Tree-shakeable imports** (`import { x } from 'lib'`, not the whole namespace); avoid barrel files that defeat shaking.
- Watch for **accidental `"use client"` at a high level** dragging a whole subtree (and its imports) into the client bundle.

The theme: **measure first** with the analyzer, then push weight to the server (RSC) and lazy-load the rest.

---

## Infrastructure, Deployment & Scale

### 13. Compare deployment targets: Vercel/Edge vs containerized (Docker/K8s).

There's no single right answer — it's about operational trade-offs:

**Vercel (serverless/edge):**
- Zero-config for Next.js; ISR, image optimization, edge middleware, and multi-region caching **just work**.
- Serverless functions scale automatically; edge runs middleware/functions close to users.
- Trade-offs: potential **vendor lock-in**, cost at scale, cold starts, and serverless constraints (execution time/size limits, no long-lived connections).

**Containerized (Docker on AWS ECS / Kubernetes) via `next start` (standalone output):**
- **Full control and portability**, no lock-in, integrates with existing infra/VPC, predictable cost, long-running processes.
- Trade-offs: **you own the operational burden**. Several Next.js features you get free on Vercel now need manual work:
  - **Image Optimization** needs a configured loader/storage/CDN (or you offload to a service) — the default optimizer needs somewhere to cache outputs.
  - **Multi-region caching / ISR** requires shared cache storage (e.g. a custom cache handler backed by Redis/S3) so instances don't each hold divergent caches.
  - **Edge Middleware** doesn't run at the edge the same way; you configure the CDN and routing yourself.

How I'd decide: **Vercel** when speed-to-market and DX matter and the cost is acceptable; **containers** when you need infra control, are multi-cloud/on-prem, have compliance constraints, or want to avoid lock-in — accepting that you'll re-implement caching/image/middleware plumbing. Mention `output: "standalone"` for lean Docker images and a **custom cache handler** for shared ISR cache across pods.

---

### 14. Middleware bottlenecks and how to avoid them.

The core fact: **Edge Middleware executes on *every* incoming request** that matches its config. That makes it powerful (auth, redirects, i18n, rewrites, headers) but a serious **performance risk** if misused — any latency there is added to **all** matched requests.

Anti-patterns and fixes:
- **No heavy database queries or slow I/O in middleware.** A DB round-trip per request throttles the whole app and adds tail latency everywhere. Do **cheap** work only — verify a JWT signature/expiry locally, read a cookie, set a header. Defer real data loads to the page/route.
- **Scope it tightly with a `matcher`** so it doesn't run on static assets, images, or unrelated routes:
  ```ts
  export const config = {
    matcher: ["/((?!_next/static|_next/image|favicon.ico|api/public).*)"],
  };
  ```
- **Mind the Edge runtime limits** — no Node-only APIs, limited size, so keep dependencies minimal.
- For auth, prefer **stateless checks** (verify a signed token) in middleware and do the **authoritative DB check** in the Server Component/Action, rather than a DB call on every request at the edge.

Senior framing: middleware is a **fast gate**, not a place for business logic. Keep it lean, scope it precisely, and push heavy work downstream.

---

### 15. How would you architect authentication and authorization securely?

A layered, defense-in-depth answer:

1. **Sessions/tokens in `HttpOnly`, `Secure`, `SameSite` cookies** — not `localStorage` (XSS-safe, and readable by the server for SSR).
2. **Middleware as a cheap gate** — do a **stateless** check (token present + signature/expiry valid) to redirect unauthenticated users quickly; don't hit the DB here.
3. **Authoritative checks close to the data** — re-verify auth **inside Server Components, Route Handlers, and every Server Action** (the "data access layer" pattern). Never rely on the middleware or the client having gated access; a Server Action is a callable endpoint.
4. **Authorization at the data boundary** — check roles/ownership where you read/write, and **shape DTOs** to return only permitted fields.
5. **Protect against leakage** — `server-only` on auth modules, taint sensitive objects/values so they can't cross to the client, and keep secrets out of `NEXT_PUBLIC_`.
6. Libraries: **Auth.js (NextAuth)**, **Clerk**, **Lucia**, or a custom JWT/session setup — but the architecture matters more than the library.

The point interviewers want: **don't trust the client or the middleware for authorization** — enforce it where data is accessed, on the server, every time.

---

### 16. How do you approach a large-scale Pages → App Router migration?

Migrations are a lead-level topic; the key is that both routers **run side by side**, so you migrate incrementally:

1. **Incremental, route-by-route.** `app/` and `pages/` coexist; `app/` takes precedence for matching paths. Move low-risk, high-value routes first (e.g. marketing pages), keep the rest on Pages.
2. **Rework data fetching** — replace `getServerSideProps`/`getStaticProps`/`getStaticPaths` with async Server Components, `fetch` + caching, and `generateStaticParams`.
3. **Introduce the RSC boundary discipline** — default to Server Components, add `"use client"` only at interactive leaves; audit for accidental large client boundaries.
4. **Replace API mutations with Server Actions** where they back your own UI; keep Route Handlers for public/third-party APIs.
5. **Migrate providers/layouts** — move shared shell into `app/layout.tsx`; be careful with context that must be a Client Component.
6. **Watch the Next.js 15 gotchas** during the bump — async `params`/`searchParams`/`cookies()`/`headers()`, and the **uncached-by-default `fetch`** (add explicit `revalidate`/`force-cache` so you don't regress performance).
7. **Guardrails** — bundle-analyzer budgets, CWV monitoring, and feature flags so you can roll back a migrated route.

The framing: treat it as a **gradual, measurable** migration with clear boundaries, not a big-bang rewrite — and use the coexistence of both routers to de-risk it.

---

*Previous: [medium-questions.md](./medium-questions.md) · [basic-questions.md](./basic-questions.md)*
