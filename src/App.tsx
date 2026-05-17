import { TodoProvider } from "./context/TodoContext";
import HomePage from "./pages/HomePage";

export default function App() {
  return (
    <TodoProvider>
      <div className="min-h-screen bg-gray-50">
        <HomePage />
      </div>
    </TodoProvider>
  );
}
