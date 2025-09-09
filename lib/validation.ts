import z from "zod";

export const signUpSchema = z.object({
  email: z.email(),
  password: z.string().min(1, "Password is required"),
  username: z.string().min(1, "Username is required")
});

export const signInSchema = z.object({
  email: z.email(),
  password: z.string().min(1, "Password is required")
});

export const createPostSchema = z.object({
  title: z.string(),
  content: z.string()
});

export const createCommentSchema = z.object({
  content: z.string().min(1, "The content is required")
});
