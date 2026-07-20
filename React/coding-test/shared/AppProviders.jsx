import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Provider as ReduxProvider } from "react-redux";
import { queryClient } from "./queryClient";
import { store } from "./store";

/**
 * Wrap the app root once with the providers the challenges rely on:
 * - QueryClientProvider  -> enables TanStack Query hooks (useQuery, etc.)
 * - ReduxProvider        -> enables Redux Toolkit hooks (useSelector/dispatch)
 *
 * Data-fetching challenges assume QueryClientProvider is present.
 * Redux challenges (shopping cart, toasts) assume ReduxProvider is present.
 *
 * Example (src/main.jsx):
 *   createRoot(document.getElementById("root")).render(
 *     <AppProviders><App /></AppProviders>
 *   );
 */
export function AppProviders({ children }) {
  return (
    <ReduxProvider store={store}>
      <QueryClientProvider client={queryClient}>
        {children}
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </ReduxProvider>
  );
}
