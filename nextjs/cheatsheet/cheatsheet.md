# Next.js Cheatsheet

A condensed reference for the **App Router** (Next.js 14/15 + React 19): file conventions, APIs, directives, config, and copy-paste patterns. For the "why", see [interview-preparation](../interview-preparation).

---

## Index
- [File & Folder Conventions](#file--folder-conventions)
- [Route Segment Config](#route-segment-config)
- [Directives](#directives)
- [Data Fetching & Caching](#data-fetching--caching)
- [Revalidation APIs](#revalidation-apis)
- [Server-side Functions (`next/headers`, `next/navigation`)](#server-side-functions)
- [Server Actions](#server-actions)
- [React 19 Form Hooks](#react-19-form-hooks)
- [Routing Patterns](#routing-patterns)
- [Metadata](#metadata)
- [Optimization Components](#optimization-components)
- [Middleware](#middleware)
- [Security](#security)
- [`next.config` Snippets](#nextconfig-snippets)
- [Common Patterns](#common-patterns)

---

## File & Folder Conventions

| File | Role |
|------|------|
| `app/layout.tsx` | Persistent shared UI (root must have `<html>`/`<body>`) |
| `app/page.tsx` | Route UI (makes segment routable) |
| `app/template.tsx` | Fresh instance per navigation |
| `app/loading.tsx` | Auto Suspense fallback |
| `app/error.tsx` | Segment error boundary (`"use client"`) |
| `app/global-error.tsx` | Root error boundary |
| `app/not-found.tsx` | 404 / `notFound()` UI |
| `app/route.ts` | API endpoint (Route Handler) |
| `app/default.tsx` | Parallel-route slot fallback |
| `middleware.ts` | Edge middleware (project root) |

| Folder pattern | Meaning |
|----------------|---------|
| `[id]` | Dynamic segment |
| `[...slug]` | Catch-all |
| `[[...slug]]` | Optional catch-all |
| `(group)` | Route group (no URL segment) |
| `@slot` | Parallel route slot |
| `(.)`, `(..)`, `(...)` | Intercepting routes |
| `_folder` | Private folder (opt out of routing) |

## Route Segment Config

```ts
export const dynamic = "auto" | "force-dynamic" | "force-static" | "error";
export const revalidate = false | 0 | number;       // seconds; ISR
export const fetchCache = "auto" | "force-cache" | "force-no-store" | ...;
export const runtime = "nodejs" | "edge";
export const preferredRegion = "auto" | "global" | ["iad1"];
export const dynamicParams = true;                    // params outside generateStaticParams
export const experimental_ppr = true;                 // Partial Prerendering (opt-in)
```

## Directives

```tsx
"use client";  // top of file → client boundary (state/effects/events/browser APIs)
"use server";  // top of file OR top of function → Server Action
import "server-only";  // module errors if imported into client bundle
import "client-only";  // module errors if imported into server bundle
```

## Data Fetching & Caching

```tsx
// Server Component
const res = await fetch(url);                          // Next 15: NOT cached by default
const res = await fetch(url, { cache: "force-cache" }); // opt into Data Cache
const res = await fetch(url, { cache: "no-store" });    // always fresh
const res = await fetch(url, { next: { revalidate: 60 } });        // ISR (60s)
const res = await fetch(url, { next: { tags: ["products"] } });    // taggable

// Dedupe non-fetch (DB) calls within a render
import { cache } from "react";
export const getUser = cache(async (id) => db.user.findUnique({ where: { id } }));

// Cache expensive server work (persisted)
import { unstable_cache } from "next/cache";
const getStats = unstable_cache(async () => computeStats(), ["stats"], { revalidate: 3600, tags: ["stats"] });
```

**Four caches:** Request Memoization (per-render) · Data Cache (across requests) · Full Route Cache (static HTML/RSC) · Router Cache (client nav).

## Revalidation APIs

```ts
import { revalidatePath, revalidateTag } from "next/cache";
revalidatePath("/blog");        // purge a path
revalidatePath("/blog/[slug]", "page");
revalidateTag("products");      // surgical purge by tag
// client:
router.refresh();               // refetch current route's server data
```

## Server-side Functions

```ts
// next/headers (Next 15: async → await)
import { cookies, headers, draftMode } from "next/headers";
const token = (await cookies()).get("session")?.value;
const ua = (await headers()).get("user-agent");
// set cookies only inside a Server Action / Route Handler:
(await cookies()).set("theme", "dark");

// next/navigation (App Router)
import { redirect, notFound, useRouter, usePathname, useSearchParams, useParams } from "next/navigation";
redirect("/login");   // server or action
notFound();           // render not-found.tsx
```

## Server Actions

```tsx
// app/actions.ts
"use server";
import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";

export async function createTodo(formData: FormData) {
  const title = String(formData.get("title"));
  // validate + authorize here!
  await db.todo.create({ data: { title } });
  revalidateTag("todos");
  redirect("/todos");
}

// use directly on a form (works without JS)
<form action={createTodo}><input name="title" /><button>Add</button></form>
```

## React 19 Form Hooks

```tsx
"use client";
import { useActionState, useOptimistic } from "react";
import { useFormStatus } from "react-dom";

// useActionState: [state, formAction, isPending] — action is (prevState, formData)
const [state, formAction, isPending] = useActionState(signup, { error: null });

// useFormStatus: pending state of the nearest parent <form> (in a child component)
function Submit() { const { pending } = useFormStatus(); return <button disabled={pending}>Go</button>; }

// useOptimistic: instant UI, reconciled on server response
const [optimistic, addOptimistic] = useOptimistic(items, (state, next) => [...state, next]);
```

## Routing Patterns

```
// Parallel routes (dashboard with independent regions)
app/layout.tsx           // props: { children, team, analytics }
app/@team/page.tsx
app/@analytics/page.tsx

// Intercepting route → deep-linkable modal
app/feed/page.tsx
app/photo/[id]/page.tsx              // full page (refresh / direct link)
app/feed/(..)photo/[id]/page.tsx     // modal when navigating from the feed
```

```tsx
// navigation
import Link from "next/link";
<Link href="/dashboard" prefetch>Go</Link>;
const router = useRouter(); router.push("/x"); router.replace("/y"); router.back();
```

## Metadata

```tsx
// static
export const metadata = {
  title: "Home",
  description: "…",
  openGraph: { title: "Home", images: ["/og.png"] },
};
// dynamic
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  return { title: post.title };
}
// also: app/sitemap.ts, app/robots.ts, app/opengraph-image.tsx, app/icon.png
```

## Optimization Components

```tsx
import Image from "next/image";
<Image src="/hero.jpg" alt="" fill sizes="(max-width:768px) 100vw, 50vw" priority />;

import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"], display: "swap" });

import Script from "next/script";
<Script src="https://a.example.com/s.js" strategy="afterInteractive" />;

import dynamic from "next/dynamic";
const Chart = dynamic(() => import("./Chart"), { ssr: false, loading: () => <Skeleton /> });
```

## Middleware

```ts
// middleware.ts
import { NextResponse, type NextRequest } from "next/server";

export function middleware(req: NextRequest) {
  if (!req.cookies.get("session")) {
    return NextResponse.redirect(new URL("/login", req.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"], // scope tightly
};
```
> Keep it lightweight — runs on every matched request. No heavy DB calls.

## Security

```ts
import "server-only"; // guard server modules

import {
  experimental_taintObjectReference as taintObject,
  experimental_taintUniqueValue as taintValue,
} from "react";

taintObject("Don't send the full user to the client", user);
taintValue("Don't send the API key", process, process.env.API_KEY);
```
- Only `NEXT_PUBLIC_*` reaches the browser. Authorize on the server, at the data layer. Return DTOs, not raw records.

## `next.config` Snippets

```js
// next.config.js
module.exports = {
  output: "standalone",                 // lean Docker image
  images: { remotePatterns: [{ protocol: "https", hostname: "**.example.com" }] },
  experimental: {
    ppr: "incremental",                 // Partial Prerendering
    staleTimes: { dynamic: 30, static: 180 }, // client Router Cache tuning (Next 15)
  },
};

// bundle analyzer
const withBundleAnalyzer = require("@next/bundle-analyzer")({ enabled: process.env.ANALYZE === "true" });
module.exports = withBundleAnalyzer(nextConfig);
```

## Common Patterns

```tsx
// 1) Server fetches, passes primitives to a thin client island
async function Page() {
  const product = await db.product.findUnique(/* … */);
  return <AddToCart id={product.id} price={product.price} />; // "use client"
}

// 2) Streaming a slow widget
<Suspense fallback={<Skeleton />}><SlowWidget /></Suspense>

// 3) Parallelize independent fetches (avoid waterfalls)
const [a, b] = await Promise.all([getA(), getB()]);

// 4) Hydrate TanStack Query from the server (warm client cache)
// server: dehydrate(queryClient) → <HydrationBoundary state={…}> on the client
```
