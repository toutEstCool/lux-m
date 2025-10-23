import { Camera, ChevronRight } from "lucide-react";
import Image from "next/image";

interface SalonModel {
  name: string;
  photoCount: number;
  photoModel: string;
  active: boolean;
}

interface ModelData {
  id: number;
  nameSalon: string;
  addresSalon: string;
  photoSalon: string;
  models: SalonModel[];
}

interface HotSalonsBlockProps {
  salon: ModelData;
}

export const HotSalonsBlock: React.FC<HotSalonsBlockProps> = ({ salon }) => {
  const { nameSalon, addresSalon, photoSalon, models } = salon;

  return (
    <div className="flex flex-col gap-4">
      <div className="relative w-[95vw] h-[190px]">
        <Image
          src={photoSalon}
          alt="background"
          fill
          className="object-cover rounded-lg"
        />
        {/* Текст поверх картинки */}
        <div className="absolute top-0 left-0 w-full h-full flex flex-col justify-center items-center text-white bg-black/30 rounded-lg p-4">
          <h2 className="text-xl font-bold">{nameSalon}</h2>
          <p className="text-sm">{addresSalon}</p>
        </div>
      </div>
      {/*Salons*/}
      <div className="flex">
        {models.map((item, index) => (
          <div
            key={index + 1}
            className="flex items-center w-full justify-center"
          >
            <div className="relative w-[110px] h-[190px]">
              <Image
                src={item.photoModel}
                alt="background"
                fill
                className="object-cover rounded-xl"
              />
              <div className="absolute top-[139px] left-0 w-full text-white font-bold text-center">
                <div className="flex items-center gap-1">
                  <Camera size={13} />
                  <span className="text-[12px] font-bold">
                    {item.photoCount}
                  </span>
                </div>

                <div className="bg-[#00e9fa]/70 flex items-center gap-1 px-1">
                  <div className="w-1.5 h-1.5 bg-red-400 rounded-full" />
                  <span className="text-[10px]">
                    {item.active ? "на смене" : "выходной"}
                  </span>
                </div>
                <div className="bg-black flex flex-col justify-center items-center rounded-b-xl">
                  <p className="text-[12px] ">{item.name}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-between text-white">
        <div className="flex gap-5">
          <div className="flex items-center gap-1 text-[#2F9A85]">
            <span className="text-2xl">12</span>
            <span className="text-[12px]">на смене</span>
          </div>
          {/**/}
          <div className="flex items-center gap-1 text-[#AB4078]">
            <span className="text-2xl">4</span>
            <span className="text-[12px]">появятся сегодня</span>
          </div>
        </div>
        <div className="flex items-center">
          <span className="text-[14px] font-medium">подробнее</span>
          <ChevronRight size={18} />
        </div>
      </div>
    </div>
  );
};
