import { z } from "zod";

import { positiveIdSchema } from "@/validators/common";

export const categoryIdSchema = positiveIdSchema;

export const createCategorySchema = z.object({
  restaurantId: positiveIdSchema,
  name: z.string().trim().min(1),
  displayOrder: z.number().int().optional().nullable(),
  icon: z.string().trim().min(1).optional().nullable(),
  isVisible: z.boolean().optional(),
});

export const updateCategorySchema = createCategorySchema
  .partial()
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one field is required",
  });

export type CreateCategoryInput = z.infer<typeof createCategorySchema>;
export type UpdateCategoryInput = z.infer<typeof updateCategorySchema>;
