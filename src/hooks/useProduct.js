import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/productService.js";
import { HttpError, NetworkError } from "../errors/AppError.js";

export function useProducts() {
  // hook for fetching and managing its loading state, errors, caching automatically
  return useQuery({
    // identifier for a collection of data
    queryKey: ["products"],
    queryFn: getProducts,

    retry: (failureCount, error) => {
      if (failureCount >= 2) return false;

      if (error instanceof NetworkError) return true;

      if (error instanceof HttpError) {
        return error.status >= 500;
      }
      return false;
    },
  });
}
