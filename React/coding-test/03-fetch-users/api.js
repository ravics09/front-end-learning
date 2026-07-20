import axios from "axios";

const BASE = "https://jsonplaceholder.typicode.com";

/**
 * Fetch all users. TanStack Query passes an AbortSignal through the query
 * function context; forwarding it to axios lets Query cancel the request
 * automatically when the query is no longer needed.
 */
export async function fetchUsers({ signal }) {
  const { data } = await axios.get(`${BASE}/users`, { signal });
  return data;
}
