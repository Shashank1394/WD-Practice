import { useEffect, useReducer, useState } from "react";
import TaskItem from "./components/TaskItem";

function tasksReducer(state, action) {
  switch (action.type) {
    case "ADD_TASK":
      return [
        ...state,
        {
          id: crypto.randomUUID(),
          text: action.payload,
          completed: false,
        },
      ];

    case "DELETE_TASK":
      return state.filter((task) => task.id !== action.payload);

    case "TOGGLE_TASK":
      return state.map((task) =>
        task.id === action.payload
          ? { ...task, completed: !task.completed }
          : task
      );

    case "CLEAR_COMPLETED":
      return state.filter((task) => !task.completed);

    default:
      return state;
  }
}

export default function App() {
  const initialTasks = (() => {
    const stored = localStorage.getItem("tasks");
    return stored ? JSON.parse(stored) : [];
  })();

  const [tasks, dispatch] = useReducer(tasksReducer, initialTasks);
  const [value, setValue] = useState("");

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;

    dispatch({
      type: "ADD_TASK",
      payload: value,
    });

    setValue("");
  };

  const handleDelete = (id) => {
    dispatch({
      type: "DELETE_TASK",
      payload: id,
    });
  };

  const handleToggle = (id) => {
    dispatch({
      type: "TOGGLE_TASK",
      payload: id,
    });
  };

  const handleClear = () => {
    dispatch({ type: "CLEAR_COMPLETED" });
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
