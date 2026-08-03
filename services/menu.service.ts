import type { MenuItem as MenuItemRecord } from "@/app/generated/prisma/client";

import { NotFoundError, ValidationError } from "@/lib/errors";
import {
  buildPublicRestaurantLogo,
  type MenuDetailsDTO,
  type MenuItemDTO as PublicMenuItemDTO,
  type MenuListResponseDTO,
} from "@/types/api";
import * as categoryRepository from "@/repositories/category.repository";
import * as restaurantRepository from "@/repositories/restaurant.repository";
import * as menuRepository from "@/repositories/menu.repository";
import {
  createMenuItemSchema,
  menuQuerySchema,
  menuItemIdSchema,
  type MenuQueryInput,
  type CreateMenuItemInput,
  type UpdateMenuItemInput,
  updateMenuItemSchema,
} from "@/validators/menu.validator";
import type { MenuItemDTO } from "@/types";

function toMenuItemDto(menuItem: MenuItemRecord): MenuItemDTO {
  return { ...menuItem };
}

function toPublicMenuItemDto(menuItem: menuRepository.PublicMenuItemRecord): PublicMenuItemDTO {
  return {
    id: menuItem.id,
    name: menuItem.name,
    description: menuItem.description,
    price: menuItem.price,
    image: menuItem.image,
    popular: menuItem.popular,
    available: menuItem.available,
  };
}

function toMenuListResponse(
  items: menuRepository.PublicMenuItemRecord[],
  total: number,
  page: number,
  limit: number,
): MenuListResponseDTO {
  const pages = total === 0 ? 0 : Math.ceil(total / limit);

  return {
    items: items.map(toPublicMenuItemDto),
    pagination: {
      page,
      limit,
      total,
      pages,
    },
  };
}

function parseMenuQuery(input: URLSearchParams): MenuQueryInput {
  const result = menuQuerySchema.safeParse(Object.fromEntries(input.entries()));

  if (!result.success) {
    throw new ValidationError(result.error.issues[0]?.message ?? "Invalid query parameters");
  }

  return result.data;
}

export async function getMenu(query: URLSearchParams): Promise<MenuListResponseDTO> {
  const restaurant = await restaurantRepository.findRestaurant();

  if (!restaurant) {
    throw new NotFoundError("Restaurant not found");
  }

  const filters = parseMenuQuery(query);
  let categoryIds: number[] | undefined;

  if (filters.category) {
    const category = await categoryRepository.findCategoryByName(restaurant.id, filters.category);

    if (!category) {
      return toMenuListResponse([], 0, filters.page, filters.limit);
    }

    categoryIds = [category.id];
  }

  const result = await menuRepository.findMenu({
    restaurantId: restaurant.id,
    categoryIds,
    search: filters.search,
    popular: filters.popular,
    available: filters.available,
    sort: filters.sort,
    page: filters.page,
    limit: filters.limit,
  });

  return toMenuListResponse(result.items, result.total, filters.page, filters.limit);
}

function toPublicMenuDetailsDto(
  menuItem: menuRepository.PublicMenuDetailsRecord,
  restaurant: NonNullable<Awaited<ReturnType<typeof restaurantRepository.findById>>>,
  category: { id: number; name: string },
  related: menuRepository.PublicMenuItemRecord[],
): MenuDetailsDTO {
  return {
    ...toPublicMenuItemDto(menuItem),
    category,
    restaurant: {
      id: restaurant.id,
      name: restaurant.name ?? "Restaurant",
      logo: buildPublicRestaurantLogo(restaurant.name ?? "Restaurant"),
      coverImage: restaurant.coverImage,
      phone: restaurant.phone,
      address: restaurant.address,
      themeColor: restaurant.themeColor ?? "#D62828",
      currency: restaurant.currency ?? "ETB",
      language: restaurant.language ?? "en",
    },
    related: related.map(toPublicMenuItemDto),
  };
}

export async function getMenuItem(id: string): Promise<MenuDetailsDTO> {
  const parsedId = menuItemIdSchema.safeParse(id);

  if (!parsedId.success) {
    throw new ValidationError("Menu item id must be a positive integer");
  }

  const restaurant = await restaurantRepository.findRestaurant();

  if (!restaurant) {
    throw new NotFoundError("Restaurant not found");
  }

  const menuItem = await menuRepository.findMenuById(parsedId.data, restaurant.id);

  if (!menuItem) {
    throw new NotFoundError("Menu item not found");
  }

  const category = await categoryRepository.findCategoryById(restaurant.id, menuItem.categoryId);

  if (!category) {
    throw new NotFoundError("Category not found");
  }

  const relatedItems = await menuRepository.findRelatedItems(
    restaurant.id,
    menuItem.categoryId,
    menuItem.id,
  );
  const restaurantRecord = await restaurantRepository.findById(menuItem.restaurantId);

  if (!restaurantRecord) {
    throw new NotFoundError("Restaurant not found");
  }

  return toPublicMenuDetailsDto(menuItem, restaurantRecord, category, relatedItems);
}

export async function listMenuItems(): Promise<MenuItemDTO[]> {
  const menuItems = await menuRepository.findAll();
  return menuItems.map(toMenuItemDto);
}

export async function getMenuItemById(id: number): Promise<MenuItemDTO> {
  const parsedId = menuItemIdSchema.parse(id);
  const menuItem = await menuRepository.findById(parsedId);

  if (!menuItem) {
    throw new NotFoundError("Menu item not found");
  }

  return toMenuItemDto(menuItem);
}

export async function createMenuItem(input: CreateMenuItemInput): Promise<MenuItemDTO> {
  const validatedInput = createMenuItemSchema.parse(input);
  const menuItem = await menuRepository.create(validatedInput);

  return toMenuItemDto(menuItem);
}

export async function updateMenuItem(
  id: number,
  input: UpdateMenuItemInput,
): Promise<MenuItemDTO> {
  const parsedId = menuItemIdSchema.parse(id);
  const validatedInput = updateMenuItemSchema.parse(input);
  const existingMenuItem = await menuRepository.findById(parsedId);

  if (!existingMenuItem) {
    throw new NotFoundError("Menu item not found");
  }

  const menuItem = await menuRepository.update(parsedId, validatedInput);
  return toMenuItemDto(menuItem);
}

export async function deleteMenuItem(id: number): Promise<MenuItemDTO> {
  const parsedId = menuItemIdSchema.parse(id);
  const existingMenuItem = await menuRepository.findById(parsedId);

  if (!existingMenuItem) {
    throw new NotFoundError("Menu item not found");
  }

  const menuItem = await menuRepository.remove(parsedId);
  return toMenuItemDto(menuItem);
}

export async function listMenuItemsByCategory(categoryId: number): Promise<MenuItemDTO[]> {
  const menuItems = await menuRepository.findByCategory(categoryId);
  return menuItems.map(toMenuItemDto);
}
