function normalizeProduct(rawProduct) {
  const normalizedProduct = {
    id: `api-${rawProduct.id}`,
    title: rawProduct.title,
    category: rawProduct.category,
    price: rawProduct.price,
    discountPercentage: rawProduct.discountPercentage,
    rating: rawProduct.rating,
    condition: null,
    ourBrand: null,
    featured: false,
    reviews: rawProduct.reviews?.length ?? 0,
    brand: rawProduct.brand,
    tags: rawProduct.tags,
    description: rawProduct.description,
    thumbnail: rawProduct.thumbnail,
    availabilityStatus: rawProduct.availabilityStatus,
  };

  return normalizedProduct;
}

export default normalizeProduct;
