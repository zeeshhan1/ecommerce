const FilterGroup = ({ filter, value = [], onChange }) => {
  const handleCheckboxChange = (optionValue) => {
    const isSelected = value.includes(optionValue);

    const nextValue = isSelected
      ? value.filter((item) => item !== optionValue)
      : [...value, optionValue];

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
    </section>
  );
};

export default FilterGroup;
