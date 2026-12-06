import Skeleton from "./Skeleton.jsx";
import styles from "./ProductCardSkeleton.module.css";
function ProductCardSkeleton() {
  return (
    <div className={styles.productCard}>
      <div className={styles.productImageContainer}>
        <Skeleton width="100%" height="100%" />
      </div>
      <div className={styles.productDetails}>
        <Skeleton className={styles.productBrand} height="12px" width="20%" />
        <Skeleton className={styles.productName} height="28px" width="85%" />
        <Skeleton
          className={styles.productDescription}
          height="16px"
          width="100%"
        />
        <div className={styles.productRating}>
          <Skeleton className={styles.ratingValue} height="20px" width="50%" />
        </div>
        <div className={styles.priceContainer}>
          <Skeleton className={styles.priceTag} width="75%" height="22px" />
          {/* <Skeleton
            className={styles.availabilityStatus}
            width="25%"
            height="14px"
          /> */}
        </div>

        <div className={styles.ctaBtnLayout}>
          <Skeleton
            className={styles.addToCartButton}
            width="100%"
            height="30px"
          />
        </div>
      </div>
    </div>
  );
}
export default ProductCardSkeleton;
