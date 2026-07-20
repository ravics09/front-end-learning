# Next.js Interview Preparation

Detailed conceptual Q&A for Next.js, split by difficulty and aimed at **senior-to-lead** roles at product-based companies. Every file starts with an index of its questions. Answers target the **App Router (Next.js 14/15 + React 19)** with real code and version-specific gotchas.

## Files

| Level | File | Focus |
|-------|------|-------|
| Basic | [basic-questions.md](./basic-questions.md) | App Router vs Pages Router, file conventions, routing, RSC vs Client Components, `"use client"`, data fetching, rendering strategies, `<Image>`/`next/font`, Route Handlers, metadata, `loading` vs Suspense |
| Medium | [medium-questions.md](./medium-questions.md) | The four caching layers, Next 15 caching changes, request memoization, `revalidatePath`/`revalidateTag`, Server Actions, `useActionState`/`useFormStatus`, streaming, layouts vs templates, Router Cache, dynamic vs static, `cookies()`/`headers()`, errors/`not-found`, client data fetching, middleware |
| Advanced | [advanced-questions.md](./advanced-questions.md) | Strict RSC/Client architecture, hydration mismatches, layouts vs templates (state), caching paradigms vs HTTP, revalidation strategy, `server-only`/taint APIs, Server Actions (security/optimistic/validation), streaming waterfalls, parallel & intercepted routes, PPR, image/font/script CWV, bundle budgeting, deployment trade-offs, middleware bottlenecks, auth architecture, migration |

## Suggested path

Basic → Medium → Advanced. Practice explaining the **why** and the **trade-offs** out loud — senior interviews reward reasoning and system design over recall.
