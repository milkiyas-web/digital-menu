import type { Prisma, Restaurant as RestaurantRecord } from "@/app/generated/prisma/client";

import { prisma } from "@/lib/prisma";

const publicRestaurantSelect = {
  id: true,
  name: true,
  phone: true,
  address: true,
  themeColor: true,
  coverImage: true,
  currency: true,
  language: true,
} satisfies Prisma.RestaurantSelect;

export type PublicRestaurantRecord = Prisma.RestaurantGetPayload<{
  select: typeof publicRestaurantSelect;
}>;

export async function findAll(): Promise<RestaurantRecord[]> {
  return prisma.restaurant.findMany({ orderBy: { createdAt: "desc" } });
}

export async function findRestaurant(): Promise<PublicRestaurantRecord | null> {
  return prisma.restaurant.findFirst({
    orderBy: { id: "asc" },
    select: publicRestaurantSelect,
  });
}

export async function findById(id: number): Promise<RestaurantRecord | null> {
  return prisma.restaurant.findUnique({ where: { id } });
}

export async function create(data: Prisma.RestaurantCreateInput): Promise<RestaurantRecord> {
  return prisma.restaurant.create({ data });
}

export async function update(
  id: number,
  data: Prisma.RestaurantUpdateInput,
): Promise<RestaurantRecord> {
  return prisma.restaurant.update({ where: { id }, data });
}

export async function remove(id: number): Promise<RestaurantRecord> {
  return prisma.restaurant.delete({ where: { id } });
}
