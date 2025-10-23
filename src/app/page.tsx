"use client";

import "swiper/css";
import { FreshModel } from "@/widgets/fresh-model";
import { TrendVideo } from "@/widgets/trend-video";
import { HotSalons } from "@/widgets/hot-salons";
import { HotProfiles } from "@/widgets/hot-profiles";
import { PremiumProfile } from "@/widgets/premium-profile";
import { SalonStars } from "@/widgets/salon-stars";
import { AboutProject } from "@/widgets/about-project";
import { Footer } from "@/widgets/footer";

export default function Home() {
  return (
    <>
      <FreshModel />
      <TrendVideo />
      <HotSalons />
      <HotProfiles />
      <PremiumProfile />
      <SalonStars />
      <AboutProject />
      <Footer />
    </>
  );
}
