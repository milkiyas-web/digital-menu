import { Clock3, Grid2X2, HandPlatter, ShoppingBasket } from "lucide-react";

const items = [
  { id: "menu", label: "Menu", icon: Grid2X2, active: true },
  { id: "history", label: "History", icon: Clock3, active: false },
  { id: "waiter", label: "Waiter", icon: HandPlatter, active: false },
  { id: "basket", label: "Basket", icon: ShoppingBasket, active: false },
] as const;

export function BottomNavigation() {
  return (
    <nav
      aria-label="Bottom navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-black/5 bg-white/95 backdrop-blur-xl"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-4 px-2 py-2 sm:px-6 lg:px-8">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              type="button"
              aria-label={item.label}
              className={`flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-xs font-medium transition-colors duration-200 ${
                item.active ? "text-[#d62828]" : "text-[#9a9a9a]"
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}