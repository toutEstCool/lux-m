import { MenuItem } from "@/widgets/menu-sidebar/menu-sidebar";
import {
  UsersRound,
  House,
  HeartPulse,
  Venus,
  Gem,
  MapPinned,
  Castle,
  Sparkles,
  ClockPlus,
  MapPinPlusInside,
  Flame,
  MonitorPlay,
  ImageDown,
  BookHeart,
} from "lucide-react";

export const menuSections: { title: string | null; items: MenuItem[] }[] = [
  {
    title: null,
    items: [
      { text: "Избранное", count: 0, href: "/", icon: HeartPulse },
      { text: "Главная", href: "/", icon: House },
      { text: "Все массажистки", count: 1291, href: "/", icon: UsersRound },
    ],
  },
  {
    title: "Частные массажистки",
    items: [
      { text: "Все частные", count: 458, href: "/", icon: Venus },
      { text: "Premium", count: 91, href: "/", icon: Gem },
      { text: "Массажистки на карте", href: "/", icon: MapPinned },
    ],
  },
  {
    title: "Массажные салоны",
    items: [
      { text: "Все салоны", count: 22, href: "/", icon: Castle },
      { text: "Звезды салонов", count: 58, href: "/", icon: Sparkles },
      { text: "Сейчас на смене", count: 425, href: "/", icon: ClockPlus },
      { text: "Салоны на карте", count: 41, href: "/", icon: MapPinPlusInside },
    ],
  },
  {
    title: "Свежачок",
    items: [
      { text: "Новые анкеты", count: 73, href: "/", icon: Flame },
      { text: "Видео в тренде", href: "/", icon: MonitorPlay },
      { text: "Новые фото и видео", href: "/", icon: ImageDown },
      { text: "Журнал Luxury Massage", href: "/", icon: BookHeart },
    ],
  },
];
