import { z } from "zod";

// Email validation with proper format checking
export const emailSchema = z
  .string()
  .min(1, "Email is required")
  .email("Please enter a valid email address")
  .toLowerCase()
  .trim();

// Password validation with strength requirements
export const passwordSchema = z
  .string()
  .min(8, "Password must be at least 8 characters")
  .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
  .regex(/[a-z]/, "Password must contain at least one lowercase letter")
  .regex(/[0-9]/, "Password must contain at least one number")
  .regex(/[^A-Za-z0-9]/, "Password must contain at least one special character");

// Name validation
export const nameSchema = z
  .string()
  .min(2, "Name must be at least 2 characters")
  .max(50, "Name must be less than 50 characters")
  .trim()
  .regex(/^[a-zA-Z\s]+$/, "Name can only contain letters and spaces");

// Registration schema
export const registerSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
  name: nameSchema,
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

// Login schema
export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required"),
});

// Preference schema
export const preferenceSchema = z.object({
  gender: z.enum(["male", "female", "all"], {
    errorMap: () => ({ message: "Please select a gender preference" }),
  }),
  size: z.enum(["XS", "S", "M", "L", "XL", "XXL"], {
    errorMap: () => ({ message: "Please select a size" }),
  }),
});

// Clothes schema for admin
export const clothesSchema = z.object({
  name: z.string().min(2, "Name is required").max(100).trim(),
  description: z.string().max(500).optional(),
  price: z.number().positive("Price must be a positive number"),
  imageUrl: z.string().url().optional().or(z.literal("")),
  gender: z.enum(["male", "female", "unisex"]),
  categoryId: z.string().min(1, "Category is required"),
  isFeatured: z.boolean().default(false),
  sizes: z.array(z.object({
    size: z.enum(["XS", "S", "M", "L", "XL", "XXL"]),
    stock: z.number().int().min(0),
  })).min(1, "At least one size is required"),
});

// Category schema
export const categorySchema = z.object({
  name: z.string().min(2, "Name is required").max(50).trim(),
  description: z.string().max(200).optional(),
  imageUrl: z.string().url().optional().or(z.literal("")),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type PreferenceInput = z.infer<typeof preferenceSchema>;
export type ClothesInput = z.infer<typeof clothesSchema>;
export type CategoryInput = z.infer<typeof categorySchema>;
