import styles from "./ProductListing.module.css";
import ProductCard from "./ProductCard";
import EmptyState from "../../Components/UI/EmptyState.jsx";
import ErrorState from "../../Components/UI/ErrorState.jsx";
import ProductGridSkeleton from "../../Components/UI/Skeletons/ProductGridSkeleton.jsx";

function ProductListing({ productData, currentProducts, isLoading, isError }) {
  return (
    <div className={styles.ProductListing}>
      {isLoading ? (
        <ProductGridSkeleton />
      ) : isError ? (
        <ErrorState />
      ) : productData.length === 0 ? (
        <EmptyState />
      ) : (
        <div className={styles.productGrid}>
          {currentProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
export default ProductListing;
