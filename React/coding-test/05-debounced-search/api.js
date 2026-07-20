import axios from "axios";

const BASE = "https://jsonplaceholder.typicode.com";

/**
 * Server-side search. The `signal` from TanStack Query is forwarded to axios
 * so that when the debounced term changes, the previous in-flight request is
 * cancelled automatically — eliminating race conditions where a slow earlier
 * response arrives after a newer one.
 */
export async function searchUsers(term, { signal }) {
  const { data } = await axios.get(`${BASE}/users`, {
    params: { username_like: term },
    signal,
  });
  return data;
}
