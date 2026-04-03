import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

type Props = {
  title: string;
  count: number;
  children: ReactNode;
  isOpen: boolean;
  onToggle: () => void;
};

export default function TaskSection({
  title,
  count,
  isOpen,
  onToggle,
  children,
}: Props) {
  const isEmpty = count === 0;

  return (
    <div className="bg-white border rounded-lg shadow-sm h-fit">
      <div
        onClick={onToggle}
        className="flex justify-between px-3 py-2 cursor-pointer"
      >
        <span>
          {title} ({count})
        </span>
        <span>
          {isOpen ? (
            <ChevronUp size={18} className="text-[#034EA2]" />
          ) : (
            <ChevronDown size={18} className="text-[#034EA2]" />
          )}
        </span>
      </div>

      {isOpen && (
        <div>
          {isEmpty ? (
            <p className="p-2 text-gray-400 text-sm text-center">No tasks</p>
          ) : (
            <motion.div layout>{children}</motion.div>
          )}
        </div>
      )}
    </div>
  );
}
