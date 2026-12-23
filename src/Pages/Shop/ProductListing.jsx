import styles from "./ProductListing.module.css";
import ProductCard from "./ProductCard";
import EmptyState from "../../Components/UI/EmptyState.jsx";
import ErrorState from "../../Components/UI/ErrorState.jsx";
import ProductGridSkeleton from "../../Components/UI/Skeletons/ProductGridSkeleton.jsx";
import { NetworkError, HttpError } from "../../errors/AppError.js";

function ProductListing({
  productData,
  currentProducts,
  isLoading,
  isError,
  error,
  onRetry,
}) {
  let errorMessage;
  let errorTitle;

  if (error instanceof NetworkError) {
    errorTitle = "Connection error";
    errorMessage =
      "Unable to connect to the server. Please check your connection and try again";
  } else if (error instanceof HttpError) {
    if (error.status >= 500) {
      errorTitle = "Server Error";
      errorMessage =
        "We're having trouble loading products. Please try again later";
    } else if (error.status === 404) {
      errorTitle = "Products not found";
      errorMessage = "The requested product resource could not be found";
    } else {
      errorTitle = "unable to load products";
      errorMessage = "we couldn't load products. Please try again later.";
    }
  } else {
    errorMessage = "something went wrong. Please try again.";
  }
  const canRetry =
    error instanceof NetworkError ||
    (error instanceof HttpError && error.status >= 500) ||
    !(error instanceof HttpError);

  return (
    <div className={styles.ProductListing}>
      {isLoading ? (
        <ProductGridSkeleton />
      ) : isError ? (
        <div className={styles.errorStateContainer}>
          <ErrorState
            title={errorTitle}
            onRetry={onRetry}
            message={errorMessage}
            canRetry={canRetry}
          />
        </div>
      ) : productData.length === 0 ? (
        <EmptyState onRetry />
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
