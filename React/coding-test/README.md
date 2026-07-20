# React Coding Test / Machine-Coding Round

The machine-coding challenges most frequently asked in React interviews — each in **its own folder** with a runnable solution and a focused explanation. Solutions follow current best practices:

- **Server state → [TanStack Query](https://tanstack.com/query)** (`useQuery` / `useInfiniteQuery`): caching, deduping, retries, background refetch, request cancellation, pagination/infinite helpers.
- **`useDebounce`** for search-as-you-type, so we don't fire a request per keystroke.
- **Global client state → [Redux Toolkit](https://redux-toolkit.js.org/)** (`createSlice`): the shopping cart and toast queue.
- **Forms → [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/)**: uncontrolled inputs (fewer re-renders) with declarative schema validation.
- **Local UI state → `useState`/`useReducer`** for everything else.

> Shared setup (providers, query client, store, debounce hook) lives in **[`shared/`](./shared)** — import it instead of copy-pasting boilerplate.

---

## Setup

```bash
npm install @tanstack/react-query @tanstack/react-query-devtools \
  @reduxjs/toolkit react-redux \
  react-hook-form zod @hookform/resolvers axios
```

Wrap the app once (see [`shared/AppProviders.jsx`](./shared/AppProviders.jsx)):

```jsx
import { AppProviders } from "./coding-test/shared/AppProviders";
createRoot(root).render(<AppProviders><App /></AppProviders>);
```

---

## Index

### Data fetching — TanStack Query
| # | Challenge | Technique |
|---|-----------|-----------|
| 03 | [Fetch Users](./03-fetch-users) | `useQuery`, loading/error/empty |
| 04 | [User Search Bar](./04-user-search) | `useQuery` + derived client-side filter |
| 05 | [Debounced + Cancelable Search](./05-debounced-search) | `useDebounce` + `useQuery` (auto-cancel) |
| 06 | [Sort Users (Asc/Desc)](./06-sort-users) | `useQuery` + `useMemo` sort |
| 10 | [Pagination](./10-pagination) | `useQuery` + `keepPreviousData` |
| 11 | [Infinite Scroll Gallery](./11-infinite-scroll-gallery) | `useInfiniteQuery` + IntersectionObserver + lazy images |
| 17 | [Autocomplete / Typeahead](./17-autocomplete) | `useDebounce` + `useQuery` + keyboard nav |
| 21 | [`useFetch` vs TanStack Query](./21-usefetch-vs-tanstack-query) | why not to hand-roll fetching |

### Global client state — Redux Toolkit
| # | Challenge | Technique |
|---|-----------|-----------|
| 09 | [Shopping Cart](./09-shopping-cart) | `createSlice`, memoised selectors |
| 22 | [Toast Notifications](./22-toast-notifications) | slice + queue + auto-dismiss timers |

### Forms
| # | Challenge | Technique |
|---|-----------|-----------|
| 07 | [Registration Form + Validation](./07-registration-form) | React Hook Form + Zod |

### State / Context
| # | Challenge | Technique |
|---|-----------|-----------|
| 08 | [Theme Switcher](./08-theme-switcher) | Context API + `useTheme` hook |

### Local UI state
| # | Challenge | Technique |
|---|-----------|-----------|
| 01 | [To-Do List](./01-todo-list) | `useReducer`, immutable updates |
| 02 | [Stopwatch](./02-stopwatch) | timers + refs + cleanup |
| 12 | [Counter](./12-counter) | functional updates, clamping |
| 13 | [Accordion / FAQ](./13-accordion) | Set state, single/multi open |
| 14 | [Tabs](./14-tabs) | active id, derived panel, ARIA |
| 15 | [Modal (Portal)](./15-modal) | portal, ESC/overlay close, scroll lock |
| 16 | [Star Rating](./16-star-rating) | hover vs selected state |
| 18 | [OTP Input](./18-otp-input) | refs array, focus, paste |
| 19 | [Tic-Tac-Toe](./19-tic-tac-toe) | derived winner, immutability |
| 20 | [Progress Bar (multi-step + auto)](./20-progress-bar) | steps, percentage, cleanup |
| 23 | [Nested Comments](./23-nested-comments) | recursion, recursive immutable update |
| 24 | [Image Carousel](./24-carousel) | modulo index, autoplay + cleanup |

---

## What interviewers actually score

- **Clarify first** — data shape, edge cases, constraints, before coding.
- **Pick the right tool** — server state vs global client state vs local state (see the split above). Reaching for Redux to store server data, or hand-rolling fetch caching, is a red flag.
- **Design state deliberately** — one source of truth; derive the rest during render.
- **Immutability** — never mutate arrays/objects in state.
- **Handle the unhappy path** — loading, error, empty, disabled, boundaries.
- **Clean up** — clear timers, abort/cancel requests, remove listeners.
- **Accessibility** — real buttons, labels, keyboard support.
- **Narrate trade-offs** — the reasoning is graded as much as the code.
