"use client";

import { menuSections } from "@/shared/mock-data/menu-section";
import { Button } from "@/shared/ui/button";
import { Venus, DoorOpen, Icon, LucideIcon } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react/jsx-runtime";

export interface MenuItem {
  text: string;
  href: string;
  count?: number;
  icon?: LucideIcon;
}

export const MenuSidebar = () => {
  return (
    <div className="h-full flex flex-col">
      <div className="flex justify-center mt-[8.5px]">
        <h3 className="text-[18px] font-medium">Luxury Massage</h3>
      </div>
      <div className="flex items-center justify-center gap-1 p-2 border-b border-white/10 mt-3.5">
        <Button className="flex flex-1 justify-center items-center gap-2 w-full">
          <Venus size={30} />
          <span className="font-medium text-[12px] leading-2.5">
            Разместить анкету
          </span>
        </Button>
        <Button className="flex flex-1 justify-center items-center gap-2 w-full">
          <DoorOpen size={30} />
          <span className="font-medium text-[12px] leading-2.5">
            Вход для массажисток
          </span>
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto text-sm">
        <ul className="px-3 py-4 space-y-1">
          {menuSections.map((section, i) => (
            <Fragment key={i}>
              {section.title && (
                <div className="mt-4 bg-black rounded flex justify-center items-center h-7">
                  <li className="font-semibold text-xs text-white/60">
                    {section.title}
                  </li>
                </div>
              )}
              {section.items.map((item, idx) => {
                const ItemIcon = item.icon;
                return (
                  <Link
                    key={idx}
                    href={item.href}
                    className="w-full flex items-center justify-between"
                  >
                    <span className="flex items-center gap-3 py-2 font-bold">
                      {ItemIcon && <ItemIcon size={16} />} {item.text}
                    </span>
                    {item.count !== undefined && <span>{item.count}</span>}
                  </Link>
                );
              })}
            </Fragment>
          ))}
        </ul>
      </div>
    </div>
  );
};
