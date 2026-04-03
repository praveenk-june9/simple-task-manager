import { useParams, useNavigate } from "react-router-dom";
import { useTasks } from "../hooks/useTasks";
import { useState } from "react";

export default function EditTask() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tasks, editTask } = useTasks();

  const task = tasks.find((t) => t.id === id);

  const [title, setTitle] = useState(task?.title || "");
  const [description, setDescription] = useState(task?.description || "");
  const [status, setStatus] = useState(task?.status || "pending");

  if (!task) return <div className="p-4">Task not found</div>;

  const handleUpdate = () => {
    if (!title.trim()) return;

    editTask({
      ...task,
      title,
      description,
      status,
    });

    navigate("/");
  };

  return (
    <div className="min-h-full bg-gray-50">
      <div className="p-4 space-y-4 max-w-xl mx-auto">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#034EA2]"
        />

        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 h-28 resize-none focus:outline-none focus:ring-2 focus:ring-[#034EA2]"
        />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as any)}
          className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#034EA2]"
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <div className="flex justify-between gap-3 pt-2">
          <button
            onClick={() => navigate("/")}
            className="min-w-[120px] px-4 py-2 rounded-lg bg-white text-[#034EA2] border border-[#034EA2] hover:bg-gray-100 transition"
          >
            Cancel
          </button>

          <button
            onClick={handleUpdate}
            className="min-w-[120px] px-4 py-2 rounded-lg bg-[#034EA2] text-white hover:opacity-90 transition"
          >
            Update
          </button>
        </div>
      </div>
    </div>
  );
}
