import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import TodoItem from "./TodoItem";
import { useTodos } from "@/lib/use-todos";
import { Spinner } from "./ui/spinner";

export default function TodoList() {
  const { data: todos, isLoading, error } = useTodos();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center">Do these ASAP</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {error && (
          <p className="text-center text-red text-sm">Error loading todos</p>
        )}
        {isLoading && <Spinner className="mx-auto" />}
        {todos && todos.length ? (
          todos.map((item) => {
            return (
              <TodoItem
                key={item.id}
                id={item.id}
                title={item.title}
                description={item.description}
                completed={item.completed}
                created_at={item.created_at}
                updated_at={item.updated_at}
              />
            );
          })
        ) : (
          <p className="text-center text-sm">You can calm down for now...</p>
        )}
      </CardContent>
    </Card>
  );
}
