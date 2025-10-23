// import { cn } from "@/shared/lib/utils";
// import { TopBar } from "./top-bar";

// import { Burger } from "./burger";
// import { Logo } from "./logo";
// import { CitySelect } from "./city-select";
// import { SearchBlock } from "./serch-block";

// interface HeaderProps {
//   className?: string;
// }

// export const Header: React.FC<HeaderProps> = ({ className }) => {
//   return (
//     <header className={cn("", className)}>
//       <TopBar />
//       <div className="bg-background text-white py-2.5">
//         <div className="mx-3.5 flex flex-col">
//           <div className="flex justify-between items-center">
//             <Burger />
//             <Logo />
//             <CitySelect />
//           </div>
//           <SearchBlock />
//         </div>
//       </div>
//     </header>
//   );
// };

"use client";

import { cn } from "@/shared/lib/utils";
import { TopBar } from "./top-bar";
import { Burger } from "./burger";
import { Logo } from "./logo";
import { CitySelect } from "./city-select";
import { SearchBlock } from "./serch-block";
import { useEffect, useState } from "react";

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

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-transform duration-300 ease-in-out",
        show ? "translate-y-0" : "-translate-y-full",
        className,
      )}
    >
      <TopBar />
      <div className="bg-background text-white py-2.5">
        <div className="mx-3.5 flex flex-col">
          <div className="flex justify-between items-center">
            <Burger />
            <Logo />
            <CitySelect />
          </div>
          <SearchBlock />
        </div>
      </div>
    </header>
  );
};
