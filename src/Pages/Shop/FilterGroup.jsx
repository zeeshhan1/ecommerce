const FilterGroup = ({ filter, value = [], onChange }) => {
  const handleCheckboxChange = (optionValue) => {
    const isSelected = value.includes(optionValue);

    const nextValue = isSelected
      ? value.filter((item) => item !== optionValue)
      : [...value, optionValue];

    onChange(filter.id, nextValue);
  };

  const handleRadioChange = (optionValue) => {
    onChange(filter.id, [optionValue]);
  };

  const handleRangeChange = (field, inputValue) => {
    const nextValue = {
      ...value,
      [field]: inputValue === "" ? "" : Number(inputValue),
    };
    onChange(filter.id, nextValue);
  };

  return (
    <section>
      <h3>{filter.label}</h3>

      {filter.type === "checkbox" && (
        <div>
          {filter.options.map((option) => (
            <label key={option.value}>
              <input
                type="checkbox"
                checked={value.includes(option.value)}
                onChange={() => handleCheckboxChange(option.value)}
              />
              {option.label}
            </label>
          ))}
        </div>
      )}
      {(filter.type === "radio" || filter.type === "rating") && (
        <div>
          {filter.options.map((option) => (
            <label key={option.value}>
              <input
                type="radio"
                name={filter.id}
                checked={value.includes(option.value)}
                onChange={() => handleRadioChange(option.value)}
              />
              {option.label}
            </label>
          ))}
        </div>
      )}
      {filter.type === "range" && (
        <div>
          <label>
            min price
            <input
              type="number"
              placeholder="Min"
              value={value.min ?? ""}
              onChange={(e) => handleRangeChange("min", e.target.value)}
            />
          </label>
          <label>
            Max Price
            <input
              type="number"
              placeholder="Max"
              value={value.max ?? ""}
              onChange={(e) => handleRangeChange("max", e.target.value)}
            />
          </label>
        </div>
      )}
    </section>
  );
};

export default FilterGroup;

// FilterGroup reports changes; it doesn't own the filter state.
