
import { z } from "zod";

export const createUserSchema = z.object({
  name: z.string().trim().min(1).max(255),

  age: z.number().int().min(0),

  email: z.email().max(255).toLowerCase(),

  phone: z.string().min(11).max(15),
});
