export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="flex items-center justify-between bg-white p-3 rounded border border-slate-100 shadow-sm">
      <div className="flex items-center gap-3">
        <input
          id={`chk-${task.id}`}
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="w-4 h-4"
        />
        <label
          htmlFor={`chk-${task.id}`}
          className={`select-none ${
            task.completed ? "line-through text-slate-400" : "text-slate-800"
          }`}
        >
          {task.text}
        </label>
      </div>

      <button
        onClick={() => onDelete(task.id)}
        className="text-sm text-red-500 hover:text-red-700 px-2 py-1 rounded"
        aria-label={`Delete ${task.text}`}
      >
        ✕
      </button>
    </div>
  );
}
