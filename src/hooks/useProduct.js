import { useQuery } from "@tanstack/react-query";
import { getProducts } from "../services/productService.js";

export function useProducts() {
  // hook for fetching and managing its loading state, errors, caching automatically
  return useQuery({
    // identifier for a collection of data
    queryKey: ["products"],
    queryFn: getProducts,
  });
}
