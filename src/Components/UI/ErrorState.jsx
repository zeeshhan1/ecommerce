import styles from "./ErrorState.module.css";
import { AlertCircle } from "lucide-react";

function ErrorState({ title, onRetry, message, canRetry }) {
  return (
    <div className={styles.errorStateLayout}>
      <AlertCircle size={32} strokeWidth={1.8} className={styles.errorIcon} />
      <h2 className={styles.errorTitle}>
        {title || "Unable to load products"}
      </h2>
      <p className={styles.errorMessage}>
        {message ||
          "Something went wrong while loading products. Please try again."}
      </p>
      {canRetry && (
        <button className={styles.tryAgainBtn} onClick={onRetry}>
          Try Again
        </button>
      )}
    </div>
  );
}
export default ErrorState;
