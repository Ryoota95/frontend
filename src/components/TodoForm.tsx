import React, { useState } from "react";
import { useTodo } from "../context/TodoContext";

export default function TodoForm() {
  const { addTodo } = useTodo();
  const [text, setText] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    setIsAdding(true);
    await addTodo(text.trim());
    setText("");
    setIsAdding(false);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-3 mb-6">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Tambah to-do baru..."
        disabled={isAdding}
        className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400 disabled:opacity-50"
      />
      <button
        type="submit"
        disabled={isAdding || !text.trim()}
        className="bg-violet-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-violet-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isAdding ? "Menambah..." : "Tambah"}
      </button>
    </form>
  );
}
