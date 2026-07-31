export type CategoryId =
  | "all"
  | "breakfast"
  | "burger-sandwich"
  | "cold-beverage"
  | "desserts"
  | "fruits"
  | "hot-beverage"
  | "main-course"
  | "pizza"
  | "wrap"
  | "soft-drinks";

export type IconKey =
  | "utensils"
  | "croissant"
  | "sandwich"
  | "glass"
  | "sparkles"
  | "apple"
  | "coffee"
  | "chef"
  | "pizza"
  | "cup";

export type Category = {
  id: CategoryId;
  name: string;
  icon: IconKey;
  count: number;
};

export type FoodItem = {
  id: number;
  name: string;
  description: string;
  price: number;
  category: Exclude<CategoryId, "all">;
  image: string;
  popular: boolean;
  available: boolean;
};

export type Restaurant = {
  name: string;
  logo: string;
  languageLabel: string;
};

export const restaurant: Restaurant = {
  name: "Sambusaga",
  languageLabel: "አማ",
  logo:
    "data:image/svg+xml;utf8," +
    encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128" role="img" aria-label="Baba Roti logo">
        <defs>
          <radialGradient id="g" cx="35%" cy="30%" r="75%">
            <stop offset="0%" stop-color="#7a120e" />
            <stop offset="100%" stop-color="#2b0606" />
          </radialGradient>
        </defs>
        <circle cx="64" cy="64" r="62" fill="url(#g)" stroke="#F4A100" stroke-width="4" />
        <circle cx="64" cy="64" r="44" fill="none" stroke="#F4A100" stroke-width="1.5" opacity="0.55" />
        <text x="64" y="57" text-anchor="middle" fill="#F9E6B3" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="700">BABA</text>
        <text x="64" y="79" text-anchor="middle" fill="#ffffff" font-family="Arial, Helvetica, sans-serif" font-size="16" font-weight="700">ROTI</text>
      </svg>
    `),
};

const foods: FoodItem[] = [
  {
    id: 1,
    name: "American Pancake",
    description: "Fluffy pancake stack served with berries, butter and caramel syrup.",
    price: 850,
    category: "breakfast",
    image:
      "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=1200&q=80",
    popular: true,
    available: true,
  },
  {
    id: 2,
    name: "Chicken Burger",
    description: "Grilled chicken, lettuce, tomato and house sauce in a toasted bun.",
    price: 620,
    category: "burger-sandwich",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
    popular: true,
    available: true,
  },
  {
    id: 3,
    name: "Beef Shawarma Wrap",
    description: "Slow-roasted beef, pickles and garlic sauce wrapped fresh to order.",
    price: 540,
    category: "wrap",
    image:
      "https://images.unsplash.com/photo-1603376793934-c8cf0b7d2c60?auto=format&fit=crop&w=1200&q=80",
    popular: false,
    available: true,
  },
  {
    id: 4,
    name: "Margherita Pizza",
    description: "Thin crust, tomato sauce, mozzarella and basil finished with olive oil.",
    price: 980,
    category: "pizza",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
    popular: true,
    available: true,
  },
  {
    id: 5,
    name: "Macchiato",
    description: "Bold espresso with a silky milk finish, prepared Ethiopian style.",
    price: 180,
    category: "hot-beverage",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
    popular: false,
    available: true,
  },
  {
    id: 6,
    name: "Honey Tea",
    description: "Warm black tea sweetened with local honey and a hint of lemon.",
    price: 120,
    category: "hot-beverage",
    image:
      "https://images.unsplash.com/photo-1515823662972-da6a2eac0002?auto=format&fit=crop&w=1200&q=80",
    popular: false,
    available: true,
  },
  {
    id: 7,
    name: "Soft Drinks",
    description: "Chilled cola, orange soda and sparkling options served with ice.",
    price: 95,
    category: "soft-drinks",
    image:
      "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=1200&q=80",
    popular: false,
    available: true,
  },
  {
    id: 8,
    name: "Fruit Juice",
    description: "Fresh mango, orange and passion fruit juice prepared daily.",
    price: 220,
    category: "cold-beverage",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80",
    popular: true,
    available: true,
  },
  {
    id: 9,
    name: "Doro Wot",
    description: "Traditional chicken stew with berbere spice and boiled egg.",
    price: 760,
    category: "main-course",
    image:
      "https://images.unsplash.com/photo-1547592180-6c6e3b96a5a8?auto=format&fit=crop&w=1200&q=80",
    popular: true,
    available: true,
  },
  {
    id: 10,
    name: "Creamy Pasta",
    description: "Cream sauce, garlic and herbs tossed with tender pasta ribbons.",
    price: 690,
    category: "main-course",
    image:
      "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=1200&q=80",
    popular: false,
    available: true,
  },
  {
    id: 11,
    name: "Dessert Platter",
    description: "Seasonal sweets, sponge cake and cream for a soft finish.",
    price: 480,
    category: "desserts",
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80",
    popular: false,
    available: false,
  },
  {
    id: 12,
    name: "Fresh Fruit Bowl",
    description: "Cold seasonal fruit bowl with melon, pineapple and grapes.",
    price: 300,
    category: "fruits",
    image:
      "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1200&q=80",
    popular: false,
    available: true,
  },
];

const categoryTemplates: Array<Omit<Category, "count">> = [
  { id: "all", name: "All", icon: "utensils" },
  { id: "breakfast", name: "Breakfast", icon: "croissant" },
  { id: "burger-sandwich", name: "Burger and Sandwich", icon: "sandwich" },
  { id: "cold-beverage", name: "Cold Beverage", icon: "glass" },
  { id: "desserts", name: "Desserts", icon: "sparkles" },
  { id: "fruits", name: "Fruits", icon: "apple" },
  { id: "hot-beverage", name: "Hot Beverage", icon: "coffee" },
  { id: "main-course", name: "Main Course", icon: "chef" },
  { id: "pizza", name: "Pizza", icon: "pizza" },
  { id: "wrap", name: "Wrap", icon: "utensils" },
  { id: "soft-drinks", name: "Soft Drinks", icon: "cup" },
];

const countByCategory = new Map<CategoryId, number>(
  categoryTemplates.map((category) => [category.id, 0]),
);

for (const item of foods) {
  countByCategory.set(item.category, (countByCategory.get(item.category) ?? 0) + 1);
}

export const categories: Category[] = categoryTemplates.map((category) => ({
  ...category,
  count: category.id === "all" ? foods.length : countByCategory.get(category.id) ?? 0,
}));

export { foods };