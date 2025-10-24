"use client";

import { cn } from "@/shared/lib/utils";
import { TopBar } from "./top-bar";
import { Burger } from "./burger";
import { Logo } from "./logo";
import { CitySelect } from "./city-select";
import { SearchBlock } from "./serch-block";
import { useEffect, useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/shared/ui/sheet";
import { MenuSidebar } from "@/widgets/menu-sidebar";

interface HeaderProps {
  className?: string;
}

export const Header: React.FC<HeaderProps> = ({ className }) => {
  const [show, setShow] = useState(true);
  const [lastScroll, setLastScroll] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScroll = window.scrollY;

      if (currentScroll < 0) return;

      if (currentScroll < lastScroll) {
        setShow(true);
      } else if (currentScroll > lastScroll) {
        setShow(false);
      }

      setLastScroll(currentScroll);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScroll]);

  const [open, setOpen] = useState(false);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-transform duration-300 ease-in-out",
        show ? "translate-y-0" : "-translate-y-full",
        className,
      )}
    >
      <TopBar />

      {/* ✅ Меню */}
      <Sheet open={open} onOpenChange={setOpen}>
        <div className="bg-background text-white py-2.5">
          <div className="mx-3.5 flex flex-col">
            <div className="flex justify-between items-center">
              <Burger onClick={() => setOpen(true)} />
              <Logo />
              <CitySelect />
            </div>
            <SearchBlock />
          </div>
        </div>

        <SheetContent
          side="left"
          className="w-[370px] p-0 bg-[#272727] text-white"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Меню</SheetTitle>
          </SheetHeader>
          <MenuSidebar />
        </SheetContent>
      </Sheet>
    </header>
  );
};
