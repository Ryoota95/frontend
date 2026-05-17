import { useTodo } from "../context/TodoContext";
import TodoForm from "../components/TodoForm";
import TodoList from "../components/TodoList";

export default function HomePage() {
  const { todos } = useTodo();
  const completedCount = todos.filter((t) => t.completed).length;

  return (
    <div className="max-w-xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">📝 To-Do App</h1>
        <p className="text-gray-400 text-sm mt-1">
          Global State dengan React Context API
        </p>
        <div className="flex gap-4 mt-3">
          <span className="text-sm text-gray-500">
            Total:{" "}
            <strong className="text-violet-600">{todos.length}</strong>
          </span>
          <span className="text-sm text-gray-500">
            Selesai:{" "}
            <strong className="text-green-600">{completedCount}</strong>
          </span>
          <span className="text-sm text-gray-500">
            Aktif:{" "}
            <strong className="text-orange-500">
              {todos.length - completedCount}
            </strong>
          </span>
        </div>
      </div>

      {/* Controlled Form */}
      <TodoForm />

      {/* Todo List */}
      <TodoList />
    </div>
  );
}
