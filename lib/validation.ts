import { z } from "zod";

export const signUpSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(100),
  email: z.string().trim().toLowerCase().email("Enter a valid email address").max(254),
  phone: z.string().trim().max(20).optional(),
  password: z.string().min(8, "Use at least 8 characters").max(72, "Password is too long"),
  ageConfirmed: z.boolean().refine((v) => v === true, { message: "You must be 18 or older" }),
  termsAccepted: z.boolean().refine((v) => v === true, { message: "You must accept the Terms" }),
});

export const signInSchema = z.object({
  email: z.string().trim().toLowerCase().email("Enter a valid email address").max(254),
  password: z.string().min(8, "Use at least 8 characters").max(72, "Password is too long"),
})