import { useState } from "react";
import { useTasks } from "../hooks/useTasks";
import { useNavigate } from "react-router-dom";

export default function AddTask() {
  const { addTask } = useTasks();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleAdd = () => {
    if (!title.trim()) return;

    addTask({
      title,
      description,
      status: "pending",
      createdAt: new Date().toISOString(),
    });

    navigate("/");
  };

  return (
    <div className="min-h-full bg-gray-50">
      <div className="p-4 space-y-4 max-w-xl mx-auto">
        <input
          placeholder="Enter title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#034EA2]"
        />

        <textarea
          placeholder="Enter description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 h-28 resize-none focus:outline-none focus:ring-2 focus:ring-[#034EA2]"
        />

        <div className="flex justify-between gap-3 pt-2">
          <button
            onClick={() => navigate(-1)}
            className="min-w-[120px] px-4 py-2 rounded-lg bg-white text-[#034EA2] border border-[#034EA2] hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            onClick={handleAdd}
            className="min-w-[120px] px-4 py-2 rounded-lg bg-[#034EA2] text-white hover:opacity-90 transition"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
