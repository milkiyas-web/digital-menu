import Image from "next/image";
import { Languages } from "lucide-react";

import type { RestaurantDTO } from "@/types/api";

export function Header({ restaurant }: { restaurant: RestaurantDTO }) {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-[#fff8f2]/90 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Image
            src={restaurant.logo ?? "/images/restaurant-placeholder.jpg"}
            alt={restaurant.name}
            width={56}
            height={56}
            priority
            className="h-14 w-14 rounded-full object-cover shadow-[0_10px_25px_rgba(214,40,40,0.22)] ring-2 ring-[#f4a100]/20"
          />

          <div>
            <p className="text-[0.95rem] font-bold tracking-[0.24em] text-[#101010] sm:text-[1.05rem]">
              {restaurant.name}
            </p>
          </div>
        </div>

        <button
          type="button"
          aria-label="Switch language"
          className="inline-flex items-center gap-2 rounded-full bg-[#d62828] px-4 py-2 text-sm font-semibold text-white shadow-[0_12px_28px_rgba(214,40,40,0.32)] transition-transform duration-200 hover:-translate-y-0.5"
        >
          <Languages className="h-4 w-4" />
          EN
        </button>
      </div>
    </header>
  );
}