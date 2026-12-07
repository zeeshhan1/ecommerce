import styles from "./ErrorState.module.css";
import { AlertCircle } from "lucide-react";

function ErrorState() {
  return (
    <div className={styles.errorStateLayout}>
      <AlertCircle size={32} strokeWidth={1.8} className={styles.errorIcon} />
      <h2 className={styles.errorTitle}>Unable to load products</h2>
      <p className={styles.errorMessage}>
        Something went wrong while loading products. Please try again.
      </p>
      <button className={styles.tryAgainBtn}>Try Again</button>
    </div>
  );
}
export default ErrorState;
