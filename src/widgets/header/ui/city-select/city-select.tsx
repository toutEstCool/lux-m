"use client";

import { ChevronDown } from "lucide-react";
import { useState, useEffect } from "react";
import * as Popover from "@radix-ui/react-popover";

const cities = ["Алматы", "Бишкек", "Москва", "Санкт-Петербург", "Астана"];

export const CitySelect: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [selectedCity, setSelectedCity] = useState(cities[0]);

  useEffect(() => {
    const handleScroll = () => {
      setOpen(false);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Trigger asChild>
        <button className="flex items-center justify-between gap-2 font-black text-[14px] w-full max-w-[80px]">
          <span className="truncate">{selectedCity}</span>
          <ChevronDown size={20} />
        </button>
      </Popover.Trigger>

      <Popover.Content
        className="w-screen max-w-full h-[200px] bg-background text-white p-4 overflow-y-auto shadow-lg"
        sideOffset={20}
      >
        <ul className="flex flex-col space-y-2">
          {cities.map((city) => (
            <li
              key={city}
              className="cursor-pointer hover:bg-gray-700 rounded px-2 py-2"
            >
              <Popover.Close asChild>
                <button
                  className="w-full text-left"
                  onClick={() => setSelectedCity(city)}
                >
                  {city}
                </button>
              </Popover.Close>
            </li>
          ))}
        </ul>
      </Popover.Content>
    </Popover.Root>
  );
};
