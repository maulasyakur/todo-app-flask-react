import z from "zod";

export const todoFormSchema = z.object({
  title: z.string().min(1, "You can't do nothing duh..."),
  description: z.string(),
});
