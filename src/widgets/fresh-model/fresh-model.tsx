import { FreshModelBlock } from "@/shared/fresh-model-block";
import { freshModelCountry } from "@/shared/mock-data/fresh-model-country";
import { ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";

export const FreshModel: React.FC = () => {
  return (
    <div className="mt-34">
      <div className="text-white mx-3.5 flex justify-between items-center my-5">
        <h3 className="text-2xl font-medium">Свежачок Алматы</h3>
        <div className="flex items-center">
          <span className="text-[14px] font-medium">все новые (122)</span>
          <ChevronRight size={18} />
        </div>
      </div>
      {/*Anketa*/}
      <div className="ml-2.5">
        <Swiper slidesPerView={3.5}>
          {freshModelCountry.map((item) => (
            <SwiperSlide key={item.id}>
              <FreshModelBlock model={item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};
