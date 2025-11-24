import { z } from "zod";

export const editVideoInfoSchema = z.object({
  title: z.string().min(5, { message: "Title is required" }),
  description: z.string().min(50, { message: "Description must be at least 50 characters" }),
});

