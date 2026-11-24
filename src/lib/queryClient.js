import { QueryClient } from "@tanstack/react-query";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      // duration of fresh data
      staleTime: 60 * 1000,
      //   duration of inactive cached data
      gcTime: 5 * 60 * 1000,
      //   request again 1 time if failed initially
      retry: 1,
    },
  },
});
