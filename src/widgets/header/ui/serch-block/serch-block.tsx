import { Search } from "lucide-react";
import { SlidersHorizontal } from "lucide-react";

interface SearchBlockProps {
  className?: string;
}

export const SearchBlock: React.FC<SearchBlockProps> = ({ className }) => {
  return (
    <div className="w-full flex items-center gap-2.5 h-9 mt-3">
      <div className="flex items-center gap-2 w-full h-full rounded-[10px] bg-amber-50 px-2">
        <Search color="black" />
        <input
          placeholder="Имя, салон, метро или телефон"
          className="w-full h-full border-none focus:outline-none focus:ring-0 text-black"
        />
      </div>
      <SlidersHorizontal size={36} />
    </div>
  );
};
