import styles from "./ProductListing.module.css";
import ProductCard from "./ProductCard";
import EmptyState from "../../Components/UI/EmptyState.jsx";
import ErrorState from "../../Components/UI/ErrorState.jsx";
function ProductListing({
  productData,
  currentProducts,
  isLoading,
  isError,
}) {
  if (isLoading) return <p>Loading products....</p>;
  if (isError) {
    return <ErrorState />;
  }
  if (productData.length === 0) {
    return <EmptyState />;
  }
  return (
    <div className={styles.ProductListing}>
      <div className={styles.productGrid}>
        {currentProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
export default ProductListing;
