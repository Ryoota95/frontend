export interface Todo {
  id: number;
  text: string;
  completed: boolean;
}

export type FilterType = "all" | "active" | "completed";

export interface TodoContextType {
  todos: Todo[];
  loading: Record<number, boolean>; // loading per todo id
  addTodo: (text: string) => Promise<void>;
  updateTodo: (id: number, text: string) => Promise<void>;
  toggleTodo: (id: number) => Promise<void>;
  deleteTodo: (id: number) => Promise<void>;
}
