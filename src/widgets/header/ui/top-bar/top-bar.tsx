import { cn } from "@/shared/lib/utils";
import Image from "next/image";

interface TopBarProps {
  className?: string;
}

export const TopBar: React.FC<TopBarProps> = ({ className }) => {
  return (
    <ul
      className={cn(
        "flex items-center justify-center gap-2.5 text-[11.5px] font-medium h-[25px] bg-white",
        className,
      )}
    >
      <li className="flex items-center gap-1">
        <Image alt="18+" height={18} width={18} priority src="/18+.svg" />
        <span>Для совершеннолетних</span>
      </li>
      <li className="flex items-center gap-1">
        <Image
          alt="интим-услуги запрещены"
          height={18}
          width={18}
          priority
          src="/no-sex.svg"
        />
        <span>Публикации интим-услуг запрещена</span>
      </li>
    </ul>
  );
};
