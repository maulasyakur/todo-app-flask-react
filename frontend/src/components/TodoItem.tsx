import { Item, ItemActions, ItemContent, ItemTitle } from "./ui/item";
import { Button } from "./ui/button";
import { Calendar, Check, Clock, RefreshCw, Trash, Undo } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./ui/dialog";
import type { Todo } from "@/lib/todo-api";
import { useDeleteTodo, useUpdateTodo } from "@/lib/use-todos";
import { Spinner } from "./ui/spinner";
import { toast } from "sonner";

const date_options: Intl.DateTimeFormatOptions = {
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
};

const deleteExpressions = [
  "Get that shi outta my face!",
  "We done here, let's bounce!",
  "Get yo ass out NOW!",
  "Let's bounce!",
];

const updateExpressionCompleted = [
  "You did that shi g",
  "My man you did good",
  "You killed it bruh",
  "Let my man COOK!",
  "You absolutely COOKED brotha!",
];

const updateExpressionCanceled = [
  "Ni**a What?",
  "Ayo more work?",
  "I ain't doing this nu-uh",
  "Never let my man cook ever",
];

export default function TodoItem({
  id,
  title,
  description,
  completed,
  created_at,
  updated_at,
}: Todo) {
  const deleteTodo = useDeleteTodo();
  const updateTodo = useUpdateTodo();

  async function handleDelete() {
    try {
      await deleteTodo.mutateAsync(id);
      toast.success(deleteExpressions[Math.floor(Math.random() * 4)]);
    } catch (error) {
      console.error("Failed to delete todo:", error);
      toast.error("Sorry bruh can't delete yo task rn. Try again.");
    }
  }

  async function handleUpdate() {
    try {
      await updateTodo.mutateAsync({
        id,
        updates: { completed: !completed },
      });

      if (!completed) {
        toast.success(updateExpressionCompleted[Math.floor(Math.random() * 5)]);
      } else {
        toast.success(updateExpressionCanceled[Math.floor(Math.random() * 4)]);
      }
    } catch (error) {
      console.error("Failed to update todo:", error);
      toast.error("Sorry bruh can't update yo task rn. Try Again");
    }
  }

  return (
    <Dialog>
      <Item variant="outline">
        <ItemContent>
          <DialogTrigger className="text-start">
            <ItemTitle
              className={completed ? "line-through text-muted-foreground" : ""}
            >
              {title}
            </ItemTitle>
          </DialogTrigger>
        </ItemContent>
        <ItemActions>
          <Button
            size="sm"
            onClick={handleUpdate}
            disabled={updateTodo.isPending}
            variant={completed ? "outline" : "default"}
          >
            {updateTodo.isPending ? (
              <Spinner />
            ) : completed ? (
              <>
                <Undo className="w-4 h-4" />
              </>
            ) : (
              <>
                <Check className="w-4 h-4" />
              </>
            )}
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={handleDelete}
            disabled={deleteTodo.isPending}
          >
            {deleteTodo.isPending ? <Spinner /> : <Trash />}
          </Button>
        </ItemActions>
      </Item>

      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold">{title}</DialogTitle>
          <DialogDescription className="text-base mt-2">
            {description}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {/* Status Badge */}
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium">Status:</span>
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                completed
                  ? "bg-secondary text-secondary-foreground"
                  : "bg-destructive"
              }`}
            >
              {completed ? (
                <>
                  <Check className="w-3 h-3 mr-1" />
                  Completed
                </>
              ) : (
                <>
                  <Clock className="w-3 h-3 mr-1" />
                  In Progress
                </>
              )}
            </span>
          </div>

          {/* Date Information */}
          <div className="grid grid-cols-1 gap-3 text-sm">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">Created:</span>
              <span>
                {new Date(created_at).toLocaleString("en-TR", date_options)}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">Updated:</span>
              <span>
                {new Date(updated_at).toLocaleString("en-TR", date_options)}
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              variant="destructive"
              className="flex-1 gap-2"
              onClick={handleDelete}
              disabled={deleteTodo.isPending}
            >
              {deleteTodo.isPending ? (
                <Spinner />
              ) : (
                <Trash className="w-4 h-4" />
              )}
              {deleteTodo.isPending ? "Deleting..." : "Delete"}
            </Button>
            <Button
              className="flex-1 gap-2"
              onClick={handleUpdate}
              disabled={updateTodo.isPending}
              variant={completed ? "outline" : "default"}
            >
              {updateTodo.isPending ? (
                <Spinner />
              ) : completed ? (
                <>
                  <Undo className="w-4 h-4" />
                  Mark Incomplete
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  Mark Completed
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
