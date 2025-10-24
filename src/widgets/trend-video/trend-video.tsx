"use client";

import { useState } from "react";
import { trendVideo } from "@/shared/mock-data/trend-video";
import { TrendVideoBlock } from "@/shared/trend-video-block";
import { ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import Stories from "react-insta-stories";

export const TrendVideo: React.FC = () => {
  const [openStories, setOpenStories] = useState(false);
  const [currentStories, setCurrentStories] = useState<any[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleOpenProfileStories = (profileId: number) => {
    const profile = trendVideo.find((p) => p.id === profileId);
    if (!profile) return;

    const profileStories = profile.stories.map((s) => {
      if (s.videoUrl) {
        return {
          url: s.videoUrl,
          type: "video",
          duration: s.duration,
          header: {
            heading: profile.name,
            subheading: profile.type,
            profileImage: profile.profilePhoto,
          },
        };
      } else {
        return {
          url: s.img,
          type: "image",
          duration: s.duration,
          header: {
            heading: profile.name,
            subheading: profile.type,
            profileImage: profile.profilePhoto,
          },
        };
      }
    });

    setCurrentStories(profileStories);
    setCurrentIndex(0);
    setOpenStories(true);
  };

  return (
    <div>
      {/* Заголовок */}
      <div className="text-white mx-3.5 flex justify-between items-center my-5">
        <h3 className="text-2xl font-medium">Видео в тренде</h3>
        <div className="flex items-center">
          <span className="text-[14px] font-medium">все тренды</span>
          <ChevronRight size={18} />
        </div>
      </div>

      {/* Слайдер с видео */}
      <div className="ml-2.5">
        <Swiper slidesPerView={2.5} spaceBetween={10}>
          {trendVideo.map((item, idx) => (
            <SwiperSlide key={item.id}>
              <div
                onClick={() => handleOpenProfileStories(item.id)}
                className="cursor-pointer"
              >
                <TrendVideoBlock video={item} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* Модальное окно сторис */}
      {openStories && (
        <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
          <button
            onClick={() => setOpenStories(false)}
            className="absolute top-4 right-4 text-white text-3xl z-50"
          >
            ×
          </button>
          <div className="w-full h-full">
            <Stories
              stories={currentStories}
              defaultInterval={5000}
              width="100%"
              height="100%"
              currentIndex={currentIndex}
              loop={false}
              keyboardNavigation
              onAllStoriesEnd={() => {
                setTimeout(() => setOpenStories(false), 0);
              }}
            />
          </div>
        </div>
      )}
    </div>
  );
};
