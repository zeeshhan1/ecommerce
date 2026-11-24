import { useParams } from "react-router-dom";
import styles from "./Shop.module.css";
import FilterSidebar from "./FilterSidebar.jsx";
import ShopToolBar from "./ShopToolBar.jsx";
import ProductListing from "./ProductListing.jsx";
import sidebarData from "../../data/sidebar.js";
import { useState } from "react";
import Pagination from "../../Components/UI/Pagination.jsx";
import { useProducts } from "../../hooks/useProduct.js";
import API_CATEGORY_MAP from "../../data/apiCategoryMap.js";

function ShopRoute() {
  const { categorySlug } = useParams();

  return <Shop key={categorySlug} />;
}

function Shop() {
  const { categorySlug } = useParams();
  const data = sidebarData[categorySlug];
  const { data: products = [], isLoading, isError, error } = useProducts();
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);

  if (isLoading) return <p>Loading products....</p>;
  if (isError) return <p>{error.message}</p>;

  const apiCategories = API_CATEGORY_MAP[categorySlug] || [];

  const productData = products.filter((product) =>
    apiCategories.includes(product.category),
  );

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

  const sortedProducts = sortProducts(productData, sortBy);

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
  console.log("First product:", currentProducts[0]);
  return (
    <>
      <ShopToolBar sortBy={sortBy} setSortBy={handleSortChange} />
      <div className={styles.shopContent}>
        <FilterSidebar data={data} />
        <ProductListing currentProducts={currentProducts} />
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </>
  );
}

export default ShopRoute;
