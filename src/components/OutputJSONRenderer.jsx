function OutputJSONRenderer({ outputJSON }) {
  return (
    <div className="mt-6 w-9/10 md:w-1/2 bg-white p-4 rounded-md border border-gray-200 shadow-sm">
      <h3 className="text-lg font-semibold mb-2">Submitted Data</h3>

      <pre className="text-sm bg-gray-100 p-3 rounded-md overflow-x-auto">
        {JSON.stringify(outputJSON, null, 2)}
      </pre>
    </div>
  );
}

export default OutputJSONRenderer;
