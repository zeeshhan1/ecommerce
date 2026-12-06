import ProductCardSkeleton from "./ProductCardSkeleton.jsx";
import styles from "./ProductGridSkeleton.module.css";
function ProductGridSkeleton() {
  return (
    <div className={styles.productGrid}>
      {Array.from({ length: 8 }).map((_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}
export default ProductGridSkeleton;
