
import { object, z } from "zod";
import { update } from './user.repository';

export const createUserSchema = z.object({
  name: z
    .string({ error: "Name must be a string" })
    .trim()
    .min(1, { error: "Name is required" })
    .max(255, { error: "Name cannot exceed 255 characters" }),

  age: z
    .number({ error: "Age must be a number" })
    .int({ error: "Age must be an integer" })
    .min(0, { error: "Age cannot be negative" }),

  email: z
    .email({ error: "Please provide a valid email address" })
    .max(255, { error: "Email cannot exceed 255 characters" })
    .toLowerCase(),

  phone: z
    .string({ error: "Phone number must be a string" })
    .min(11, { error: "Phone number must be at least 11 characters" })
    .max(15, { error: "Phone number cannot exceed 15 characters" }),
});

export const updateUserSchema = createUserSchema.exactPartial().
refine((data)=> Object.keys(data).length>0,
{error:"send at least one filed to update",})
export type CreateUserInputType = z.infer<typeof createUserSchema>

export type UpdateUserInputType = z.infer<typeof updateUserSchema>