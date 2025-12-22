import { useEffect, useState } from "react";

export default function App() {
  const [notes, setNotes] = useState(() => {
    const stored = localStorage.getItem("notes");
    return stored ? JSON.parse(stored) : [];
  });

  const [value, setValue] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingValue, setEditingValue] = useState("");
  const [searchValue, setSearchValue] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
    console.log(Date.now());
  }, [notes]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!value.trim()) return;
    setNotes([
      ...notes,
      {
        id: crypto.randomUUID(),
        content: value,
        createdAt: Date.now(),
        updatedAt: Date.now(),
      },
    ]);
    setValue("");
  };

  const handleDelete = (id) => {
    setNotes(notes.filter((n) => n.id !== id));
  };

  const startEditing = (note) => {
    setEditingId(note.id);
    setEditingValue(note.content);
  };

  const saveEdit = (id) => {
    if (!editingValue.trim()) {
      cancelEdit();
      return;
    }

    setNotes(
      notes.map((note) =>
        note.id === id
          ? { ...note, content: editingValue, updatedAt: Date.now() }
          : note
      )
    );

    setEditingId(null);
    setEditingValue("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingValue("");
  };

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedSearch(searchValue);
    }, 300);

    return () => clearTimeout(timeout);
  }, [searchValue]);

  const filteredNotes = notes.filter((note) =>
    note.content.toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  return (
    <div>
      <div>
        <h1>Notes</h1>
      </div>

      <input
        value={searchValue}
        placeholder="Search"
        onChange={(e) => setSearchValue(e.target.value)}
      />

      <div>
        <form onSubmit={handleSubmit}>
          <textarea
            value={value}
            placeholder="Make a note..."
            rows={7}
            autoFocus
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                handleSubmit(e);
              }
            }}
          />
          <button type="submit">Add</button>
        </form>
      </div>

      <div>
        <ul>
          {filteredNotes.map((note) => (
            <li key={note.id}>
              {editingId === note.id ? (
                <textarea
                  value={editingValue}
                  rows={5}
                  autoFocus
                  onChange={(e) => setEditingValue(e.target.value)}
                  onBlur={() => cancelEdit()}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                      e.preventDefault();
                      saveEdit(note.id);
                    }

                    if (e.key === "Escape") {
                      cancelEdit();
                    }
                  }}
                />
              ) : (
                <p onDoubleClick={() => startEditing(note)}>{note.content}</p>
              )}
              <button
                onClick={() => handleDelete(note.id)}
                className="
                  text-zinc-500
                  hover:text-red-400
                  transition
                "
              >
                ❌
              </button>
            </li>
          ))}
          {filteredNotes.length === 0 && searchValue && (
            <p className="text-sm text-zinc-500">No matching notes found.</p>
          )}
        </ul>
      </div>
    </div>
  );
}
