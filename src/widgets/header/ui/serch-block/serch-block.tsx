"use client";

import { useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";

import { FiltersBlock } from "@/shared/filters-block";

interface SearchBlockProps {
  className?: string;
}

export const SearchBlock: React.FC<SearchBlockProps> = ({ className }) => {
  const [filtersOpen, setFiltersOpen] = useState(false);

  return (
    <>
      <div className={`w-full flex items-center gap-2.5 h-9 mt-3 ${className}`}>
        <div className="flex items-center gap-2 w-full h-full rounded-[10px] bg-amber-50 px-2">
          <Search color="black" />
          <input
            placeholder="Имя, салон, метро или телефон"
            className="w-full h-full border-none focus:outline-none focus:ring-0 text-black"
          />
        </div>
        <button onClick={() => setFiltersOpen(true)}>
          <SlidersHorizontal size={36} />
        </button>
      </div>

      <FiltersBlock filtersOpen={filtersOpen} setFiltersOpen={setFiltersOpen} />
    </>
  );
};
