export const formConfig = [
  {
    name: "username",
    label: "Username",
    type: "text",
    placeholder: "Enter username",
    defaultValue: "",
    validation: {
      required: true,
      minLength: 3,
      maxLength: 10,
    },
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    placeholder: "Enter email",
    defaultValue: "",
    validation: {
      required: true,
      pattern: "^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$",
    },
  },
  {
    name: "isEmployed",
    label: "Are you employed?",
    type: "text",
    placeholder: "yes / no",
    defaultValue: "",
    validation: {
      required: true,
    },
  },
  {
    name: "company",
    label: "Company Name",
    type: "text",
    placeholder: "Enter company",
    defaultValue: "",
    validation: {
      required: true,
    },
    showIf: {
      field: "isEmployed",
      value: "yes",
    },
  },
];

export const availableFields = [
  {
    name: "age",
    label: "Age",
    type: "number",
    placeholder: "Enter age",
    validation: {
      required: true,
      min: 18,
      max: 60,
    },
  },
  {
    name: "phone",
    label: "Phone",
    type: "number",
    placeholder: "Enter phone",
    validation: {
      minLength: 10,
      min: 1000000000,
      max: 9999999999,
    },
  },
];
