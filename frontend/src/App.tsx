import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

function App() {
  return (
    <div className="min-h-svh my-6 max-w-md mx-auto space-y-4">
      <TodoInput />
      <TodoList />
    </div>
  );
}

export default App;
