// Importing libraries
import React, { useState } from "react";
import { validateField } from "../utils/validate";
import { isVisible } from "../utils/helper";
import { availableFields, formConfig } from "../config/formConfig";
import FieldRenderer from "./FieldRenderer";
import OutputJSONRenderer from "./OutputJSONRenderer";

const allFields = [...formConfig, ...availableFields];

const FormBuilder = () => {
  const initialValues = formConfig.reduce((acc, f) => {
    acc[f.name] = f.defaultValue || "";
    return acc;
  }, {});

  // centralized values, errors
  const [fields, setFields] = useState(formConfig);
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [selectedField, setSelectedField] = useState("");
  const [outputJSON, setOutputJSON] = useState({});

  // setting values + on change validation
  const handleChange = (name, value) => {
    setValues((prev) => ({
      ...prev,
      [name]: value,
    }));

    const field = fields.find((f) => f.name === name);
    const error = validateField(field, value);

    setErrors((prev) => ({
      ...prev,
      [name]: error,
    }));

    // cleanup hidden fields
    fields.forEach((f) => {
      if (!isVisible(f, values) && values[f.name]) {
        setValues((prev) => {
          const v = { ...prev };
          delete v[f.name];
          return v;
        });

        setErrors((prev) => {
          const e = { ...prev };
          delete e[f.name];
          return e;
        });
      }
    });
  };

  const handleSubmit = () => {
    let newErrors = {};

    fields.forEach((field) => {
      if (!isVisible(field, values)) return;

      const value = values[field.name];
      const error = validateField(field, value);

      if (error) newErrors[field.name] = error;
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setOutputJSON(values);
      console.log("Output JSON", values);
    } else {
      setOutputJSON("");
    }
  };

  const addField = () => {
    const fieldToAdd = allFields.find((f) => f.name === selectedField);

    if (!fieldToAdd) return;
    if (fields.find((f) => f.name === fieldToAdd.name)) return;

    setFields((prev) => [...prev, fieldToAdd]);
    setValues((prev) => ({
      ...prev,
      [fieldToAdd.name]: fieldToAdd.defaultValue || "",
    }));

    setSelectedField("");
  };

  const removeField = (name) => {
    setFields((prev) => prev.filter((f) => f.name !== name));

    setValues((prev) => {
      const v = { ...prev };
      delete v[name];
      return v;
    });

    setErrors((prev) => {
      const e = { ...prev };
      delete e[name];
      return e;
    });
  };

  return (
    <div className="flex flex-col items-center p-4 bg-[#e4f0e4] min-h-screen">
      <h2 className="text-3xl font-bold pb-6">Dynamic Form with Validation</h2>
      {/* Add Fields Selector */}
      <div className="flex gap-2 mb-4">
        <select
          value={selectedField}
          onChange={(e) => setSelectedField(e.target.value)}
          className="border p-2 rounded-md"
        >
          <option value="">Select field</option>

          {allFields.map((f) => (
            <option
              key={f.name}
              value={f.name}
              disabled={fields.some((field) => field.name === f.name)}
            >
              {f.label}
            </option>
          ))}
        </select>

        <button onClick={addField} className="px-4 py-2 bg-gray-200 rounded-md">
          Add
        </button>
      </div>
      {/* Renderied Fields */}
      <div className="flex flex-col gap-3 w-full items-center">
        {fields.map((field) => {
          if (!isVisible(field, values)) return null;

          return (
            <FieldRenderer
              key={field.name}
              field={field}
              value={values[field.name]}
              error={errors[field.name]}
              onChange={handleChange}
              onRemove={removeField}
            />
          );
        })}
      </div>
      {/* Submit */}
      <button
        onClick={handleSubmit}
        className="mt-5 px-6 py-2.5 bg-blue-600 text-white rounded-md hover:bg-blue-700"
      >
        Submit
      </button>

      {Object.keys(outputJSON) != 0 && (
        <OutputJSONRenderer outputJSON={outputJSON} />
      )}
    </div>
  );
};

export default FormBuilder;
