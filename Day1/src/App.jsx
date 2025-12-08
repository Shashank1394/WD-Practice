import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import Filters from "./components/Filters";
import "./index.css"; // make sure this path matches your setup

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

  // persist tasks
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

  const editTask = (id, newText) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, text: newText.trim() } : t))
    );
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
    <div className="app-wrapper">
      <div className="w-full max-w-2xl">
        <div className="centered-header">
          <Header />
        </div>

        <div className="app-card">
          <TaskInput onAdd={addTask} />

          <div className="mt-4">
            <Filters filter={filter} setFilter={setFilter} />
          </div>

          <div className="mt-6">
            <TaskList
              tasks={filteredTasks}
              onToggle={toggleTask}
              onDelete={deleteTask}
              onEdit={editTask}
            />

            <div className="flex items-center justify-between mt-4">
              <p className="muted">
                {tasks.length} total ·{" "}
                {tasks.filter((t) => !t.completed).length} active
              </p>
              <div className="flex items-center gap-3">
                <button className="btn-danger" onClick={clearCompleted}>
                  Clear completed
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
