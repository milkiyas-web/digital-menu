import type { Category as CategoryRecord } from "@/app/generated/prisma/client";

import { NotFoundError } from "@/lib/errors";
import { type CategoryDTO as PublicCategoryDTO } from "@/types/api";
import * as categoryRepository from "@/repositories/category.repository";
import * as restaurantRepository from "@/repositories/restaurant.repository";
import {
  categoryIdSchema,
  createCategorySchema,
  type CreateCategoryInput,
  type UpdateCategoryInput,
  updateCategorySchema,
} from "@/validators/category.validator";
import type { CategoryDTO } from "@/types";

function toCategoryDto(category: CategoryRecord): CategoryDTO {
  return { ...category };
}

const VALID_ICONS = [
  "utensils",
  "croissant",
  "sandwich",
  "glass",
  "sparkles",
  "apple",
  "coffee",
  "chef",
  "pizza",
  "cup",
] as const;

type CategoryIcon = (typeof VALID_ICONS)[number];

function isCategoryIcon(value: string | null): value is CategoryIcon {
  return value !== null && VALID_ICONS.includes(value as CategoryIcon);
}

function toPublicCategoryDto(
  category: categoryRepository.PublicCategoryRecord,
  count: number,
): PublicCategoryDTO {
  return {
    id: category.id,
    name: category.name,
    count,
    icon: isCategoryIcon(category.icon) ? category.icon : null,
  };
}
export async function getCategories(): Promise<PublicCategoryDTO[]> {
  const restaurant = await restaurantRepository.findRestaurant();

  if (!restaurant) {
    throw new NotFoundError("Restaurant not found");
  }

  const categories = await categoryRepository.findVisibleCategories(restaurant.id);
  const counts = await categoryRepository.countVisibleMenuItemsByCategoryIds(
    restaurant.id,
    categories.map((category) => category.id),
  );
  const countsByCategoryId = new Map(counts.map((count) => [count.categoryId, count._count._all]));

  return categories.map((category) =>
    toPublicCategoryDto(category, countsByCategoryId.get(category.id) ?? 0),
  );
}

export async function listCategories(): Promise<CategoryDTO[]> {
  const categories = await categoryRepository.findAll();
  return categories.map(toCategoryDto);
}

export async function getCategoryById(id: number): Promise<CategoryDTO> {
  const parsedId = categoryIdSchema.parse(id);
  const category = await categoryRepository.findById(parsedId);

  if (!category) {
    throw new NotFoundError("Category not found");
  }

  return toCategoryDto(category);
}

export async function createCategory(input: CreateCategoryInput): Promise<CategoryDTO> {
  const validatedInput = createCategorySchema.parse(input);
  const category = await categoryRepository.create(validatedInput);

  return toCategoryDto(category);
}

export async function updateCategory(
  id: number,
  input: UpdateCategoryInput,
): Promise<CategoryDTO> {
  const parsedId = categoryIdSchema.parse(id);
  const validatedInput = updateCategorySchema.parse(input);
  const existingCategory = await categoryRepository.findById(parsedId);

  if (!existingCategory) {
    throw new NotFoundError("Category not found");
  }

  const category = await categoryRepository.update(parsedId, validatedInput);
  return toCategoryDto(category);
}

export async function deleteCategory(id: number): Promise<CategoryDTO> {
  const parsedId = categoryIdSchema.parse(id);
  const existingCategory = await categoryRepository.findById(parsedId);

  if (!existingCategory) {
    throw new NotFoundError("Category not found");
  }

  const category = await categoryRepository.remove(parsedId);
  return toCategoryDto(category);
}

export async function listCategoriesByRestaurant(restaurantId: number): Promise<CategoryDTO[]> {
  const categories = await categoryRepository.findByRestaurantId(restaurantId);
  return categories.map(toCategoryDto);
}
