import { z } from 'zod';
export const emailSchema = z.string().email('Enter a valid email');
export const passwordSchema = z
  .string()
  .min(8, 'Password must be at least 8 characters');
export const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});
export const signupSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});
