import styles from "./ProductListing.module.css";
import ProductCard from "./ProductCard";
import EmptyState from "../../Components/UI/EmptyState.jsx";
import ErrorState from "../../Components/UI/ErrorState.jsx";
import ProductGridSkeleton from "../../Components/UI/Skeletons/ProductGridSkeleton.jsx";

function ProductListing({ productData, currentProducts, isLoading, isError }) {
  if (isLoading) return <ProductGridSkeleton />;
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
