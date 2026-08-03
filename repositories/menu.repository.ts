import type { MenuItem as MenuItemRecord, Prisma } from "@/app/generated/prisma/client";

import { prisma } from "@/lib/prisma";

const publicMenuItemSelect = {
  id: true,
  name: true,
  description: true,
  price: true,
  image: true,
  popular: true,
  available: true,
} satisfies Prisma.MenuItemSelect;

const publicMenuDetailsSelect = {
  id: true,
  restaurantId: true,
  categoryId: true,
  name: true,
  description: true,
  price: true,
  image: true,
  popular: true,
  available: true,
} satisfies Prisma.MenuItemSelect;

export type PublicMenuItemRecord = Prisma.MenuItemGetPayload<{
  select: typeof publicMenuItemSelect;
}>;

export type PublicMenuDetailsRecord = Prisma.MenuItemGetPayload<{
  select: typeof publicMenuDetailsSelect;
}>;

export type MenuSort = "price" | "name" | "newest" | "displayOrder";

export type MenuFilters = {
  restaurantId: number;
  categoryIds?: number[];
  search?: string;
  popular?: boolean;
  available?: boolean;
  sort?: MenuSort;
  page: number;
  limit: number;
};

export async function findAll(): Promise<MenuItemRecord[]> {
  return prisma.menuItem.findMany({ orderBy: [{ restaurantId: "asc" }, { displayOrder: "asc" }] });
}

export async function findMenu({
  restaurantId,
  categoryIds,
  search,
  popular,
  available,
  sort = "displayOrder",
  page,
  limit,
}: MenuFilters): Promise<{ items: PublicMenuItemRecord[]; total: number }> {
  const where: Prisma.MenuItemWhereInput = {
    restaurantId,
    isVisible: true,
    ...(typeof popular === "boolean" ? { popular } : {}),
    ...(typeof available === "boolean" ? { available } : {}),
    ...(categoryIds && categoryIds.length
      ? {
          categoryId: {
            in: categoryIds,
          },
        }
      : {}),
    ...(search
      ? {
          OR: [
            {
              name: {
                contains: search,
                mode: "insensitive",
              },
            },
            {
              description: {
                contains: search,
                mode: "insensitive",
              },
            },
          ],
        }
      : {}),
  };

  const orderBy: Prisma.MenuItemOrderByWithRelationInput[] =
    sort === "price"
      ? [{ price: "asc" }, { displayOrder: "asc" }, { id: "asc" }]
      : sort === "name"
        ? [{ name: "asc" }, { displayOrder: "asc" }, { id: "asc" }]
        : sort === "newest"
          ? [{ id: "desc" }]
          : [{ displayOrder: "asc" }, { id: "asc" }];

  const [items, total] = await prisma.$transaction([
    prisma.menuItem.findMany({
      where,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
      select: publicMenuItemSelect,
    }),
    prisma.menuItem.count({ where }),
  ]);

  return { items, total };
}

export async function findMenuById(
  id: number,
  restaurantId: number,
): Promise<PublicMenuDetailsRecord | null> {
  return prisma.menuItem.findFirst({
    where: {
      id,
      restaurantId,
      isVisible: true,
    },
    select: publicMenuDetailsSelect,
  });
}

export async function findRelatedItems(
  restaurantId: number,
  categoryId: number,
  excludeId: number,
  limit = 4,
): Promise<PublicMenuItemRecord[]> {
  return prisma.menuItem.findMany({
    where: {
      restaurantId,
      categoryId,
      id: {
        not: excludeId,
      },
      isVisible: true,
    },
    orderBy: [{ popular: "desc" }, { displayOrder: "asc" }, { id: "asc" }],
    take: limit,
    select: publicMenuItemSelect,
  });
}

export async function findById(id: number): Promise<MenuItemRecord | null> {
  return prisma.menuItem.findUnique({ where: { id } });
}

export async function create(data: Prisma.MenuItemCreateInput): Promise<MenuItemRecord> {
  return prisma.menuItem.create({ data });
}

export async function update(id: number, data: Prisma.MenuItemUpdateInput): Promise<MenuItemRecord> {
  return prisma.menuItem.update({ where: { id }, data });
}

export async function remove(id: number): Promise<MenuItemRecord> {
  return prisma.menuItem.delete({ where: { id } });
}

export async function findByCategory(categoryId: number): Promise<MenuItemRecord[]> {
  return prisma.menuItem.findMany({
    where: { categoryId },
    orderBy: { displayOrder: "asc" },
  });
}
