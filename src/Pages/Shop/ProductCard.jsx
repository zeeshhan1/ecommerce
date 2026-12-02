import styles from "./ProductCard.module.css";
import Star from "../../Components/UI/StarRating.jsx";
import PriceTag from "../../Components/UI/PriceTag.jsx";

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
        {product.rating !== null && (
          <div className={styles.productRating}>
            <span className={styles.ratingValue}>{product.rating}</span>
            <div
              className={styles.ratingStars}
              aria-label={`Rated ${product.rating} out of 5`}
            >
              {[1, 2, 3, 4, 5].map((star) => (
                // Is the current star's position within the product's rating?
                <Star key={star} filled={star <= product.rating} />
              ))}
            </div>
            <span className={styles.reviewCount}>
              ({product.reviews?.length || 0})
            </span>
          </div>
        )}

        <div className={styles.priceContainer}>
          <PriceTag
            price={product.price}
            discountPercentage={product.discountPercentage}
          />
          <p>{product.availabilityStatus}</p>
        </div>

        <button className={styles.addToCartButton}>Add to Cart</button>
      </div>
    </article>
  );
}

export default ProductCard;
