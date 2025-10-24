import { Menu } from "lucide-react";

export const Burger = ({ onClick }: { onClick: () => void }) => {
  return (
    <button onClick={onClick} className="p-1 active:scale-95 transition">
      <Menu size={30} />
    </button>
  );
};
