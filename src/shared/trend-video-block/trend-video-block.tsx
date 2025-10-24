import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { Play } from "lucide-react";

interface Story {
  img: string;
  videoUrl?: string;
  duration?: number;
}

interface ModelData {
  id: number;
  name: string;
  type: string;
  profilePhoto: string;
  img?: string;
  comments: number;
  time: string;
  stories?: Story[];
}

interface TrendVideoBlockProps {
  video: ModelData;
}

export const TrendVideoBlock: React.FC<TrendVideoBlockProps> = ({ video }) => {
  const { name, type, profilePhoto, img, comments, time } = video;

  const bgImg = video.stories?.[0]?.img || video.img;

  return (
    <div className="relative w-[165px] h-[290px]">
      {/* Фоновая картинка */}
      <Image src={bgImg || ""} alt="background" fill className="object-cover" />

      {/* Текст поверх картинки */}
      <div className="absolute top-1.5 left-1.5 text-white font-bold text-center">
        <div className="relative">
          <Image
            src={profilePhoto}
            alt="Avatar"
            fill
            className="rounded-full max-w-7 max-h-7"
          />
          {time === "online" ? (
            <div className="w-2 h-2 bg-[#2F9A85] rounded-full absolute top-5 left-[21px]" />
          ) : (
            <div className="w-2 h-2 bg-red-500 rounded-full absolute top-5 left-[21px]" />
          )}

          <div className="flex flex-col items-start ml-8 relative leading-3.5">
            <span className="text-[14px]">{name}</span>
            <span className="text-[10px] text-shadow-amber-50 font-medium">
              {type}
            </span>
          </div>
        </div>
        <div className="absolute top-[120px] left-[50px]">
          <div className="bg-black/30 rounded-full p-1">
            <Play size={40} strokeWidth={1.5} />
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full text-white font-bold text-center px-1.5 py-2.5">
        <div className="flex justify-between items-center">
          <p className="text-[14px] text-start font-black leading-3">
            Чувствительные поглаживания
          </p>
          <div className="relative flex justify-center w-5">
            <p className="absolute top-[0.2rem] text-[10px] font-medium">
              {comments}
            </p>
            <MessageCircle size={20} />
          </div>
        </div>
      </div>
    </div>
  );
};
