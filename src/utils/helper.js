export const isVisible = (field, values) => {
  if (!field.showIf) return true;

  const { field: dependentField, value } = field.showIf;
  return values[dependentField] === value;
};
