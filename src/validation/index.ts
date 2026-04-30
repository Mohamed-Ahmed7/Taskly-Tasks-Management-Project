import * as z from "zod";

export const registerSchema = z
  .object({
    fullName: z
      .string()
      .trim()
      .nonempty("Full Name is required.")
      .min(3, "Full Name should be at-least 3 characters.")
      .max(50, "Full Name should be less than or equal to 50 characters.")
      .regex(
        /^[\p{L}]+(?:\s[\p{L}]+)*$/u,
        "Full Name must contain letters only and no special characters, numbers, or emojis",
      ),
    email: z.email("Email Invalid."),
    jobTitle: z.string().trim().optional(),
    password: z
      .string()
      .min(8, "8-64 characters.")
      .max(64, "8-64 characters.")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])\S+$/,
        "Password is not strong enough",
      ),
    confirmPassword: z.string().min(1, "Confirm password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });
export const loginSchema = z.object({
  email: z.email("Email Invalid."),
  password: z
    .string()
    .min(8, "8-64 characters.")
    .max(64, "8-64 characters.")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])\S+$/,
      "Password is not strong enough",
    ),
});
