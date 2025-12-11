export default function Filters({ filter, setFilter }) {
  const btn = (id, label) => (
    <button
      key={id}
      onClick={() => setFilter(id)}
      className={`px-3 py-1 rounded text-sm ${
        filter === id ? "bg-blue-600 text-white" : "bg-slate-50 text-slate-700"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="flex gap-2 justify-center">
      {btn("all", "All")}
      {btn("active", "Active")}
      {btn("completed", "Completed")}
    </div>
  );
}
