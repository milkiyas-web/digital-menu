import type { Restaurant as RestaurantRecord } from "@/app/generated/prisma/client";

import { NotFoundError } from "@/lib/errors";
import { buildPublicRestaurantLogo, type RestaurantDTO as PublicRestaurantDTO } from "@/types/api";
import * as restaurantRepository from "@/repositories/restaurant.repository";
import {
  createRestaurantSchema,
  restaurantIdSchema,
  type CreateRestaurantInput,
  type UpdateRestaurantInput,
  updateRestaurantSchema,
} from "@/validators/restaurant.validator";
import type { RestaurantDTO } from "@/types";

function toRestaurantDto(restaurant: RestaurantRecord): RestaurantDTO {
  return { ...restaurant };
}

function toPublicRestaurantDto(restaurant: restaurantRepository.PublicRestaurantRecord): PublicRestaurantDTO {
  return {
    id: restaurant.id,
    name: restaurant.name ?? "Restaurant",
    logo: buildPublicRestaurantLogo(restaurant.name ?? "Restaurant"),
    coverImage: restaurant.coverImage,
    phone: restaurant.phone,
    address: restaurant.address,
    themeColor: restaurant.themeColor ?? "#D62828",
    currency: restaurant.currency ?? "ETB",
    language: restaurant.language ?? "en",
  };
}

export async function getRestaurant(): Promise<PublicRestaurantDTO> {
  const restaurant = await restaurantRepository.findRestaurant();

  if (!restaurant) {
    console.error("Restaurant not found");
    throw new NotFoundError("Restaurant not found");
  }

  return toPublicRestaurantDto(restaurant);
}

export async function listRestaurants(): Promise<RestaurantDTO[]> {
  const restaurants = await restaurantRepository.findAll();
  return restaurants.map(toRestaurantDto);
}

export async function getRestaurantById(id: number): Promise<RestaurantDTO> {
  const parsedId = restaurantIdSchema.parse(id);
  const restaurant = await restaurantRepository.findById(parsedId);

  if (!restaurant) {
    throw new NotFoundError("Restaurant not found");
  }

  return toRestaurantDto(restaurant);
}

export async function createRestaurant(input: CreateRestaurantInput): Promise<RestaurantDTO> {
  const validatedInput = createRestaurantSchema.parse(input);
  const restaurant = await restaurantRepository.create(validatedInput);

  return toRestaurantDto(restaurant);
}

export async function updateRestaurant(
  id: number,
  input: UpdateRestaurantInput,
): Promise<RestaurantDTO> {
  const parsedId = restaurantIdSchema.parse(id);
  const validatedInput = updateRestaurantSchema.parse(input);
  const existingRestaurant = await restaurantRepository.findById(parsedId);

  if (!existingRestaurant) {
    throw new NotFoundError("Restaurant not found");
  }

  const restaurant = await restaurantRepository.update(parsedId, validatedInput);
  return toRestaurantDto(restaurant);
}

export async function deleteRestaurant(id: number): Promise<RestaurantDTO> {
  const parsedId = restaurantIdSchema.parse(id);
  const existingRestaurant = await restaurantRepository.findById(parsedId);

  if (!existingRestaurant) {
    throw new NotFoundError("Restaurant not found");
  }

  const restaurant = await restaurantRepository.remove(parsedId);
  return toRestaurantDto(restaurant);
}
