import axios from "axios";

const BASE = "https://jsonplaceholder.typicode.com";
export const PAGE_SIZE = 10;

/**
 * Fetch one page of posts. Returns both the rows and the total count so the
 * component can compute the number of pages. jsonplaceholder returns the
 * total in the `x-total-count` header.
 */
export async function fetchPosts(page, { signal }) {
  const res = await axios.get(`${BASE}/posts`, {
    params: { _page: page, _limit: PAGE_SIZE },
    signal,
  });
  const total = Number(res.headers["x-total-count"]) || 100;
  return { rows: res.data, total };
}
