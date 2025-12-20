export default function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li
      className="
        flex items-center justify-between
        bg-zinc-900
        border border-zinc-800
        rounded-xl
        px-4 py-3
        mb-3
        transition
        hover:border-zinc-700
      "
    >
      <span className="flex items-center gap-3">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="accent-zinc-500"
        />

        <span
          className={`text-sm ${
            task.completed ? "line-through text-zinc-500" : ""
          }`}
        >
          {task.text}
        </span>
      </span>

      <button
        onClick={() => onDelete(task.id)}
        className="text-zinc-500 hover:text-red-400 transition"
      >
        ❌
      </button>
    </li>
  );
}
