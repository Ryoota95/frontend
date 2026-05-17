import { useState } from "react";
import { useTodo } from "../context/TodoContext";
import TodoItem from "./TodoItem";
import type { FilterType } from "../types";

export default function TodoList() {
  const { todos } = useTodo();
  const [filter, setFilter] = useState<FilterType>("all");

  const filtered = todos.filter((t) => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const filters: { label: string; value: FilterType }[] = [
    { label: "Semua", value: "all" },
    { label: "Aktif", value: "active" },
    { label: "Selesai", value: "completed" },
  ];

  return (
    <div>
      {/* Filter Tabs */}
      <div className="flex gap-2 mb-4">
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              filter === f.value
                ? "bg-violet-600 text-white"
                : "bg-white text-gray-500 hover:bg-violet-50 border border-gray-200"
            }`}
          >
            {f.label}
            <span className="ml-1 text-xs opacity-70">
              (
              {f.value === "all"
                ? todos.length
                : f.value === "active"
                  ? todos.filter((t) => !t.completed).length
                  : todos.filter((t) => t.completed).length}
              )
            </span>
          </button>
        ))}
      </div>

      {/* Todo Items */}
      <div className="flex flex-col gap-2">
        {filtered.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            Tidak ada to-do di kategori ini
          </div>
        ) : (
          filtered.map((todo) => <TodoItem key={todo.id} todo={todo} />)
        )}
      </div>
    </div>
  );
}
