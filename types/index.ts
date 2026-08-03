export type Identifier = number;

export type PaginationQuery = {
  page: number;
  pageSize: number;
};

export type RestaurantDTO = {
  id: number;
  email: string;
  name: string | null;
  phone: string | null;
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  themeColor: string | null;
  coverImage: string | null;
  currency: string | null;
  language: string | null;
  createdAt: Date;
  updatedAt: Date;
};

export type CategoryDTO = {
  id: number;
  restaurantId: number;
  name: string;
  displayOrder: number | null;
  icon: string | null;
  isVisible: boolean;
};

export type MenuItemDTO = {
  id: number;
  restaurantId: number;
  categoryId: number;
  name: string;
  description: string | null;
  price: number;
  image: string | null;
  discountPrice: number | null;
  available: boolean;
  popular: boolean;
  newItem: boolean;
  vegeterian: boolean;
  vegan: boolean;
  spicy: boolean;
  prepTime: number | null;
  isVisible: boolean;
  displayOrder: number | null;
};
