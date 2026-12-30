import { useParams } from "react-router-dom";
import styles from "./Shop.module.css";
import FilterSidebar from "./FilterSidebar.jsx";
import ShopToolBar from "./ShopToolBar.jsx";
import ProductListing from "./ProductListing.jsx";
import { useState } from "react";
import Pagination from "../../Components/UI/Pagination.jsx";
import { useProducts } from "../../hooks/useProduct.js";
import API_CATEGORY_MAP from "../../data/apiCategoryMap.js";
import { products as mockProducts } from "../../data/products.js";
import { filterConfig } from "../../data/filterConfig.js";

const initialFilters = {
  price: { min: "", max: "" },
  brand: [],
  rating: [],
  discount: [],
  availability: [],
};

function ShopRoute() {
  const { categorySlug } = useParams();

  return <Shop key={categorySlug} />;
}

function Shop() {
  const { categorySlug } = useParams();
  const isValidCategory = categorySlug in API_CATEGORY_MAP;
  const { data, isLoading, isError, error, refetch } = useProducts();
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedFilters, setSelectedFilters] = useState(initialFilters);

  const handleClearAllFilters = () => {
    setSelectedFilters(initialFilters);
    setCurrentPage(1);
  };

  // category slug validity with api category map
  if (!isValidCategory) {
    return <h2>Category Not found</h2>;
  }
  const apiProducts = data ?? [];
  const allProducts = [...mockProducts, ...apiProducts];
  const mockCategoryMap = {
    "sports-fitness": "Sports-Fitness",
    "books-stationery": "Books-Stationery",
  };

  const mockCategory = mockCategoryMap[categorySlug];
  const apiCategories = API_CATEGORY_MAP[categorySlug] || [];
  const productData = allProducts.filter(
    (product) =>
      apiCategories.includes(product.category) ||
      product.category === mockCategory,
  );

  const prices = productData.map((product) => product.price);
  const minPrice = prices.length ? Math.min(...prices) : 0;
  const maxPrice = prices.length ? Math.max(...prices) : 0;

  // extracting brands from products
  const brands = [
    ...new Set(productData.map((product) => product.brand).filter(Boolean)),
  ].sort();

  // formatting brand options
  const brandOptions = brands.map((brand) => ({
    label: brand,
    value: brand,
  }));

  // Go through each filter configuration, find the brand filter, copy its existing properties, and assign the dynamically generated brand options to it.
  const resolvedFilters = filterConfig.map((filter) => {
    if (filter.id === "brand") {
      return {
        // copy the existing filter properties
        ...filter,
        options: brandOptions,
      };
    }

    if (filter.id === "price") {
      return {
        ...filter,
        min: minPrice,
        max: maxPrice,
      };
    }

    return filter;
  });
  const handleFilterChange = (filterId, newValue) => {
    setSelectedFilters((prevFilters) => ({
      ...prevFilters,
      [filterId]: newValue,
    }));
    setCurrentPage(1);
  };

  /* `filteredProducts` creates a new list containing only the products 
      that satisfy the user's selected brand and price limits.*/
  const filteredProducts = productData.filter((product) => {
    const matchBrand =
      selectedFilters.brand.length === 0 ||
      selectedFilters.brand.includes(product.brand);

    const { min, max } = selectedFilters.price;

    const matchesMinPrice = min === "" || product.price >= Number(min);
    const matchesMaxPrice = max === "" || product.price <= Number(max);

    const matchesRating =
      selectedFilters.rating.length === 0 ||
      product.rating >= Number(selectedFilters.rating[0]);

    const matchesDiscount =
      selectedFilters.discount.length === 0 ||
      product.discountPercentage >= Number(selectedFilters.discount[0]);

    const matchesAvailability =
      selectedFilters.availability.length === 0 ||
      selectedFilters.availability.includes(product.availabilityStatus);

    return (
      matchBrand &&
      matchesMinPrice &&
      matchesMaxPrice &&
      matchesRating &&
      matchesDiscount &&
      matchesAvailability
    );
  });

  // sorting logic
  const sortProducts = (products, sortBy) => {
    switch (sortBy) {
      case "featured":
        return [...products].sort(
          (a, b) => Number(b.featured) - Number(a.featured),
        );
      case "low-high":
        return [...products].sort((a, b) => a.price - b.price);
      case "high-low":
        return [...products].sort((a, b) => b.price - a.price);
      case "avg":
        return [...products].sort((a, b) => b.rating - a.rating);
      default:
        return products;
    }
  };

  const sortedProducts = sortProducts(filteredProducts, sortBy);

  const handleSortChange = (value) => {
    setSortBy(value);
    setCurrentPage(1);
  };

  // pagination logic
  const productsPerPage = 8;
  const totalPages = Math.ceil(sortedProducts.length / productsPerPage);

  const startIndex = (currentPage - 1) * productsPerPage;
  const endIndex = startIndex + productsPerPage;

  const currentProducts = sortedProducts.slice(startIndex, endIndex);

  return (
    <div className={styles.ShopPage}>
      <ShopToolBar sortBy={sortBy} setSortBy={handleSortChange} />

      <div className={styles.shopContent}>
        <FilterSidebar
          filters={resolvedFilters}
          selectedFilters={selectedFilters}
          onFilterChange={handleFilterChange}
          onClearAll={handleClearAllFilters}
        />

        <div className={styles.ProductArea}>
          <h3>Results</h3>
          <p>
            Check each product page for other buying options. Price and other
            details may vary based on product size and color.
          </p>
          <ProductListing
            currentProducts={currentProducts}
            isLoading={isLoading}
            isError={isError}
            error={error}
            productData={productData}
            onRetry={refetch}
          />
        </div>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
}

export default ShopRoute;
