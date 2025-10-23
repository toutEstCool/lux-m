import { salonStars } from "@/shared/mock-data/salon-stars";
import { SalonStarsBlock } from "@/shared/salon-stars-block";
import { Button } from "@/shared/ui/button";
import { ChevronRight } from "lucide-react";

export const SalonStars = () => {
  return (
    <div className="text-white mx-3.5 flex flex-col justify-between items-center mb-5">
      <div className="flex justify-center w-full my-8">
        <h3 className="text-[#00e9fa] font-black text-3xl">SALON STARS</h3>
      </div>
      {/*Profile*/}
      <div className="grid grid-cols-2 gap-y-10 gap-x-4 w-full">
        {salonStars.map((item) => (
          <SalonStarsBlock key={item.id} premiumModel={item} />
        ))}
      </div>
      <div className="mt-14 w-full">
        <Button className="py-6 w-full">
          <span className="text-[20px]">Все звезды (465)</span>
          <ChevronRight size={18} />
        </Button>
      </div>
    </div>
  );
};
