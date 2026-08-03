import { z } from "zod";

export const positiveIdSchema = z.coerce.number().int().positive();

export const nonEmptyTrimmedString = (message: string) =>
  z.string().trim().min(1, message);
