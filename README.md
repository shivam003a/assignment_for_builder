# Dynamic Form Builder

This is a assignment project where I built a dynamic form system using React.
Instead of hardcoding inputs, the form is generated using a configuration object as given in pdf.

---

## What it does

- Renders form fields dynamically from config array
- Allows adding and removing fields at runtime
- Validates inputs (required, min/max maxLength, minLength, pattern, etc.)
- Supports conditional fields (show/hide based on other inputs)
- Maintains form state (values + errors)
- On submit, returns structured form data

---

## How it works

- All fields are defined in a config file
- FormBuilder manages state and logic
- FieldRenderer handles UI for each field
- Validation is handled in a separate utility function
- Conditional logic is handled using a simple `showIf` property

---

## Tech used

- React
- JavaScript
- Tailwind CSS

---

## Running the project

```bash
npm install
npm run dev
```

---

## Notes

- I kept the UI simple and focused more on functionality
- Tried to keep code modular (separating logic, UI, validation)
