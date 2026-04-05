import { useState } from "react";
import TodoList from "./components/TodoList";

type Todo = {
  text: string;
  completed: boolean;
};

function App() {
  const [todos, setTodos] = useState<Todo[]>([
    { text: "Belajar React", completed: false },
    { text: "Kerjakan tugas", completed: false },
  ]);

  const toggleTodo = (index: number) => {
    const newTodos = [...todos];
    newTodos[index].completed = !newTodos[index].completed;
    setTodos(newTodos);
  };

  return (
    <div>
      <h1>To-Do List</h1>
      <TodoList todos={todos} toggleTodo={toggleTodo} />
    </div>
  );
}

export default App;