import { useState } from "react";

export default function TaskInput({ onAdd }) {
  const [value, setValue] = useState("");

  const submit = (e) => {
    e?.preventDefault();
    if (!value.trim()) return;
    onAdd(value);
    setValue("");
  };

  return (
    <form className="flex gap-2" onSubmit={submit}>
      <input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="input"
        placeholder="What needs to be done?"
        autoFocus
      />
      <button type="submit" className="btn-primary">
        Add
      </button>
    </form>
  );
}
