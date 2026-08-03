import { z } from "zod";

import { positiveIdSchema } from "@/validators/common";

export const restaurantIdSchema = positiveIdSchema;

export const createRestaurantSchema = z.object({
  email: z.string().email(),
  name: z.string().trim().min(1).nullable().optional(),
  phone: z.string().trim().min(1).nullable().optional(),
  address: z.string().trim().min(1).nullable().optional(),
  latitude: z.number().finite().nullable().optional(),
  longitude: z.number().finite().nullable().optional(),
  themeColor: z.string().trim().min(1).nullable().optional(),
  coverImage: z.string().trim().min(1).nullable().optional(),
  currency: z.string().trim().min(1).nullable().optional(),
  language: z.string().trim().min(1).nullable().optional(),
});

export const updateRestaurantSchema = createRestaurantSchema
  .partial()
  .refine((value) => Object.keys(value).length > 0, {
    message: "At least one field is required",
  });

export type CreateRestaurantInput = z.infer<typeof createRestaurantSchema>;
export type UpdateRestaurantInput = z.infer<typeof updateRestaurantSchema>;
