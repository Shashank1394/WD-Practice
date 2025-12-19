import { useEffect, useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState(() => {
    const stored = localStorage.getItem("tasks");
    return stored ? JSON.parse(stored) : [];
  });

  const [value, setValue] = useState("");

  // Save tasks whenever tasks change
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  const submit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;

    setTasks([...tasks, { text: value, completed: false }]);
    setValue("");
  };

  const handleDelete = (deleteIndex) => {
    setTasks(tasks.filter((_, index) => index !== deleteIndex));
  };

  const toggleTask = (toggleIndex) => {
    setTasks(
      tasks.map((task, index) =>
        index === toggleIndex ? { ...task, completed: !task.completed } : task
      )
    );
  };

  return (
    <div className="pt-8">
      {/* Header */}
      <div className="flex justify-center">
        <h1 className="text-5xl">Task Manager</h1>
      </div>

      {/* Input */}
      <div className="flex justify-center text-2xl mt-5">
        <form onSubmit={submit} className="space-x-4">
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter a task..."
            autoFocus
            className="rounded-xl p-4"
          />
          <button
            type="submit"
            className="border rounded-xl pt-2 pb-2 px-4 py-4"
          >
            Add
          </button>
        </form>
      </div>

      {/* Task List */}
      <div className="flex justify-center mt-6">
        <ul>
          {tasks.map((task, index) => (
            <li
              key={index}
              className="text-2xl flex justify-between items-center text-center w-3xl border rounded-xl p-4 m-2"
            >
              <span
                className={`flex items-center ${
                  task.completed ? "line-through text-gray-400" : ""
                }`}
              >
                <input
                  type="checkbox"
                  className="m-2"
                  checked={task.completed}
                  onChange={() => toggleTask(index)}
                />
                {task.text}
              </span>
              <button onClick={() => handleDelete(index)}>❌</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
