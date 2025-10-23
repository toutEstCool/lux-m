import { freshModelCountry } from "@/shared/mock-data/fresh-model-country";
import { trendVideo } from "@/shared/mock-data/trend-video";
import { TrendVideoBlock } from "@/shared/trend-video-block";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";

export const TrendVideo: React.FC = () => {
  return (
    <div>
      <div className="text-white mx-3.5 flex justify-between items-center my-5">
        <h3 className="text-2xl font-medium">Видео в тренде</h3>
        <div className="flex items-center">
          <span className="text-[14px] font-medium">все тренды</span>
          <ChevronRight size={18} />
        </div>
      </div>
      {/*Anketa*/}
      <div className="ml-2.5">
        <Swiper slidesPerView={2.5}>
          {trendVideo.map((item) => (
            <SwiperSlide key={item.id}>
              <TrendVideoBlock video={item} />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      <div className=" bg-blue-50 mt-6 p-4">
        <div className="mx-3.5 text-center flex flex-col gap-3.5">
          <h4 className="font-medium">
            Много видео не для сайта в закрытом ТГ-канале
          </h4>
          <div className="bg-white rounded-lg flex items-center p-1.5">
            <Image src="./telegram.svg" alt="Telegram" width={40} height={40} />
            <div className="text-center w-full">
              <span className="text-[20px] font-medium">
                Смотреть телеграм-канал
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
