import { useState, useRef, useEffect } from "react";

export default function TaskItem({ task, onToggle, onDelete, onEdit }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.text);
  const inputRef = useRef(null);

  // keep draft in sync if task.text changes externally
  useEffect(() => {
    setDraft(task.text);
  }, [task.text]);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      // move cursor to end
      const val = inputRef.current.value;
      inputRef.current.value = "";
      inputRef.current.value = val;
    }
  }, [editing]);

  const startEdit = () => setEditing(true);
  const cancelEdit = () => {
    setDraft(task.text);
    setEditing(false);
  };

  const saveEdit = () => {
    const trimmed = draft.trim();
    if (!trimmed) {
      // if empty after edit, treat as delete
      onDelete(task.id);
      return;
    }
    if (trimmed !== task.text) onEdit(task.id, trimmed);
    setEditing(false);
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      saveEdit();
    } else if (e.key === "Escape") {
      e.preventDefault();
      cancelEdit();
    }
  };

  return (
    <div className="task-row">
      <div className="flex items-center gap-3">
        <input
          id={`chk-${task.id}`}
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          className="w-4 h-4"
        />

        {!editing ? (
          <label
            htmlFor={`chk-${task.id}`}
            className={task.completed ? "task-text-muted" : "task-text"}
            onDoubleClick={startEdit}
            style={{ cursor: "text" }}
          >
            {task.text}
          </label>
        ) : (
          <input
            ref={inputRef}
            className="input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={onKeyDown}
            onBlur={saveEdit}
          />
        )}
      </div>

      <div className="flex items-center gap-2">
        {!editing && (
          <button
            onClick={startEdit}
            className="btn-ghost"
            aria-label={`Edit ${task.text}`}
            title="Edit"
          >
            Edit
          </button>
        )}

        <button
          onClick={() => onDelete(task.id)}
          className="text-red-500 hover:text-red-700 px-2 py-1 rounded"
          aria-label={`Delete ${task.text}`}
        >
          ✕
        </button>
      </div>
    </div>
  );
}
