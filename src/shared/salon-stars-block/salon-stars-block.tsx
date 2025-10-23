import { Camera, Video } from "lucide-react";
import Image from "next/image";

interface PremiumProfile {
  id: number;
  name: string;
  photo: string;
  photosCount: number;
  videoCount: number;
  status: string;
  salonName: string;
}

interface SalonStarsBlockProps {
  premiumModel: PremiumProfile;
}

export const SalonStarsBlock: React.FC<SalonStarsBlockProps> = ({
  premiumModel,
}) => {
  const { id, name, photo, photosCount, videoCount, status, salonName } =
    premiumModel;

  return (
    <div className="relative w-full h-[290px]">
      <Image
        src={photo}
        alt="background"
        fill
        className="object-cover rounded-xl"
      />

      <div className="absolute top-[220px] left-0 w-full text-white font-bold text-center">
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-1">
            <Camera size={13} />
            <span className="text-[12px] font-bold">{photosCount}</span>
          </div>

          <div className="flex items-center gap-1">
            <Video size={13} />
            <span className="text-[12px] font-bold">{videoCount}</span>
          </div>
        </div>
        <div className="bg-[#00e9fa]/70 flex items-center gap-1 px-1">
          <div className="w-1.5 h-1.5 bg-red-400 rounded-full" />
          <span className="text-[12px]">{status}</span>
        </div>
        <div className="bg-black flex flex-col rounded-b-xl">
          <p className="text-[24px]">{name}</p>
          <span className="text-[14px] font-normal text-amber-100 capitalize">
            {salonName}
          </span>
        </div>
      </div>
    </div>
  );
};
