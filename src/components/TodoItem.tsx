import React, { useState } from "react";
import type { Todo } from "../types";
import { useTodo } from "../context/TodoContext";

interface TodoItemProps {
  todo: Todo;
}

export default function TodoItem({ todo }: TodoItemProps) {
  const { toggleTodo, updateTodo, deleteTodo, loading } = useTodo();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const isLoading = loading[todo.id];

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editText.trim()) return;
    await updateTodo(todo.id, editText.trim());
    setIsEditing(false);
  };

  const handleCancelEdit = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  return (
    <div
      className={`flex items-center gap-3 bg-white rounded-xl px-4 py-3 shadow-sm border transition-opacity ${
        isLoading ? "opacity-60" : "opacity-100"
      }`}
    >
      {/* Checkbox toggle */}
      <button
        onClick={() => toggleTodo(todo.id)}
        disabled={isLoading}
        className="flex-shrink-0 w-5 h-5 rounded-full border-2 border-violet-400 flex items-center justify-center hover:bg-violet-50 transition-colors disabled:cursor-not-allowed"
      >
        {todo.completed && (
          <span className="text-violet-600 text-xs font-bold">✓</span>
        )}
      </button>

      {/* Text / Edit Form */}
      {isEditing ? (
        <form onSubmit={handleUpdate} className="flex flex-1 gap-2">
          <input
            type="text"
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            autoFocus
            className="flex-1 border border-violet-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-violet-400"
          />
          <button
            type="submit"
            className="text-xs bg-violet-600 text-white px-3 py-1 rounded hover:bg-violet-700"
          >
            Simpan
          </button>
          <button
            type="button"
            onClick={handleCancelEdit}
            className="text-xs bg-gray-200 text-gray-600 px-3 py-1 rounded hover:bg-gray-300"
          >
            Batal
          </button>
        </form>
      ) : (
        <span
          className={`flex-1 text-sm ${
            todo.completed ? "line-through text-gray-400" : "text-gray-700"
          }`}
        >
          {todo.text}
          {isLoading && (
            <span className="ml-2 text-xs text-violet-400 animate-pulse">
              menyimpan...
            </span>
          )}
        </span>
      )}

      {/* Action Buttons */}
      {!isEditing && (
        <div className="flex gap-1 flex-shrink-0">
          <button
            onClick={() => setIsEditing(true)}
            disabled={isLoading}
            className="text-gray-400 hover:text-violet-600 text-sm px-2 py-1 rounded hover:bg-violet-50 disabled:cursor-not-allowed transition-colors"
          >
            ✏️
          </button>
          <button
            onClick={() => deleteTodo(todo.id)}
            disabled={isLoading}
            className="text-gray-400 hover:text-red-500 text-sm px-2 py-1 rounded hover:bg-red-50 disabled:cursor-not-allowed transition-colors"
          >
            🗑️
          </button>
        </div>
      )}
    </div>
  );
}
