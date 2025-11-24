import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Textarea } from "./ui/textarea";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { useForm } from "@tanstack/react-form";
import { todoFormSchema } from "@/lib/todo-form-schema";
import { Field, FieldError, FieldGroup, FieldLabel } from "./ui/field";
import { useCreateTodo } from "@/lib/use-todos";
import { toast } from "sonner";

const expressions = [
  "Ah shit here we go again",
  "Aw hell nawww",
  "Ain't nobody got time for that!",
  "This shit again?",
];

export default function TodoInput() {
  const createTodoMutation = useCreateTodo();

  const form = useForm({
    defaultValues: {
      title: "",
      description: "",
    },
    validators: {
      onSubmit: todoFormSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        await createTodoMutation.mutateAsync(value);
        form.reset();
        toast.success(expressions[Math.floor(Math.random() * 4)]);
      } catch (error) {
        toast.success("Sorry bruh can't make a rn. Try again.");
      }
    },
  });

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-center">
          Add something you've procastinated for too long
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <form
          id="todo-form"
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <FieldGroup>
            <form.Field
              name="title"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Title</FieldLabel>
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder="Study for 1 hour"
                      autoComplete="off"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            />
            <form.Field
              name="description"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid}>
                    <FieldLabel htmlFor={field.name}>Description</FieldLabel>
                    <Textarea
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder="Make a summary for chapter 7"
                      autoComplete="off"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            />
          </FieldGroup>
        </form>
      </CardContent>
      <CardFooter>
        <Button
          className="flex-1"
          type="submit"
          form="todo-form"
          disabled={form.state.isSubmitting}
        >
          Submit
        </Button>
      </CardFooter>
    </Card>
  );
}
