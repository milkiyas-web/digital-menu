import "dotenv/config";

import { prisma } from "@/lib/prisma";

async function main() {
  await prisma.$transaction([
    prisma.menuItem.deleteMany(),
    prisma.category.deleteMany(),
    prisma.admin.deleteMany(),
    prisma.restaurant.deleteMany(),
  ]);

  const restaurant = await prisma.restaurant.create({
    data: {
      email: "info@babaroti.com",
      name: "Baba Roti",
      phone: "+251 911 234 567",
      address: "Bole, Addis Ababa",
      themeColor: "#D62828",
      coverImage:
        "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1600&q=80",
      currency: "ETB",
      language: "am",
    },
  });

  const categories = await prisma.$transaction([
    prisma.category.create({
      data: {
        restaurantId: restaurant.id,
        name: "Breakfast",
        displayOrder: 1,
        icon: "croissant",
        isVisible: true,
      },
    }),
    prisma.category.create({
      data: {
        restaurantId: restaurant.id,
        name: "Burger and Sandwich",
        displayOrder: 2,
        icon: "sandwich",
        isVisible: true,
      },
    }),
    prisma.category.create({
      data: {
        restaurantId: restaurant.id,
        name: "Cold Beverage",
        displayOrder: 3,
        icon: "glass",
        isVisible: true,
      },
    }),
    prisma.category.create({
      data: {
        restaurantId: restaurant.id,
        name: "Desserts",
        displayOrder: 4,
        icon: "sparkles",
        isVisible: true,
      },
    }),
    prisma.category.create({
      data: {
        restaurantId: restaurant.id,
        name: "Fruits",
        displayOrder: 5,
        icon: "apple",
        isVisible: true,
      },
    }),
    prisma.category.create({
      data: {
        restaurantId: restaurant.id,
        name: "Hot Beverage",
        displayOrder: 6,
        icon: "coffee",
        isVisible: true,
      },
    }),
    prisma.category.create({
      data: {
        restaurantId: restaurant.id,
        name: "Main Course",
        displayOrder: 7,
        icon: "chef",
        isVisible: true,
      },
    }),
    prisma.category.create({
      data: {
        restaurantId: restaurant.id,
        name: "Pizza",
        displayOrder: 8,
        icon: "pizza",
        isVisible: true,
      },
    }),
    prisma.category.create({
      data: {
        restaurantId: restaurant.id,
        name: "Wrap",
        displayOrder: 9,
        icon: "utensils",
        isVisible: true,
      },
    }),
    prisma.category.create({
      data: {
        restaurantId: restaurant.id,
        name: "Soft Drinks",
        displayOrder: 10,
        icon: "cup",
        isVisible: true,
      },
    }),
  ]);

  const categoryByName = new Map(categories.map((category) => [category.name, category.id]));

  await prisma.menuItem.createMany({
    data: [
      {
        restaurantId: restaurant.id,
        categoryId: categoryByName.get("Breakfast")!,
        name: "American Pancake",
        description: "Fluffy pancake stack served with berries, butter and caramel syrup.",
        price: 850,
        image:
          "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=1200&q=80",
        popular: true,
        available: true,
        displayOrder: 1,
        isVisible: true,
      },
      {
        restaurantId: restaurant.id,
        categoryId: categoryByName.get("Burger and Sandwich")!,
        name: "Chicken Burger",
        description: "Grilled chicken, lettuce, tomato and house sauce in a toasted bun.",
        price: 620,
        image:
          "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1200&q=80",
        popular: true,
        available: true,
        displayOrder: 2,
        isVisible: true,
      },
      {
        restaurantId: restaurant.id,
        categoryId: categoryByName.get("Wrap")!,
        name: "Beef Shawarma Wrap",
        description: "Slow-roasted beef, pickles and garlic sauce wrapped fresh to order.",
        price: 540,
        image:
          "https://images.unsplash.com/photo-1603376793934-c8cf0b7d2c60?auto=format&fit=crop&w=1200&q=80",
        popular: false,
        available: true,
        displayOrder: 3,
        isVisible: true,
      },
      {
        restaurantId: restaurant.id,
        categoryId: categoryByName.get("Pizza")!,
        name: "Margherita Pizza",
        description: "Thin crust, tomato sauce, mozzarella and basil finished with olive oil.",
        price: 980,
        image:
          "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80",
        popular: true,
        available: true,
        displayOrder: 4,
        isVisible: true,
      },
      {
        restaurantId: restaurant.id,
        categoryId: categoryByName.get("Hot Beverage")!,
        name: "Macchiato",
        description: "Bold espresso with a silky milk finish, prepared Ethiopian style.",
        price: 180,
        image:
          "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1200&q=80",
        popular: false,
        available: true,
        displayOrder: 5,
        isVisible: true,
      },
      {
        restaurantId: restaurant.id,
        categoryId: categoryByName.get("Hot Beverage")!,
        name: "Honey Tea",
        description: "Warm black tea sweetened with local honey and a hint of lemon.",
        price: 120,
        image:
          "https://images.unsplash.com/photo-1515823662972-da6a2eac0002?auto=format&fit=crop&w=1200&q=80",
        popular: false,
        available: true,
        displayOrder: 6,
        isVisible: true,
      },
      {
        restaurantId: restaurant.id,
        categoryId: categoryByName.get("Soft Drinks")!,
        name: "Soft Drinks",
        description: "Chilled cola, orange soda and sparkling options served with ice.",
        price: 95,
        image:
          "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=1200&q=80",
        popular: false,
        available: true,
        displayOrder: 7,
        isVisible: true,
      },
      {
        restaurantId: restaurant.id,
        categoryId: categoryByName.get("Cold Beverage")!,
        name: "Fruit Juice",
        description: "Fresh mango, orange and passion fruit juice prepared daily.",
        price: 220,
        image:
          "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=80",
        popular: true,
        available: true,
        displayOrder: 8,
        isVisible: true,
      },
      {
        restaurantId: restaurant.id,
        categoryId: categoryByName.get("Main Course")!,
        name: "Doro Wot",
        description: "Traditional chicken stew with berbere spice and boiled egg.",
        price: 760,
        image:
          "https://images.unsplash.com/photo-1547592180-6c6e3b96a5a8?auto=format&fit=crop&w=1200&q=80",
        popular: true,
        available: true,
        displayOrder: 9,
        isVisible: true,
      },
      {
        restaurantId: restaurant.id,
        categoryId: categoryByName.get("Main Course")!,
        name: "Creamy Pasta",
        description: "Cream sauce, garlic and herbs tossed with tender pasta ribbons.",
        price: 690,
        image:
          "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=1200&q=80",
        popular: false,
        available: true,
        displayOrder: 10,
        isVisible: true,
      },
      {
        restaurantId: restaurant.id,
        categoryId: categoryByName.get("Desserts")!,
        name: "Dessert Platter",
        description: "Seasonal sweets, sponge cake and cream for a soft finish.",
        price: 480,
        image:
          "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=1200&q=80",
        popular: false,
        available: false,
        displayOrder: 11,
        isVisible: true,
      },
      {
        restaurantId: restaurant.id,
        categoryId: categoryByName.get("Fruits")!,
        name: "Fresh Fruit Bowl",
        description: "Cold seasonal fruit bowl with melon, pineapple and grapes.",
        price: 300,
        image:
          "https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=1200&q=80",
        popular: false,
        available: true,
        displayOrder: 12,
        isVisible: true,
      },
    ],
  });

  console.log("Seed completed.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
