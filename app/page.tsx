import { BottomNavigation } from "@/components/BottomNavigation";
import { CategorySection } from "@/components/CategorySection";
import { FloatingButtons } from "@/components/FloatingButtons";
import { FoodGrid } from "@/components/FoodGrid";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { PageFade } from "@/components/PageFade";
import { SearchBar } from "@/components/SearchBar";
import { SortBar } from "@/components/SortBar";

import { getRestaurant } from "@/lib/api/restaurant";
import { getMenu } from "@/lib/api/menu";

export default async function Home() {
  const restaurant = await getRestaurant();
  const { items: foods } = await getMenu();
  console.log("foods", foods);

  return (
    <PageFade>
      <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(244,161,0,0.12),_rgba(255,248,242,0)_32%),linear-gradient(180deg,#fffaf5_0%,#fff8f2_24%,#fff8f2_100%)] text-[#1b1b1b]">
        <Header restaurant={restaurant} />

        <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 pb-28 pt-4 sm:px-6 lg:px-8">
          <Hero />
          <SearchBar />
          <CategorySection />
          <SortBar />
          <FoodGrid foods={foods} />
        </main>

        <FloatingButtons />
        <BottomNavigation />
      </div>
    </PageFade>
  );
}