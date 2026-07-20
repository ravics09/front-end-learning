# Next.js Interview Preparation — Basic Questions

Foundational Next.js questions with detailed, senior-aware answers and code. Even for senior/lead roles, interviewers start here to check that your mental model is correct before going deep. Answers target the **App Router** (Next.js 14/15 + React 19) and flag legacy Pages Router behavior where relevant.

> Tip: explain the *why* — "Next.js renders on the server by default so we ship less JS and get better SEO" beats reciting definitions.

---

## Index

1. [What is Next.js and what problems does it solve over plain React?](#1-what-is-nextjs-and-what-problems-does-it-solve-over-plain-react)
2. [What is the difference between the App Router and the Pages Router?](#2-what-is-the-difference-between-the-app-router-and-the-pages-router)
3. [What are the special files in the App Router (`page`, `layout`, `loading`, `error`, etc.)?](#3-what-are-the-special-files-in-the-app-router-page-layout-loading-error-etc)
4. [What is file-based routing? How do dynamic and catch-all routes work?](#4-what-is-file-based-routing-how-do-dynamic-and-catch-all-routes-work)
5. [Server Components vs Client Components — what's the difference and default?](#5-server-components-vs-client-components--whats-the-difference-and-default)
6. [When and how do you use the `"use client"` directive?](#6-when-and-how-do-you-use-the-use-client-directive)
7. [How do you fetch data in the App Router?](#7-how-do-you-fetch-data-in-the-app-router)
8. [What are the rendering strategies: SSR, SSG, ISR, and CSR?](#8-what-are-the-rendering-strategies-ssr-ssg-isr-and-csr)
9. [What is the difference between `Link` and the `useRouter` hook for navigation?](#9-what-is-the-difference-between-link-and-the-userouter-hook-for-navigation)
10. [How does the `<Image>` component help, and why use `next/font`?](#10-how-does-the-image-component-help-and-why-use-nextfont)
11. [What are Route Handlers (`route.ts`) and how do they differ from `pages/api`?](#11-what-are-route-handlers-routets-and-how-do-they-differ-from-pagesapi)
12. [How do environment variables work in Next.js?](#12-how-do-environment-variables-work-in-nextjs)
13. [What is `generateStaticParams` and when do you use it?](#13-what-is-generatestaticparams-and-when-do-you-use-it)
14. [How do you handle metadata and SEO in the App Router?](#14-how-do-you-handle-metadata-and-seo-in-the-app-router)
15. [What is the difference between `loading.tsx` and a Suspense boundary?](#15-what-is-the-difference-between-loadingtsx-and-a-suspense-boundary)

---

### 1. What is Next.js and what problems does it solve over plain React?

Next.js is a full-stack React framework. Plain React (via Vite/CRA) gives you a client-side rendered SPA — the browser downloads a JS bundle, then renders everything. That's fine for app-like dashboards but weak for SEO, slow on first paint, and leaves you to wire up routing, data fetching, and a backend yourself.

Next.js solves that by giving you, out of the box:
- **Server rendering** (SSR/SSG/ISR) and **React Server Components** so you ship less JavaScript and get fast, SEO-friendly first paints.
- **File-based routing** with nested layouts.
- A **backend layer** — Route Handlers and Server Actions — so you don't need a separate Express app for simple APIs.
- **Built-in optimizations** — image, font, and script optimization, code splitting, and bundling.

The senior framing: Next.js lets you **choose the rendering boundary per route** — static, request-time, client-interactive, or server-only — instead of forcing the whole app into one model.

---

### 2. What is the difference between the App Router and the Pages Router?

They're two routing systems that ship in the same framework:

- **Pages Router (`pages/`)** — the original. Routing by files in `pages/`, data fetching via `getServerSideProps`, `getStaticProps`, `getStaticPaths`. Everything is a client component by default (hydrated on load).
- **App Router (`app/`)** — the modern default (stable since Next 13.4). Built on **React Server Components**, with nested **layouts**, **streaming**, `loading`/`error` conventions, **Server Actions**, and colocated data fetching using `async` components and `fetch`.

Key mental shift: in the App Router, components are **Server Components by default**, and you opt into interactivity with `"use client"`. In the Pages Router, it's the opposite. For new projects at product companies, the App Router is the expected answer, and you should know both exist since large codebases often run them side by side during migration.

---

### 3. What are the special files in the App Router (`page`, `layout`, `loading`, `error`, etc.)?

The App Router uses **file conventions** inside `app/`. Each has a specific role:

| File | Purpose |
|------|---------|
| `page.tsx` | The unique UI of a route (makes the segment publicly routable). |
| `layout.tsx` | Shared UI that **wraps** child segments and **persists** across navigation. |
| `template.tsx` | Like a layout but creates a **fresh instance** on each navigation. |
| `loading.tsx` | Suspense fallback shown while the segment loads (instant loading state). |
| `error.tsx` | Error boundary for the segment (must be a Client Component). |
| `not-found.tsx` | UI for `notFound()` / unmatched routes. |
| `route.ts` | An API endpoint (Route Handler) for that path. |
| `global-error.tsx` | Root-level error boundary wrapping the whole app. |
| `default.tsx` | Fallback for unmatched parallel-route slots. |

```
app/
├── layout.tsx        # root layout (must include <html> and <body>)
├── page.tsx          # "/"
├── dashboard/
│   ├── layout.tsx    # wraps everything under /dashboard
│   ├── loading.tsx
│   └── page.tsx      # "/dashboard"
```

---

### 4. What is file-based routing? How do dynamic and catch-all routes work?

Routes are defined by folder structure under `app/`; a folder with a `page.tsx` becomes a URL segment.

- **Static**: `app/about/page.tsx` → `/about`.
- **Dynamic**: `app/blog/[slug]/page.tsx` → `/blog/:slug`. You read the param from props.
- **Catch-all**: `app/docs/[...slug]` → matches `/docs/a/b/c`.
- **Optional catch-all**: `app/docs/[[...slug]]` → also matches `/docs`.
- **Route groups**: `app/(marketing)/about` → the `(marketing)` folder organizes files **without** adding a URL segment.

```tsx
// app/blog/[slug]/page.tsx
export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>; // Next.js 15: params is a Promise
}) {
  const { slug } = await params;
  return <h1>Post: {slug}</h1>;
}
```

A **Next.js 15 gotcha worth mentioning**: `params` and `searchParams` are now **async (Promises)** and must be awaited — a common upgrade break.

---

### 5. Server Components vs Client Components — what's the difference and default?

In the App Router, components are **React Server Components (RSC) by default**. They run **only on the server**, their code is **never sent to the browser**, and they can directly `await` data (DB, filesystem, secrets).

**Client Components** (opt-in with `"use client"`) run on the server for the initial HTML *and* hydrate/run in the browser. They're the only ones that can use state, effects, event handlers, and browser APIs.

| | Server Component | Client Component |
|---|---|---|
| Runs in browser | No | Yes (hydrates) |
| Ships JS to client | No | Yes |
| `useState`/`useEffect`/`onClick` | No | Yes |
| Direct data/DB access, secrets | Yes | No |
| `async`/`await` in the component | Yes | No |

The senior point: default to Server Components, and push `"use client"` **as far down the tree as possible** so interactive leaves are small and most of the app stays server-rendered with zero client JS.

---

### 6. When and how do you use the `"use client"` directive?

`"use client"` is a directive at the **top of a file** that marks that module — and everything imported into it — as part of the client bundle. You need it whenever a component uses:
- `useState`, `useReducer`, `useEffect`, `useRef`, context;
- event handlers (`onClick`, `onChange`);
- browser-only APIs (`window`, `localStorage`, `IntersectionObserver`).

```tsx
"use client";
import { useState } from "react";

export function Counter() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{n}</button>;
}
```

Two things interviewers listen for:
1. **It's a boundary, not a per-component flag.** Once a file is `"use client"`, all its imported children are client too.
2. **Composition pattern:** a Server Component can *render* a Client Component and pass Server Component output as `children`/props — so you keep server rendering for the heavy parts while a thin client wrapper adds interactivity.

---

### 7. How do you fetch data in the App Router?

The default is to fetch **on the server, inside an `async` Server Component**, colocated with the UI that needs it:

```tsx
// Server Component — runs on the server only
export default async function Users() {
  const res = await fetch("https://api.example.com/users");
  const users = await res.json();
  return <ul>{users.map((u) => <li key={u.id}>{u.name}</li>)}</ul>;
}
```

Points to raise:
- No `useEffect` + `useState` needed for initial data — you `await` directly.
- You can also use an ORM/DB client directly (Prisma, Drizzle) since it's server-side.
- **Next.js 15 change:** `fetch` is **no longer cached by default** (it was `force-cache` in 14). Opt in with `fetch(url, { cache: "force-cache" })` or `next: { revalidate: 60 }`.
- For **client-side** data (user interactions, polling), use **TanStack Query / SWR** inside a Client Component.

---

### 8. What are the rendering strategies: SSR, SSG, ISR, and CSR?

Next.js can render the same app in different ways per route:

- **SSG (Static Site Generation)** — HTML built **at build time**, served from CDN. Fastest/cheapest; content fixed until rebuild. Great for marketing/blogs.
- **SSR (Server-Side Rendering)** — HTML generated **per request** on the server. Good for personalized/always-fresh pages.
- **ISR (Incremental Static Regeneration)** — static pages that **regenerate in the background** on a schedule (`revalidate`) or on demand. SSG speed with fresher data.
- **CSR (Client-Side Rendering)** — render in the browser (a `"use client"` component fetching after mount). For highly interactive, non-SEO surfaces.

In the App Router you rarely pick these by name — they're **inferred** from whether a route uses dynamic APIs (`cookies()`, `headers()`, uncached `fetch`) and your `revalidate` settings. Static by default; touching request-time data makes it dynamic.

---

### 9. What is the difference between `Link` and the `useRouter` hook for navigation?

- **`<Link href="/x">`** (from `next/link`) is the primary way to navigate. It's an anchor that does **client-side navigation**, **prefetches** the route in the viewport, and preserves scroll — best for declarative navigation in JSX.
- **`useRouter()`** (from `next/navigation` in the App Router) gives **programmatic** navigation: `router.push()`, `router.replace()`, `router.back()`, `router.refresh()`. Use it when navigation happens in response to logic (after a form submit, on a timer).

```tsx
"use client";
import { useRouter } from "next/navigation";
const router = useRouter();
// after saving:
router.push("/dashboard");
```

Note the App Router imports from `next/navigation` (not `next/router`, which is the Pages Router). `router.refresh()` is handy to re-fetch server data without a full reload.

---

### 10. How does the `<Image>` component help, and why use `next/font`?

`next/image` optimizes images automatically: it serves modern formats (WebP/AVIF), resizes per device, lazy-loads offscreen images, and — crucially — **reserves space to prevent layout shift (CLS)** when you provide `width`/`height` (or `fill`).

```tsx
import Image from "next/image";
<Image src="/hero.jpg" alt="Hero" width={1200} height={600} priority />;
```

`next/font` self-hosts fonts at build time (no request to Google Fonts at runtime), and it **eliminates layout shift** by generating an optimal fallback and applying `size-adjust`. It also improves privacy and performance since no external font request is made.

```tsx
import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"] });
```

Both are direct wins for **Core Web Vitals**, which senior interviewers care about.

---

### 11. What are Route Handlers (`route.ts`) and how do they differ from `pages/api`?

Route Handlers are the App Router's way to build API endpoints, defined in a `route.ts` file using **Web standard `Request`/`Response`**:

```ts
// app/api/users/route.ts
export async function GET() {
  const users = await db.user.findMany();
  return Response.json(users);
}

export async function POST(req: Request) {
  const body = await req.json();
  // ...
  return Response.json({ ok: true }, { status: 201 });
}
```

Differences from the Pages Router's `pages/api`:
- Uses the **Web `Request`/`Response`** API instead of Node's `req/res`.
- Named exports **per HTTP method** (`GET`, `POST`, ...).
- **Next.js 15**: `GET` handlers are **not cached by default** (they were cacheable in 14).
- Can run on the **Edge** or Node runtime via `export const runtime`.

A senior note: with **Server Actions**, you often don't need API routes at all for your own UI mutations — Route Handlers are mainly for public APIs, webhooks, or third-party consumers.

---

### 12. How do environment variables work in Next.js?

- Variables in `.env.local` are available on the **server** via `process.env.MY_SECRET`.
- Only variables prefixed with **`NEXT_PUBLIC_`** are inlined into the **client** bundle and exposed to the browser.

```bash
DATABASE_URL=postgres://...        # server only
NEXT_PUBLIC_ANALYTICS_ID=abc123    # exposed to the browser
```

The security point interviewers want: **never** put secrets (API keys, DB URLs) behind `NEXT_PUBLIC_` — they'd be shipped to every user. Keep secrets server-only, and read them inside Server Components / Route Handlers / Server Actions. The `server-only` package (advanced section) enforces this.

---

### 13. What is `generateStaticParams` and when do you use it?

`generateStaticParams` tells Next.js which dynamic route params to **pre-render at build time** (the App Router replacement for `getStaticPaths`).

```tsx
// app/blog/[slug]/page.tsx
export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}
```

Use it for dynamic routes whose set of values is known at build time (blog posts, product pages) so they're statically generated and CDN-served. You can combine it with `dynamicParams` (default `true`) to decide whether params **not** returned here are rendered on demand (ISR-style) or return a 404.

---

### 14. How do you handle metadata and SEO in the App Router?

Two approaches, both in `layout.tsx`/`page.tsx`:

**Static** — export a `metadata` object:
```tsx
export const metadata = {
  title: "Dashboard",
  description: "Your account overview",
  openGraph: { title: "Dashboard", images: ["/og.png"] },
};
```

**Dynamic** — export `generateMetadata` when the title/description depends on data:
```tsx
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  return { title: post.title, description: post.excerpt };
}
```

Next.js hoists these into `<head>`, merges metadata down the layout tree, and can auto-generate Open Graph/Twitter tags. Because it renders on the server, crawlers see the real tags — a big SEO advantage over client-rendered SPAs.

---

### 15. What is the difference between `loading.tsx` and a Suspense boundary?

They're the same mechanism at different granularities:

- **`loading.tsx`** is a convenience file: Next.js automatically wraps the segment's `page.tsx` in a `<Suspense>` with this file as the fallback. It gives you an **instant loading state for the whole route segment** while its server data loads.
- A manual **`<Suspense fallback={...}>`** lets you stream **individual slow parts** of a page independently, so the fast parts render immediately and slow widgets fill in as they resolve.

```tsx
// page.tsx — fast shell renders now; <SlowFeed> streams in later
<Suspense fallback={<FeedSkeleton />}>
  <SlowFeed />
</Suspense>
```

Rule of thumb: use `loading.tsx` for the route-level fallback, and drop in targeted `<Suspense>` boundaries around specific slow server components to avoid a single slow query blocking the whole page.

---

*Next: [medium-questions.md](./medium-questions.md) · [advanced-questions.md](./advanced-questions.md)*
