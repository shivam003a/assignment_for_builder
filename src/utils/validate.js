export const validateField = (field, value) => {
  const rules = field.validation || {};
  const val = value ?? "";

  // for text
  if (rules.required && !val) {
    return "This field is required";
  }

  if (rules.minLength && val.length < rules.minLength) {
    return `Minimum ${rules.minLength} characters required`;
  }

  if (rules.maxLength && val.length > rules.maxLength) {
    return `Maximum ${rules.maxLength} characters allowed`;
  }

  if (rules.pattern && !new RegExp(rules.pattern).test(val)) {
    return "Invalid format";
  }

  // validation for input type="number"
  if (field.type === "number" && val !== "") {
    const num = Number(val);

    if (isNaN(num)) return "Must be a number";

    if (rules.min !== undefined && num < rules.min) {
      return `Minimum value is ${rules.min}`;
    }

    if (rules.max !== undefined && num > rules.max) {
      return `Maximum value is ${rules.max}`;
    }
  }

  // custom validator, function can be passed in formCOnfig
  if (rules.customValidator) {
    return rules.customValidator(val);
  }

  return "";
};
