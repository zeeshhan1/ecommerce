import { NetworkError, HttpError } from "../errors/AppError.js";
import normalizeProduct from "../utils/normalizationProduct.js";

const BASE_URL = "https://dummyjson.com";

export async function getProducts() {
  try {
    const response = await fetch(`${BASE_URL}/products?limit=194`);
    if (!response.ok) {
      throw new HttpError("failed to fetch products.", response.status);
    }
    const data = await response.json();
    return data.products.map(normalizeProduct);
  } catch (error) {
    if (error instanceof TypeError) {
      throw new NetworkError("Unable to connect to the server.", {
        cause: error,
      });
    }

    throw error;
  }
}
