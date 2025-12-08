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
        className="grow border border-slate-200 rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-200"
        placeholder="What needs to be done?"
        autoFocus
      />
      <button
        type="submit"
        className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
      >
        Add
      </button>
    </form>
  );
}
