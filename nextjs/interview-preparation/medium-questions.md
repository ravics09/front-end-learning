# Next.js Interview Preparation — Medium Questions

Intermediate App Router questions on caching, data mutations, streaming, and rendering orchestration. This is where senior interviews spend a lot of time, because getting caching and Server Actions right is the difference between a fast, correct product and a subtly broken one.

Answers target **Next.js 14/15 + React 19** and call out version-specific behavior.

---

## Index

1. [Explain the four caching layers in the Next.js App Router.](#1-explain-the-four-caching-layers-in-the-nextjs-app-router)
2. [How did default caching change in Next.js 15, and why does it matter?](#2-how-did-default-caching-change-in-nextjs-15-and-why-does-it-matter)
3. [What is Request Memoization?](#3-what-is-request-memoization)
4. [Time-based vs on-demand revalidation — `revalidatePath` vs `revalidateTag`.](#4-time-based-vs-on-demand-revalidation--revalidatepath-vs-revalidatetag)
5. [What are Server Actions and what problems do they solve?](#5-what-are-server-actions-and-what-problems-do-they-solve)
6. [How do you handle form state and validation with `useActionState`?](#6-how-do-you-handle-form-state-and-validation-with-useactionstate)
7. [What is `useFormStatus` and when is it useful?](#7-what-is-useformstatus-and-when-is-it-useful)
8. [Explain streaming with Suspense and how it fixes data waterfalls.](#8-explain-streaming-with-suspense-and-how-it-fixes-data-waterfalls)
9. [Layouts vs Templates — what's the difference?](#9-layouts-vs-templates--whats-the-difference)
10. [How does the client-side Router Cache work, and how do you invalidate it?](#10-how-does-the-client-side-router-cache-work-and-how-do-you-invalidate-it)
11. [How do you make a route dynamic vs static? What triggers dynamic rendering?](#11-how-do-you-make-a-route-dynamic-vs-static-what-triggers-dynamic-rendering)
12. [What are `cookies()`, `headers()`, and `draftMode()` and how do they affect rendering?](#12-what-are-cookies-headers-and-draftmode-and-how-do-they-affect-rendering)
13. [How do you handle errors and `not-found` in the App Router?](#13-how-do-you-handle-errors-and-not-found-in-the-app-router)
14. [How do you share data between Server Components without prop drilling or refetching?](#14-how-do-you-share-data-between-server-components-without-prop-drilling-or-refetching)
15. [How do you do client-side data fetching and caching in Next.js?](#15-how-do-you-do-client-side-data-fetching-and-caching-in-nextjs)
16. [What is Middleware and what should (and shouldn't) it do?](#16-what-is-middleware-and-what-should-and-shouldnt-it-do)

---

### 1. Explain the four caching layers in the Next.js App Router.

This is a signature senior question. Next.js has **four distinct caching mechanisms**, and confusing them causes most caching bugs:

1. **Request Memoization** (per-request, server) — deduplicates identical `fetch` calls **within a single render pass** of one request. Lets you call `getUser()` in the layout and the page without two network hits. Cleared after the request.
2. **Data Cache** (persistent, server) — caches the **result of `fetch`/data functions across requests and deployments**. Controlled by `cache`/`next.revalidate`. This is what makes ISR work; revalidation targets this layer.
3. **Full Route Cache** (persistent, server, build-time) — caches the **rendered HTML and RSC payload** of **static routes**. Served without re-rendering until the route is revalidated.
4. **Router Cache** (client, in-memory) — caches RSC payloads of visited/prefetched routes **in the browser** for the session, so back/forward and navigation feel instant.

The mental model I give: **memoization** = "don't fetch the same thing twice in one render", **Data Cache** = "don't refetch across requests", **Full Route Cache** = "don't re-render static HTML", **Router Cache** = "don't re-request on client navigation".

---

### 2. How did default caching change in Next.js 15, and why does it matter?

Big one. In **Next.js 14**, `fetch` defaulted to **`force-cache`** (cached), and `GET` Route Handlers were cached by default. That surprised people whose data looked stale in production.

In **Next.js 15**, the defaults flipped to be **less magical / uncached by default**:
- **`fetch` is no longer cached by default** (`cache: 'no-store'` semantics). You opt in with `{ cache: 'force-cache' }` or `next: { revalidate: n }`.
- **`GET` Route Handlers are not cached by default.**
- The **client Router Cache** `staleTime` for page segments defaults to **0**, so navigating back re-fetches fresh data unless you configure `staleTimes`.

Why it matters: an app upgraded from 14 to 15 can suddenly hit the database on **every render** (previously it was cached). The senior answer is to be **explicit** — set `revalidate`/`force-cache` where you want caching, and use `unstable_cache`/`"use cache"` for non-fetch data.

---

### 3. What is Request Memoization?

Request Memoization is React's built-in deduplication of `fetch` calls **during a single server render**. If multiple components in the same request fetch the same URL with the same options, only **one** actual request goes out; the rest get the memoized result.

```tsx
// Both the layout and the page can call this; only ONE network request happens.
async function getUser(id: string) {
  const res = await fetch(`/api/users/${id}`);
  return res.json();
}
```

Key nuances:
- It's **per-request** and cleared when the request finishes (unlike the Data Cache, which persists across requests).
- It works for `fetch` automatically; for non-`fetch` (e.g. DB queries) you wrap the function in React's `cache()` to get the same dedupe.
- This is why you can fetch the same data in a layout, page, and metadata function without worrying about duplicate calls.

---

### 4. Time-based vs on-demand revalidation — `revalidatePath` vs `revalidateTag`.

Both refresh the **Data Cache** (and dependent Full Route Cache), but trigger differently:

- **Time-based** — set `next: { revalidate: 60 }` on a fetch (or `export const revalidate = 60`). After the window, the next request serves stale data and regenerates in the background (ISR). Good for content that can be slightly stale (product listings, blog).
- **On-demand (tag-based)** — tag your fetches, then purge exactly those entries when data changes:

```ts
// fetch with a tag
await fetch(url, { next: { tags: ["products"] } });

// in a Server Action after a mutation:
"use server";
import { revalidateTag } from "next/cache";
export async function updateProduct(data) {
  await db.product.update(...);
  revalidateTag("products"); // instantly purge only product caches
}
```

- **`revalidatePath("/blog")`** purges everything for a path — broader, simpler.
- **`revalidateTag("products")`** purges by logical tag across many routes — surgical.

Senior framing: for a **high-traffic app** you want time-based revalidation as a safety net *plus* on-demand tag revalidation triggered on mutations, so users see fresh data immediately after a write without hammering the DB on every request.

---

### 5. What are Server Actions and what problems do they solve?

Server Actions are **async functions that run on the server**, called directly from components (including from a `<form action={...}>`), marked with `"use server"`. They let you mutate data **without hand-writing API endpoints**.

```tsx
// app/actions.ts
"use server";
export async function createTodo(formData: FormData) {
  const title = formData.get("title") as string;
  await db.todo.create({ data: { title } });
  revalidatePath("/todos");
}

// a Server Component can render this form — no client JS, no fetch()
<form action={createTodo}>
  <input name="title" />
  <button>Add</button>
</form>
```

What they solve:
- **No boilerplate API routes** for your own UI mutations — no `/api/todos` + client `fetch` + JSON plumbing.
- **Progressive enhancement** — forms work even before JS loads.
- They integrate with **revalidation** (`revalidatePath`/`revalidateTag`) and with React 19 hooks (`useActionState`, `useOptimistic`).

Security note: a Server Action is a callable endpoint, so **validate and authorize inside it** — never trust the input.

---

### 6. How do you handle form state and validation with `useActionState`?

`useActionState` (React 19; **renamed from `useFormState`**, imported from `"react"`) wires a Server Action to a form and gives you back the returned state plus a pending flag — perfect for server-side validation errors.

```tsx
"use client";
import { useActionState } from "react";
import { signup } from "./actions";

const initial = { error: null };

export function SignupForm() {
  const [state, formAction, isPending] = useActionState(signup, initial);
  return (
    <form action={formAction}>
      <input name="email" />
      {state.error && <p role="alert">{state.error}</p>}
      <button disabled={isPending}>{isPending ? "…" : "Sign up"}</button>
    </form>
  );
}
```

```ts
// actions.ts
"use server";
export async function signup(prevState, formData) {
  const email = formData.get("email");
  if (!isValidEmail(email)) return { error: "Invalid email" };
  await createUser(email);
  redirect("/welcome");
}
```

Interview points: the action receives `(previousState, formData)`; you **return** validation state instead of throwing; and `isPending` (third tuple element, new in `useActionState`) drives the disabled/loading UI without a separate `useFormStatus`.

---

### 7. What is `useFormStatus` and when is it useful?

`useFormStatus` (from `react-dom`) reads the **pending state of the nearest parent `<form>`**. It's for building **reusable submit buttons** that show a spinner during submission without the parent form having to pass props down.

```tsx
"use client";
import { useFormStatus } from "react-dom";

export function SubmitButton() {
  const { pending } = useFormStatus();
  return <button disabled={pending}>{pending ? "Saving…" : "Save"}</button>;
}
```

The key constraint interviewers check: `useFormStatus` **must be called inside a component rendered within the `<form>`** — it reads the parent form's status, so it won't work if called in the same component that renders the form. With `useActionState` now exposing `isPending`, you often only need `useFormStatus` for decoupled/shared button components.

---

### 8. Explain streaming with Suspense and how it fixes data waterfalls.

Without streaming, a page waits for **all** its server data before sending any HTML — one slow query blocks the entire page (a waterfall). Streaming lets Next.js send the **HTML shell immediately** and stream slow parts in as they resolve, over the same connection.

```tsx
export default function Page() {
  return (
    <>
      <Header />                 {/* renders instantly */}
      <Suspense fallback={<Skeleton />}>
        <SlowRecommendations />  {/* streams in when ready */}
      </Suspense>
    </>
  );
}
```

How it helps:
- The user gets an **interactive shell + skeleton** right away (better TTFB/FCP), and slow widgets fill in without blocking.
- Multiple independent `<Suspense>` boundaries resolve **in parallel**, so you fix waterfalls by fetching per-component instead of serially.
- `loading.tsx` is just an automatic top-level Suspense boundary for the segment.

Advanced tie-in: this is the foundation of **Partial Prerendering (PPR)** — a static shell with dynamic holes streamed at request time.

---

### 9. Layouts vs Templates — what's the difference?

Both wrap child segments, but they differ in **persistence across navigation**:

- **`layout.tsx`** — **persists** across route changes within its subtree. It does **not** re-render or remount when you navigate between sibling pages; its state (and DOM, scroll) is preserved. Ideal for shared nav/sidebars.
- **`template.tsx`** — creates a **fresh instance on every navigation**. It remounts, resets state, and **re-runs effects** each time you move between routes it wraps.

```
app/
├── layout.tsx     # persistent shell (state kept across navigation)
└── template.tsx   # remounts on every navigation
```

When to reach for a **template**: you need per-navigation side effects (enter/exit animations, logging a page view on every visit, resetting a form/scroll state on route change). Layouts persist; templates reset. If both exist, the layout wraps the template.

---

### 10. How does the client-side Router Cache work, and how do you invalidate it?

The **Router Cache** stores the RSC payloads of routes you've visited or prefetched, **in the browser, for the session**. It's why clicking back or re-navigating feels instant — Next.js reuses the cached payload instead of hitting the server.

Invalidation / control:
- **`router.refresh()`** — refetches the current route's server data and re-renders, clearing the cache for it (keeps client state).
- A **Server Action** with `revalidatePath`/`revalidateTag` also refreshes the router cache for affected routes.
- **`revalidate` / dynamic APIs** influence how long entries stay fresh.
- **Next.js 15** changed the default `staleTime` for page segments to **0**, so navigations re-fetch fresh data by default (you can tune this with `experimental.staleTimes` in `next.config`).

The classic bug: after a mutation, the UI shows stale data because the Router Cache served the old payload — the fix is to `revalidateTag`/`revalidatePath` in the action or call `router.refresh()`.

---

### 11. How do you make a route dynamic vs static? What triggers dynamic rendering?

By default the App Router tries to render routes **statically**. A route becomes **dynamic** (rendered per request) when it uses request-time data or opts out of caching:

- Reading **dynamic APIs**: `cookies()`, `headers()`, `draftMode()`, or `searchParams`.
- An **uncached `fetch`** (default in Next 15) or `fetch(..., { cache: 'no-store' })`.
- Explicit config: `export const dynamic = "force-dynamic"` (or `force-static` to force the other way).
- `export const revalidate = 0`.

```tsx
export const dynamic = "force-dynamic"; // always render at request time
// or
export const revalidate = 3600;         // ISR: regenerate hourly
```

Senior framing: you control the rendering mode through **data access patterns**, not a single flag. Know the escape hatches (`dynamic`, `revalidate`, `fetchCache`, `runtime`) for when the inference isn't what you want.

---

### 12. What are `cookies()`, `headers()`, and `draftMode()` and how do they affect rendering?

These are **server-only functions** (from `next/headers`) for reading request data:

- **`cookies()`** — read/set cookies (auth tokens, session, preferences).
- **`headers()`** — read incoming request headers.
- **`draftMode()`** — toggle draft/preview mode for CMS content.

```tsx
import { cookies } from "next/headers";
export default async function Page() {
  const token = (await cookies()).get("session")?.value; // Next 15: await
  // ...
}
```

Two interview points:
1. Using any of them **opts the route into dynamic rendering** (it can't be static — it depends on the request).
2. In **Next.js 15 they became async** and must be awaited — another common upgrade break. Note: you can only *set* cookies inside a Server Action or Route Handler, not during a normal render.

---

### 13. How do you handle errors and `not-found` in the App Router?

File conventions per segment:

- **`error.tsx`** — a **Client Component** error boundary that catches render/runtime errors in that segment and its children. It receives `error` and a `reset()` function to retry.
- **`not-found.tsx`** — UI shown when you call `notFound()` or hit an unmatched route.
- **`global-error.tsx`** — wraps the **root layout** to catch errors it throws (must render its own `<html>`/`<body>`).

```tsx
// app/dashboard/error.tsx
"use client";
export default function Error({ error, reset }) {
  return (
    <div>
      <p>Something went wrong.</p>
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
}
```

```tsx
// trigger not-found from a server component
import { notFound } from "next/navigation";
if (!post) notFound();
```

Nuance to mention: error boundaries **only catch render errors** in their subtree, not errors in event handlers or Server Actions (handle those by returning error state). Errors bubble to the nearest `error.tsx` up the tree.

---

### 14. How do you share data between Server Components without prop drilling or refetching?

Because Server Components can't use React Context for server data the same way, the idiomatic pattern is to **call the same data function in each place** and rely on **Request Memoization** / React `cache()` to dedupe:

```tsx
import { cache } from "react";
export const getUser = cache(async (id: string) => db.user.findUnique({ where: { id } }));

// Call getUser(id) in the layout, the page, and generateMetadata —
// it executes once per request thanks to cache().
```

So instead of prop-drilling data down or lifting it awkwardly, you **co-locate the fetch where it's needed** and let memoization guarantee a single execution. For truly cross-cutting values you can also use cookies/headers or pass minimal props from a parent Server Component. (React **Context is for Client Components only**.)

---

### 15. How do you do client-side data fetching and caching in Next.js?

Server Components handle initial/SEO data. For **client-driven** data — things that change from user interaction, polling, infinite scroll, optimistic UI — use a Client Component with **TanStack Query** or **SWR**:

```tsx
"use client";
import { useQuery } from "@tanstack/react-query";
const { data } = useQuery({ queryKey: ["cart"], queryFn: fetchCart });
```

Why not just `useEffect` + `fetch`? Because Query/SWR give caching, deduping, background refetch, retries, and pagination for free. A common **hybrid pattern** interviewers like: fetch initial data on the server and **hydrate** TanStack Query with it (`dehydrate`/`HydrationBoundary`) so the client cache starts warm — SSR speed plus client-side interactivity.

---

### 16. What is Middleware and what should (and shouldn't) it do?

Middleware (`middleware.ts` at the project root) runs **before a request is completed**, on the **Edge runtime**, on matched routes. Common uses: **auth checks/redirects, A/B testing, i18n locale routing, rewriting URLs, setting headers/cookies**.

```ts
// middleware.ts
import { NextResponse } from "next/server";
export function middleware(req) {
  const token = req.cookies.get("session");
  if (!token) return NextResponse.redirect(new URL("/login", req.url));
  return NextResponse.next();
}
export const config = { matcher: ["/dashboard/:path*"] }; // scope it tightly
```

What it should **not** do (a senior point):
- **No heavy DB queries or slow work** — it runs on **every matched request** and adds latency to all of them.
- Keep it lightweight (cheap token checks, header/cookie logic), and **restrict scope with a `matcher`** so it doesn't run on static assets and unrelated routes.

(Full performance discussion is in the [advanced](./advanced-questions.md) file.)

---

*Previous: [basic-questions.md](./basic-questions.md) · Next: [advanced-questions.md](./advanced-questions.md)*
