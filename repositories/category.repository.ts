import type { Category as CategoryRecord, Prisma } from "@/app/generated/prisma/client";

import { prisma } from "@/lib/prisma";

const publicCategorySelect = {
  id: true,
  name: true,
  displayOrder: true,
  icon: true,
} satisfies Prisma.CategorySelect;

export type PublicCategoryRecord = Prisma.CategoryGetPayload<{
  select: typeof publicCategorySelect;
}>;

export type CategoryCountRecord = {
  categoryId: number;
  _count: { _all: number };
};

export async function findAll(): Promise<CategoryRecord[]> {
  return prisma.category.findMany({ orderBy: [{ restaurantId: "asc" }, { displayOrder: "asc" }] });
}

export async function findVisibleCategories(restaurantId: number): Promise<PublicCategoryRecord[]> {
  return prisma.category.findMany({
    where: {
      restaurantId,
      isVisible: true,
    },
    orderBy: [{ displayOrder: "asc" }, { id: "asc" }],
    select: publicCategorySelect,
  });
}

export async function findCategoryByName(
  restaurantId: number,
  name: string,
): Promise<{ id: number; name: string } | null> {
  return prisma.category.findFirst({
    where: {
      restaurantId,
      name: {
        equals: name,
        mode: "insensitive",
      },
      isVisible: true,
    },
    select: {
      id: true,
      name: true,
    },
  });
}

export async function findCategoryById(
  restaurantId: number,
  id: number,
): Promise<{ id: number; name: string } | null> {
  return prisma.category.findFirst({
    where: {
      restaurantId,
      id,
      isVisible: true,
    },
    select: {
      id: true,
      name: true,
    },
  });
}

export async function countVisibleMenuItemsByCategoryIds(
  restaurantId: number,
  categoryIds: number[],
): Promise<CategoryCountRecord[]> {
  if (!categoryIds.length) {
    return [];
  }

  const counts = await prisma.menuItem.groupBy({
    by: ["categoryId"],
    where: {
      restaurantId,
      categoryId: {
        in: categoryIds,
      },
      isVisible: true,
    },
    _count: {
      _all: true,
    },
  } as never);

  return counts as CategoryCountRecord[];
}

export async function findById(id: number): Promise<CategoryRecord | null> {
  return prisma.category.findUnique({ where: { id } });
}

export async function create(data: Prisma.CategoryCreateInput): Promise<CategoryRecord> {
  return prisma.category.create({ data });
}

export async function update(id: number, data: Prisma.CategoryUpdateInput): Promise<CategoryRecord> {
  return prisma.category.update({ where: { id }, data });
}

export async function remove(id: number): Promise<CategoryRecord> {
  return prisma.category.delete({ where: { id } });
}

export async function findByRestaurantId(restaurantId: number): Promise<CategoryRecord[]> {
  return prisma.category.findMany({
    where: { restaurantId },
    orderBy: { displayOrder: "asc" },
  });
}
