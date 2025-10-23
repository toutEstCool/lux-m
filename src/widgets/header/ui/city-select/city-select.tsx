import { ChevronDown } from "lucide-react";

export const CitySelect: React.FC = () => {
  return (
    <div className="flex items-center max-w-[200px]">
      <span className="text-[14px] font-black">Алматы</span>
      <ChevronDown size={20} />
    </div>
  );
};
