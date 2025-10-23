import { ChevronRight } from "lucide-react";
import { HotProfileBlock } from "@/shared/hot-profile-block";
import { hotModel } from "@/shared/mock-data/hot-profile";

export const HotProfiles: React.FC = () => {
  return (
    <div>
      <div className="text-white mx-3.5 flex justify-between items-center my-5">
        <h3 className="text-2xl font-medium">Горячие анкеты</h3>
        <div className="flex items-center">
          <span className="text-[14px] font-medium">все анкеты (240)</span>
          <ChevronRight size={18} />
        </div>
      </div>
      {/*Profiles*/}
      {hotModel.map((model) => (
        <HotProfileBlock key={model.id} model={model} />
      ))}
    </div>
  );
};
