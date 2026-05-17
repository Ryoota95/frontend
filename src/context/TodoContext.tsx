import { createContext, useContext, useState } from "react";
import  type { ReactNode } from "react";
import type { Todo, TodoContextType } from "../types";

const TodoContext = createContext<TodoContextType | null>(null);


const fakeApiDelay = (ms = 600) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: "Belajar React Context API", completed: true },
    { id: 2, text: "Implementasi CRUD dengan global state", completed: false },
    { id: 3, text: "Pahami optimistic update", completed: false },
  ]);

  
  const [loading, setLoading] = useState<Record<number, boolean>>({});

  const setItemLoading = (id: number, value: boolean) => {
    setLoading((prev) => ({ ...prev, [id]: value }));
  };

  // CREATE - optimistic: langsung tambah ke list, baru simulasi API
  const addTodo = async (text: string) => {
    const tempId = Date.now();
    const newTodo: Todo = { id: tempId, text, completed: false };

    // Optimistic update: tampilkan dulu
    setTodos((prev) => [...prev, newTodo]);
    setItemLoading(tempId, true);

    await fakeApiDelay();

    // Simulasi API selesai, update id jadi final
    setTodos((prev) =>
      prev.map((t) => (t.id === tempId ? { ...t, id: tempId } : t))
    );
    setItemLoading(tempId, false);
  };

  // UPDATE text - optimistic
  const updateTodo = async (id: number, text: string) => {
   

    // Optimistic update: langsung ubah teks
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)));
    setItemLoading(id, true);

    await fakeApiDelay();

    // Simulasi: jika gagal, bisa rollback ke original
    // setTodos((prev) => prev.map((t) => (t.id === id ? original! : t)));
    setItemLoading(id, false);
  };

  // TOGGLE completed - optimistic
  const toggleTodo = async (id: number) => {
    // Optimistic update: langsung toggle
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
    setItemLoading(id, true);

    await fakeApiDelay(400);
    setItemLoading(id, false);
  };

  // DELETE - optimistic
  const deleteTodo = async (id: number) => {
   

    // Optimistic update: langsung hapus dari list
    setTodos((prev) => prev.filter((t) => t.id !== id));
    setItemLoading(id, true);

    await fakeApiDelay();

    // Kalau API gagal, bisa rollback:
    // setTodos((prev) => [...prev, original!]);
    setItemLoading(id, false);
  };

  return (
    <TodoContext.Provider
      value={{ todos, loading, addTodo, updateTodo, toggleTodo, deleteTodo }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export function useTodo(): TodoContextType {
  const ctx = useContext(TodoContext);
  if (!ctx) throw new Error("useTodo harus dalam TodoProvider");
  return ctx;
}
