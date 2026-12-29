import styles from "./FilterSidebar.module.css";
import FilterGroup from "./FilterGroup";

function FilterSidebar({
  filters,
  selectedFilters,
  onFilterChange,
  onClearAll,
}) {
  return (
    <aside className={styles.sidebar}>
      <button onClick={onClearAll}>Clear All</button>
      {filters.map((filter) => (
        <div key={filter.id} className={styles.filterSection}>
          <FilterGroup
            filter={filter}
            value={selectedFilters[filter.id]}
            onChange={onFilterChange}
          />
        </div>
      ))}
    </aside>
  );
}

export default FilterSidebar;