import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";
import data from "@/data.json";

function App() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-2 my-6">
      <TodoInput />
      <TodoList
        todoItems={data.map((item) => {
          return {
            ...item,
            created_at: new Date(item.created_at),
            updated_at: new Date(item.created_at),
          };
        })}
      />
    </div>
  );
}

export default App;
