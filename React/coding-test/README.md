# React Coding Test / Machine-Coding Round

A curated set of the machine-coding challenges most frequently asked in React interviews (Swiggy, Razorpay, Paytm, Freshworks, and many startups), each with a complete, working solution and an explanation of the concepts it tests.

> **How machine-coding rounds are scored:** interviewers care less about pixel-perfect UI and more about how you break down requirements, design state, handle events, cover **edge cases**, and keep code readable. Budget your time: clarify → plan state → build the happy path → handle edge cases → quick polish.

Each solution is written as a self-contained React function component using hooks. Copy it into a component file and it runs.

---

## Index

### Core (the classics)

| # | Challenge | Concepts tested |
|---|-----------|-----------------|
| 1 | [To-Do List](./01-todo-list.md) | Lists, add/remove, immutable updates, keys |
| 2 | [Stopwatch](./02-stopwatch.md) | `setInterval`, refs, cleanup, timers |
| 3 | [Fetch Users (axios)](./03-fetch-users-axios.md) | Data fetching, loading/error states |
| 4 | [User Search Bar](./04-user-search.md) | Derived state, filtering, controlled input |
| 5 | [Debounced + Cancelable Search](./05-debounced-cancelable-search.md) | Debounce, `AbortController`, custom hook |
| 6 | [Sort Users (Asc/Desc)](./06-sort-users.md) | Sorting, derived state, `useMemo` |
| 7 | [Registration Form + Validation](./07-registration-form.md) | Controlled forms, validation, error UX |
| 8 | [Theme Switcher (Context API)](./08-theme-context.md) | Context, provider, custom hook |
| 9 | [Shopping Cart](./09-shopping-cart.md) | `useReducer`, derived totals, quantity logic |
| 10 | [Pagination](./10-pagination.md) | Paged fetching, page state, controls |
| 11 | [Infinite Scroll Gallery + Lazy Load](./11-infinite-scroll-gallery.md) | IntersectionObserver, lazy images |

### Extended (also commonly asked)

| # | Challenge | Concepts tested |
|---|-----------|-----------------|
| 12 | [Counter](./12-counter.md) | State basics, functional updates |
| 13 | [Accordion / FAQ](./13-accordion.md) | Single vs multi open, conditional render |
| 14 | [Tabs](./14-tabs.md) | Active state, ARIA, composition |
| 15 | [Modal (Portal)](./15-modal.md) | Portals, focus, ESC/overlay close |
| 16 | [Star Rating](./16-star-rating.md) | Hover state, controlled value |
| 17 | [Autocomplete / Typeahead](./17-autocomplete.md) | Debounce, keyboard nav, suggestions |
| 18 | [OTP Input](./18-otp-input.md) | Refs array, focus management, paste |
| 19 | [Tic-Tac-Toe](./19-tic-tac-toe.md) | Derived winner logic, immutability |
| 20 | [Progress Bar (multi-step)](./20-progress-bar.md) | Steps, percentage, transitions |
| 21 | [useFetch Custom Hook](./21-use-fetch-hook.md) | Reusable data fetching, abort |
| 22 | [Toast Notifications](./22-toast-notifications.md) | Context, queue, auto-dismiss timers |
| 23 | [Nested Comments](./23-nested-comments.md) | Recursion, tree rendering |
| 24 | [Image Carousel](./24-carousel.md) | Index state, autoplay, wrap-around |

---

## General tips that impress interviewers

- **Clarify first.** Ask about data shape, edge cases, and constraints before coding.
- **Design state deliberately.** Keep a single source of truth; derive everything else during render instead of duplicating in state.
- **Immutability always.** Never mutate arrays/objects in state — spread into new ones.
- **Handle the unhappy path.** Loading, error, empty, and disabled states are where points are won.
- **Clean up.** Clear timers, abort requests, and remove listeners in `useEffect` cleanup.
- **Accessibility is a differentiator.** Use real buttons, labels, and keyboard support.
- **Talk while you code.** Narrate your trade-offs; the reasoning is being graded.
