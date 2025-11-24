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

export interface TodoItemProps {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  created_at: Date;
  updated_at: Date;
}

const date_options: Intl.DateTimeFormatOptions = {
  year: "numeric",
  month: "numeric",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
};

export default function TodoItem({
  title,
  description,
  completed,
  created_at,
  updated_at,
}: TodoItemProps) {
  return (
    <Dialog>
      <Item variant="outline">
        <ItemContent>
          <DialogTrigger className="text-start">
            <ItemTitle>{title}</ItemTitle>
          </DialogTrigger>
        </ItemContent>
        <ItemActions>
          <Button size="sm">
            <Check />
          </Button>
          <Button variant="destructive" size="sm">
            <Trash />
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
              <span>{created_at.toLocaleString("en-TR", date_options)}</span>
            </div>
            <div className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">Updated:</span>
              <span>{updated_at.toLocaleString("en-TR", date_options)}</span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              variant="destructive"
              className="flex-1 gap-2"
              onClick={() => {
                /* Add delete handler */
              }}
            >
              <Trash className="w-4 h-4" />
              Delete
            </Button>
            <Button
              className="flex-1 gap-2"
              onClick={() => {
                /* Add complete handler */
              }}
              variant={completed ? "outline" : "default"}
            >
              {completed ? (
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
