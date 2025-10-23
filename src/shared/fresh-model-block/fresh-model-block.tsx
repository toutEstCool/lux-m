import Image from "next/image";
import { Camera } from "lucide-react";

interface ModelData {
  id: number;
  name: string;
  type: string;
  img: string;
  photos: number;
  time: string;
}

interface FreshModelBlockProps {
  model: ModelData;
}

export const FreshModelBlock: React.FC<FreshModelBlockProps> = ({ model }) => {
  const { id, name, type, img, photos, time } = model;

  return (
    <div className="relative w-[110px] h-[190px]">
      {/* Фоновая картинка */}
      <Image
        src={img}
        alt="background"
        fill
        className="object-cover rounded-xl"
      />

      {/* Текст поверх картинки */}
      <div className="absolute top-0 left-0 text-white font-bold text-center">
        <div className="w-[35px] flex justify-center items-center rounded-[10px_0_150px_0] border-0  bg-[#00e9fa]">
          <span className="text-[10px]">NEW</span>
        </div>
      </div>
      <div className="absolute top-[125px] left-0 w-full text-white font-bold text-center">
        <div className="flex items-center gap-1">
          <Camera size={13} />
          <span className="text-[12px] font-bold">{photos}</span>
        </div>

        <div className="bg-[#00e9fa]/70 flex items-center gap-1 px-1">
          <div className="w-1.5 h-1.5 bg-red-400 rounded-full" />
          <span className="text-[10px]">{time}</span>
        </div>
        <div className="bg-black flex flex-col justify-center items-center rounded-b-xl">
          <p className="text-[12px] ">{name}</p>
          <span className="text-[10px] font-bold">{type}</span>
        </div>
      </div>
    </div>
  );
};
