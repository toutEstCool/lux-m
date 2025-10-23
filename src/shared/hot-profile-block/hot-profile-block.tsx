import { Camera, Car, Crown, HeartPlus, House, Video } from "lucide-react";
import Image from "next/image";

interface HotModel {
  id: number;
  profilePhoto: string;
  name: string;
  price: number;
  type: number;
  address: string;
  exit: boolean;
  atHome: boolean;
  photoCount: number;
  videoCount: number;
}

interface HotProfileBlockProps {
  model: HotModel;
}

export const HotProfileBlock: React.FC<HotProfileBlockProps> = ({ model }) => {
  const { id, name, price, type, address, photoCount, videoCount } = model;

  return (
    <div>
      <div>
        <div className="bg-white flex justify-center items-center gap-1">
          <Crown />
          <h3 className="text-[20px]">Массажистка дня</h3>
        </div>
        <div className="flex gap-4">
          <div className="relative w-[200px] h-[235px]">
            <Image
              src="https://i.pinimg.com/736x/70/b1/cc/70b1cc3070b885b473dd7a9c30afe5d1.jpg"
              alt="Profile Photo"
              fill
              className="object-cover rounded-lg"
            />
            <div className="absolute flex items-center gap-1.5 bottom-2 left-2 text-white text-lg font-bold bg-black/40 px-2 py-1 rounded">
              <div className="flex items-center gap-1">
                <Camera size={14} />
                <span className="text-[12px]">{photoCount}</span>
              </div>
              <div className="flex items-center gap-1">
                <Video size={14} />
                <span className="text-[12px]">{videoCount}</span>
              </div>
            </div>
          </div>
          <div className="text-white flex flex-col gap-6">
            <div className="w-[46vw] mt-3">
              <div className="flex items-center justify-between">
                <h3 className="text-[24px] font-bold">{name}</h3>
                <HeartPlus size={30} />
              </div>
              <div className="flex gap-1 items-center">
                <span className="font-bold text-[20px]">
                  {price.toLocaleString("ru-RU")}
                </span>
                <span className="text-[#A4A19F]">р/час</span>
              </div>
            </div>
            {/*2*/}
            <div className="w-[46vw]">
              <div className="flex items-center justify-between">
                <h3 className="text-[18px] font-black">
                  {type === 1 ? " Частная массажистка" : " Салон"}
                </h3>
              </div>
              <div className="flex gap-1 items-center">
                <span className="text-[#A4A19F]">{address}</span>
              </div>
            </div>
            {/*3*/}
            <div className="w-[46vw]">
              <div className="flex flex-col">
                <div className="flex items-center gap-1">
                  <House color="#00e9fa" />
                  <h3 className="text-[15px] font-medium">принимает у себя</h3>
                </div>
                <div className="flex items-center gap-1">
                  <Car color="#00e9fa" />
                  <h3 className="text-[15px] font-medium">выезжает к вам</h3>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
