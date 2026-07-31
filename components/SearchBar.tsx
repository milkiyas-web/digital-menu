import { Search } from "lucide-react";

export function SearchBar() {
  return (
    <section className="rounded-[2rem] bg-white/95 p-2 shadow-[0_18px_45px_rgba(214,40,40,0.08)] ring-1 ring-black/5">
      <label htmlFor="menu-search" className="sr-only">
        Search menu items
      </label>
      <div className="flex items-center gap-3 rounded-full bg-white px-5 py-4 shadow-[inset_0_0_0_1px_rgba(214,40,40,0.04)]">
        <Search className="h-5 w-5 shrink-0 text-[#f4a100]" />
        <input
          id="menu-search"
          name="menu-search"
          type="search"
          placeholder="Search Chicken Broth, Chicken Fingers..."
          aria-label="Search Chicken Broth, Chicken Fingers"
          className="w-full bg-transparent text-[1rem] text-[#1b1b1b] outline-none placeholder:text-[#6e6e6e]"
        />
      </div>
    </section>
  );
}