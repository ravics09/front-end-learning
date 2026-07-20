import { QueryClient } from "@tanstack/react-query";

/**
 * A single shared QueryClient for the whole app.
 *
 * Sensible defaults for an interview / demo:
 * - staleTime: data is considered fresh for 60s, so re-mounting a component
 *   or refocusing the window won't immediately refetch.
 * - gcTime: unused/inactive cache entries are garbage-collected after 5 min.
 * - retry: retry failed requests twice before surfacing an error.
 * - refetchOnWindowFocus: disabled to keep demos predictable (enable in prod
 *   where background freshness matters).
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      gcTime: 5 * 60_000,
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});
