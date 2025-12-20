import { useEffect, useState } from "react";
import TaskItem from "./components/TaskItem";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const stored = localStorage.getItem("tasks");
    return stored ? JSON.parse(stored) : [];
  });

  const [value, setValue] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;

    setTasks([
      ...tasks,
      { id: crypto.randomUUID(), text: value, completed: false },
    ]);
    setValue("");
  };

  const handleDelete = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  const handleToggle = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
  };

  const handleClear = () => {
    setTasks(tasks.filter((t) => !t.completed));
  };

  return (
    <div className="min-h-screen flex justify-center pt-20">
      <div className="w-full max-w-xl px-4">
        {/* Header */}
        <h1 className="text-4xl font-semibold tracking-tight text-center mb-10">
          Task Manager
        </h1>

        {/* Input */}
        <form onSubmit={handleSubmit} className="flex gap-3 mb-8">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Add a new task..."
            autoFocus
            className="
              flex-1
              bg-zinc-900
              border border-zinc-800
              rounded-xl
              px-4 py-3
              text-sm
              placeholder-zinc-500
              focus:outline-none
              focus:ring-2
              focus:ring-zinc-700
            "
          />

          <button
            type="submit"
            disabled={!value.trim()}
            className="
              bg-zinc-800
              hover:bg-zinc-700
              active:bg-zinc-600
              disabled:opacity-40
              disabled:cursor-not-allowed
              rounded-xl
              px-5
              text-sm
              transition
            "
          >
            Add
          </button>
        </form>

        {/* Task List */}
        <ul>
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={handleToggle}
              onDelete={handleDelete}
            />
          ))}
        </ul>

        {/* Empty State */}
        {tasks.length === 0 && (
          <p className="text-sm text-zinc-500 text-center mt-12">
            No tasks yet. Add one to get started.
          </p>
        )}

        {/* Clear Completed */}
        {tasks.some((t) => t.completed) && (
          <button
            onClick={handleClear}
            className="
              mt-8
              text-sm
              text-zinc-500
              hover:text-zinc-300
              transition
            "
          >
            Clear completed tasks
          </button>
        )}
      </div>
    </div>
  );
}
