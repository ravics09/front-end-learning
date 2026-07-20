import { z } from "zod";

/**
 * Single source of truth for validation. Zod gives us typed, declarative
 * rules and clear per-field messages, reused by react-hook-form's resolver.
 */
export const registrationSchema = z
  .object({
    username: z.string().min(3, "At least 3 characters"),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(8, "At least 8 characters"),
    confirm: z.string(),
  })
  .refine((data) => data.password === data.confirm, {
    path: ["confirm"],
    message: "Passwords do not match",
  });
