import axios from "axios";

export const PAGE_SIZE = 12;

/**
 * Fetch one page of images from picsum.photos.
 * Returns the list plus the current page so the infinite query can compute
 * the next page param.
 */
export async function fetchImages(page, { signal }) {
  const { data } = await axios.get("https://picsum.photos/v2/list", {
    params: { page, limit: PAGE_SIZE },
    signal,
  });
  return { images: data, page };
}
