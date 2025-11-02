import { z } from "zod";

export const serviceSchema = z.object({
  name: z.string().min(2, "Name is required"),
  category: z.string().min(2, "Category is required"),
  rate: z.number().min(1, "Rate must be positive"),
});

export type ServiceForm = z.infer<typeof serviceSchema>;
