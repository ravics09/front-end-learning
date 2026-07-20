import axios from "axios";

const BASE = "https://jsonplaceholder.typicode.com";

/**
 * Server-side suggestions. `signal` is forwarded so TanStack Query cancels
 * superseded requests as the debounced term changes.
 */
export async function fetchSuggestions(term, { signal }) {
  const { data } = await axios.get(`${BASE}/users`, {
    params: { username_like: term },
    signal,
  });
  return data.map((u) => u.username);
}
