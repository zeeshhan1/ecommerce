import styles from "./ErrorState.module.css";

function ErrorState() {
  return (
    <div className={styles.errorStateLayout}>
      <h2>Unable to load products</h2>
      <p>Something went wrong while loading products. Please try again.</p>
      <button>Try Again</button>
    </div>
  );
}
export default ErrorState;
