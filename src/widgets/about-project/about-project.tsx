import { aboutProject } from "@/shared/mock-data/about-project";

export const AboutProject = () => {
  return (
    <div className="text-white mt-18">
      <div className="text-center">
        <h3 className="text-[18px] px-[8%] font-medium">
          Эротический массаж в Москве — проект{" "}
          <span className="font-black">Luxury Massage</span>
        </h3>

        <div className="mx-3.5">
          {aboutProject.map((item, index) => (
            <p key={index} className="text-start font-normal my-6">
              {item}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
};
