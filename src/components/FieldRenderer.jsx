import { Trash2 } from "lucide-react";

const FieldRenderer = ({ field, value, error, onChange, onRemove }) => {
  return (
    <div className="bg-white px-4 py-5 w-9/10 md:w-1/2 rounded-md shadow-sm border border-gray-200">
      <label className="block text-sm font-medium text-gray-700 mb-2">
        {field.label}
      </label>

      <div className="flex items-start gap-3">
        <div className="flex-1">
          <input
            type={field.type}
            placeholder={field.placeholder}
            value={value || ""}
            onChange={(e) => onChange(field.name, e.target.value)}
            className="w-full border border-gray-300 rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
        </div>

        <button
          onClick={() => onRemove(field.name)}
          className="p-2 hover:bg-red-50 rounded-md"
        >
          <Trash2 size={20} className="text-red-500" />
        </button>
      </div>
    </div>
  );
};

export default FieldRenderer;
