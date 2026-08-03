export type RestaurantDTO = {
  id: number;
  name: string;
  logo: string | null;
  coverImage: string | null;
  phone: string | null;
  address: string | null;
  themeColor: string;
  currency: string;
  language: string;
};
export const CATEGORY_ICON_NAMES = [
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

export type CategoryIcon = (typeof CATEGORY_ICON_NAMES)[number];

export type CategoryDTO = {
  id: number;
  name: string;
  count: number;
  icon: CategoryIcon | null;
};

export type MenuItemDTO = {
  id: number;
  name: string;
  description: string | null;
  price: number;
  image: string | null;
  popular: boolean;
  available: boolean;
};

export type MenuDetailsDTO = MenuItemDTO & {
  category: {
    id: number;
    name: string;
  };
  restaurant: RestaurantDTO;
  related: MenuItemDTO[];
};

export type PaginationDTO = {
  page: number;
  limit: number;
  total: number;
  pages: number;
};

export type MenuListResponseDTO = {
  items: MenuItemDTO[];
  pagination: PaginationDTO;
};

export function buildPublicRestaurantLogo(name: string): string {
  const initials =
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "R";

  return (
    "data:image/svg+xml;utf8," +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="${name} logo">
        <defs>
          <radialGradient id="g" cx="35%" cy="30%" r="75%">
            <stop offset="0%" stop-color="#7a120e" />
            <stop offset="100%" stop-color="#2b0606" />
          </radialGradient>
        </defs>
        <circle cx="64" cy="64" r="62" fill="url(#g)" stroke="#F4A100" stroke-width="4" />
        <circle cx="64" cy="64" r="44" fill="none" stroke="#F4A100" stroke-width="1.5" opacity="0.55" />
        <text x="64" y="74" text-anchor="middle" fill="#F9E6B3" font-family="Arial, Helvetica, sans-serif" font-size="28" font-weight="700">${initials}</text>
      </svg>
    `)
  );
}
