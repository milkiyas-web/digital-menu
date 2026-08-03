import { z } from "zod";

import { positiveIdSchema } from "@/validators/common";

export const menuItemIdSchema = positiveIdSchema;

const booleanFromQuery = z
  .union([z.string(), z.boolean()])
  .optional()
  .transform((value) => {
    if (typeof value === "boolean") {
      return value;
    }

    if (typeof value === "string") {
      return value.toLowerCase() === "true";
    }

    return undefined;
  });

const sortValues = z.enum(["price", "name", "newest", "displayOrder"]);

export const menuQuerySchema = z.object({
  category: z.string().trim().min(1).optional(),
  search: z.string().trim().min(1).optional(),
  sort: sortValues.default("displayOrder"),
  popular: booleanFromQuery,
  available: booleanFromQuery,
  page: z.coerce.number().int().positive().default(1),
  limit: z.coerce.number().int().positive().max(100).default(20),
});

export const createMenuItemSchema = z.object({
  restaurantId: positiveIdSchema,
  categoryId: positiveIdSchema,
  name: z.string().trim().min(1),
  description: z.string().trim().min(1).nullable().optional(),
  price: z.number().nonnegative(),
  image: z.string().trim().min(1).nullable().optional(),
  discountPrice: z.number().nonnegative().nullable().optional(),
  available: z.boolean().optional(),
  popular: z.boolean().optional(),
  newItem: z.boolean().optional(),
  vegeterian: z.boolean().optional(),
  vegan: z.boolean().optional(),
  spicy: z.boolean().optional(),
  prepTime: z.number().int().nonnegative().nullable().optional(),
  isVisible: z.boolean().optional(),
  displayOrder: z.number().int().nullable().optional(),
});

export const updateMenuItemSchema = createMenuItemSchema
  .partial()
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one field is required",
  });

export type CreateMenuItemInput = z.infer<typeof createMenuItemSchema>;
export type UpdateMenuItemInput = z.infer<typeof updateMenuItemSchema>;
export type MenuQueryInput = z.infer<typeof menuQuerySchema>;

