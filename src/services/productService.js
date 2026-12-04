const BASE_URL = "https://dummyjson.com";
import normalizeProduct from "../utils/normalizationProduct.js";

export async function getProducts() {
  const response = await fetch(`${BASE_URL}/products?limit=194`);

  if (!response.ok) {
    throw new Error("failed to fetch products.");
  }
  const data = await response.json();
  return data.products.map(normalizeProduct);
}
