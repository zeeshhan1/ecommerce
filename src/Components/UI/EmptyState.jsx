import styles from "./EmptyState.module.css";

function EmptyState() {
  return (
    <div className={styles.emptyStateLayout}>
      <h2>No products found</h2>
      <p>
        there are currently no products available in this category. please
        explore other categories
      </p>
      <button>Explore products</button>
    </div>
  );
}
export default EmptyState;
