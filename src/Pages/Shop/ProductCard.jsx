import styles from "./ProductCard.module.css";

function ProductCard({ product }) {
  return (
    <article className={styles.productCard}>
      <div className={styles.productImageContainer}>
        <img
          src={product.thumbnail}
          alt={product.title}
          className={styles.productImage}
          loading="lazy"
        />
      </div>

      <div className={styles.productDetails}>
        {product.brand && (
          <p className={styles.productBrand}>{product.brand}</p>
        )}

        <h3 className={styles.productName}>{product.title}</h3>
        <p className={styles.productDescription}>{product.description}</p>
        {product.rating && (
          <p className={styles.productRating}>
            <span>{product.rating}</span>{" "}
            {"★".repeat(Math.round(product.rating))} (
            {product.reviews?.length || 0} reviews)
          </p>
        )}

        <div className={styles.priceContainer}>
          <span className={styles.currentPrice}>₹{product.price}</span>

          {product.discountPercentage && (
            <span className={styles.discount}>
              {product.discountPercentage.toFixed(1)}% off
            </span>
          )}
          <p>{product.availabilityStatus}</p>
        </div>

        <button className={styles.addToCartButton}>Add to Cart</button>
      </div>
    </article>
  );
}

export default ProductCard;
