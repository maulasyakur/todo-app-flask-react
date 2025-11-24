import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import TodoItem, { type TodoItemProps } from "./TodoItem";

interface TodoListProps {
  todoItems?: TodoItemProps[];
}

export default function TodoList({ todoItems }: TodoListProps) {
  return (
    <Card className="max-w-sm w-full flex-1">
      <CardHeader>
        <CardTitle className="text-center">Don't procastinate pls...</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {todoItems ? (
          todoItems.map((item) => {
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
          <p className="text-center text-sm">There is no todo items yet...</p>
        )}
      </CardContent>
    </Card>
  );
}
