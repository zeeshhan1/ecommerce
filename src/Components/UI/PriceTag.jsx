import styles from "./PriceTag.module.css";
function PriceTag({ discountPercentage, price }) {
  const priceInPaise = Math.round(price * 100);
  const originalPriceInPaise = priceInPaise;

  const hasDiscount = discountPercentage > 0 && discountPercentage < 100;

  const discountedPriceInPaise = Math.round(
    originalPriceInPaise * ((100 - discountPercentage) / 100),
  );

  const currencyFormatter = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  });

  const formattedOriginalPrice = currencyFormatter.format(
    originalPriceInPaise / 100,
  );

  const formattedDiscountedPrice = currencyFormatter.format(
    discountedPriceInPaise / 100,
  );

  const formattedDiscountPercentage = discountPercentage.toFixed(2);

  return (
    <div className={styles.priceTag}>
      <span className={styles.price}>{formattedDiscountedPrice}</span>

      {hasDiscount && (
        <>
          <del className={styles.originalPrice}>{formattedOriginalPrice}</del>
          <span className={styles.discount}>{formattedDiscountPercentage}% off</span>
        </>
      )}
    </div>
  );
}

export default PriceTag;
