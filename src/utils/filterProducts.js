export function filterProducts(products, filters, selectedFilters) {
  return products.filter((product) => {
    return filters.every((filter) => {
      const selectedValue = selectedFilters[filter.id];

      if (filter.match === "exact") {
        return (
          selectedValue.length === 0 ||
          selectedValue.includes(product[filter.field])
        );
      }

      if (filter.match === "minimum") {
        return (
          selectedValue.length === 0 ||
          product[filter.field] >= Number(selectedValue[0])
        );
      }
      if (filter.match === "range") {
        const { min, max } = selectedValue;

        const matchesMin = min === "" || product[filter.field] >= Number(min);
        const matchesMax = max === "" || product[filter.field] <= Number(max);

        return matchesMin && matchesMax;
      }
      return true;
    });
  });
}
