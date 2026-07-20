import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchImages, PAGE_SIZE } from "./api";
import { useIntersectionObserver } from "./useIntersectionObserver";

export default function InfiniteGallery() {
  const {
    data,
    isPending,
    isError,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ["images"],
    queryFn: ({ pageParam, signal }) => fetchImages(pageParam, { signal }),
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      // If the last page came back full, there's probably another page.
      lastPage.images.length === PAGE_SIZE ? lastPage.page + 1 : undefined,
  });

  // Load the next page when the sentinel enters view — but only when there
  // is a next page and we aren't already fetching one.
  const sentinelRef = useIntersectionObserver(
    fetchNextPage,
    hasNextPage && !isFetchingNextPage
  );

  if (isPending) return <p>Loading gallery…</p>;
  if (isError) return <p role="alert">Failed to load images.</p>;

  const images = data.pages.flatMap((p) => p.images);

  return (
    <div>
      <div className="gallery" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
        {images.map((img) => (
          <img
            key={img.id}
            src={`https://picsum.photos/id/${img.id}/300/200`}
            alt={`by ${img.author}`}
            loading="lazy"      // native lazy loading for offscreen images
            width={300}
            height={200}
          />
        ))}
      </div>

      {/* Sentinel: observed to trigger the next page */}
      <div ref={sentinelRef} style={{ height: 1 }} />

      {isFetchingNextPage && <p>Loading more…</p>}
      {!hasNextPage && <p>You've reached the end.</p>}
    </div>
  );
}
