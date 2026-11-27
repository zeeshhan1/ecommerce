import styles from "./ProductListing.module.css";
import ProductCard from "./ProductCard";

function ProductListing({ currentProducts, isLoading, isError, error }) {
  if (isLoading) return <p>Loading products....</p>;
  if (isError) return <p>{error.message}</p>;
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
