# Front-End Learning

A structured, interview-focused knowledge base for front-end development. Each topic folder contains two files:

- **`interview-preparation.md`** — Detailed questions and answers from basic to advanced, indexed by difficulty (Basic / Medium / Advanced), written in a natural tone so they're easy to explain in a real interview. Code examples included where helpful.
- **`rapid-fire.md`** — Compact, one-line facts for quick last-minute revision.

## Topics

| Topic | Interview Prep | Rapid Fire | Status |
|-------|:--------------:|:----------:|--------|
| [HTML](./html) | [Link](./html/interview-preparation.md) | [Link](./html/rapid-fire.md) | Available |
| [CSS](./css) | [Link](./css/interview-preparation.md) | [Link](./css/rapid-fire.md) | Available |
| [React](./React) | [Link](./React/interview-preparation) | [Link](./React/rapid-fire-round) | Available |
| [Next.js](./nextjs) | [Link](./nextjs/interview-preparation) | [Link](./nextjs/rapid-fire) | Available |
| [State Management](./state-management) | — | — | Coming soon |

### React section layout

The React topic is organized into sub-folders rather than single files:

- **[interview-preparation/](./React/interview-preparation)** — Q&A split by difficulty: [basic](./React/interview-preparation/basic-questions.md), [medium](./React/interview-preparation/medium-questions.md), [advanced](./React/interview-preparation/advanced-questions.md).
- **[coding-test/](./React/coding-test)** — 24 machine-coding challenges, **each in its own folder** with runnable, production-standard solution files. Data fetching uses **TanStack Query** (caching, cancellation, pagination, infinite scroll), search uses a **debounce** hook, global state (cart, toasts) uses **Redux Toolkit**, and forms use **React Hook Form + Zod**. Shared setup lives in [`coding-test/shared/`](./React/coding-test/shared).
- **[rapid-fire-round/](./React/rapid-fire-round)** — quick one-line concepts grouped by topic for last-minute revision.

### Next.js section layout

The Next.js topic (App Router, Next.js 14/15 + React 19, **senior-to-lead** depth) is organized into sub-folders:

- **[interview-preparation/](./nextjs/interview-preparation)** — senior-to-lead Q&A split by difficulty: [basic](./nextjs/interview-preparation/basic-questions.md), [medium](./nextjs/interview-preparation/medium-questions.md), [advanced](./nextjs/interview-preparation/advanced-questions.md) — covering RSC/hydration, the four caching layers, revalidation, `server-only`/taint security, Server Actions, streaming, parallel/intercepted routes, PPR, Core Web Vitals, deployment, and middleware.
- **[rapid-fire/](./nextjs/rapid-fire)** — quick one-line concepts for last-minute revision.
- **[cheatsheet/](./nextjs/cheatsheet)** — condensed reference of file conventions, route config, APIs, directives, and copy-paste patterns.
- **projects/** — hands-on build exercises *(coming soon)*.

## How to use this repo

1. Start with `interview-preparation.md` for a topic and read the answers in your own words.
2. The day before an interview, run through `rapid-fire.md` for fast recall.
3. Focus on the *why* behind each answer — interviewers care about understanding, not memorization.

## Repository structure

```
front-end-learning/
├── html/
├── css/
├── React/
├── nextjs/
└── state-management/
```

---

Maintained by **Ravi Sharma**.
