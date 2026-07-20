# 17. Autocomplete / Typeahead

**Problem:** Show matching suggestions as the user types, with keyboard navigation.

**Optimized approach:** **`useDebounce`** to limit requests + **TanStack Query** for fetching, per-term caching, and automatic cancellation of superseded requests.

## Files
- [`api.js`](./api.js) — `fetchSuggestions(term)`.
- [`Autocomplete.jsx`](./Autocomplete.jsx) — debounce + query + keyboard nav.
- Reuses [`../shared/useDebounce`](../shared/useDebounce.js).

## Key points to mention
- The **debounced term** is in the query key, so each term is fetched once and cached; retyping is instant.
- Query **cancels** the previous request when the term changes (forwarded `signal`), avoiding out-of-order results.
- `enabled` skips fetching on empty input; `keepPreviousData` avoids a flash of "no results" while the next request loads.
- Full **keyboard support**: ArrowUp/Down/Enter/Escape, plus `combobox`/`listbox`/`option` ARIA roles.
- Use `onMouseDown` (not `onClick`) to select before the input's blur closes the list.

## Follow-ups
- Click-outside to close; highlight the matched substring; cap the number of suggestions.
