import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

type Props = {
  title: string;
  showBack?: boolean;
};

export default function Header({ title, showBack }: Props) {
  const navigate = useNavigate();

  return (
    <div className="flex items-center gap-3 px-4 py-3 bg-[#034EA2] border-b">
      {showBack && (
        <button
          onClick={() => navigate(-1)}
          className="p-1 rounded hover:bg-gray-100 transition text-white"
        >
          <ArrowLeft size={22} />
        </button>
      )}

      <h1 className="text-lg font-semibold text-white">{title}</h1>
    </div>
  );
}
