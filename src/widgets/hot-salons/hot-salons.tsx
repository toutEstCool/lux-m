import { HotSalonsBlock } from "@/shared/hot-salons-block";
import { hotSalons } from "@/shared/mock-data/hot-salons";
import { ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";

export const HotSalons: React.FC = () => {
  return (
    <div>
      <div className="text-white mx-3.5 flex justify-between items-center my-5">
        <h3 className="text-2xl font-medium">Горячие салоны</h3>
        <div className="flex items-center">
          <span className="text-[14px] font-medium">все салоны (52)</span>
          <ChevronRight size={18} />
        </div>
      </div>
      {/*Anketa*/}
      <div className="ml-2.5">
        <Swiper slidesPerView={1}>
          {hotSalons.map((item) => (
            <SwiperSlide key={item.id}>
              <HotSalonsBlock salon={item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};
