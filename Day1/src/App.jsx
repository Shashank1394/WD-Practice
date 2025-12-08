import { useState } from "react";
import Filters from "./components/Filters";
import Header from "./components/Header";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import { useEffect } from "react";
import { useMemo } from "react";

const STORAGE_KEY = "tasks:v1";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [filter, setFilter] = useState("all"); // "all" | "active" | "completed"

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch {}
  }, [tasks]);

  const addTask = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const newTask = {
      id: crypto?.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random()}`,
      text: trimmed,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((t) => [newTask, ...t]);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTasks((prev) => prev.filter((t) => !t.completed));
  };

  const filteredTasks = useMemo(() => {
    if (filter === "active") return tasks.filter((t) => !t.completed);
    if (filter === "completed") return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, filter]);

  return (
    <div className="min-h-screen bg-slate-50 p-6 flex items-start justify-center">
      <div className="w-full max-w-2xl">
        <Header />
        <div className="bg-white shadow rounded p-6">
          <TaskInput onAdd={addTask} />
          <div className="mt-4">
            <Filters filter={filter} setFilter={setFilter} />
          </div>

          <div className="mt-6">
            <TaskList
              tasks={filteredTasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
            <div className="flex items-center justify-between mt-4">
              <p className="text-sm text-gray-600">
                {tasks.length} total・
                {tasks.filter((t) => !t.completed).length} active
              </p>
              <div className="flex items-center gap-3">
                <button
                  className="text-sm px-3 py-1 rounded bg-red-50 text-red-700 hover:bg-red-100"
                  onClick={clearCompleted}
                >
                  Clear Completed
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
