type Todo = {
  text: string;
  completed: boolean;
};

type Props = {
  todos: Todo[];
  toggleTodo: (index: number) => void;
};

function TodoList({ todos, toggleTodo }: Props) {
  return (
    <div>
      {todos.map((todo, index) => (
        <p
          key={index}
          onClick={() => toggleTodo(index)}
          style={{
            textDecoration: todo.completed ? "line-through" : "none",
            cursor: "pointer",
          }}
        >
          {todo.text}
        </p>
      ))}
    </div>
  );
}

export default TodoList;