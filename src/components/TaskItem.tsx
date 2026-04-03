import { useState } from "react";
import type { Task } from "../types/task";
import { Pencil, Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useTasks } from "../hooks/useTasks";
import { motion } from "framer-motion";

export default function TaskItem({ task }: { task: Task }) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const navigate = useNavigate();
  const { deleteTask } = useTasks();

  const isCompleted = task.status === "completed";

  const firstLetter = task.title.charAt(0).toUpperCase();

  const statusColor = {
    pending: "#D0D0D0",
    "in-progress": "#FFB03C",
    completed: "#368A04",
  }[task.status];

  const statusLabel = {
    pending: "Pending",
    "in-progress": "In Progress",
    completed: "Completed",
  }[task.status];

  const formattedDate = new Date(task.createdAt).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <motion.div
      layout
      initial={{ opacity: 1 }}
      animate={
        isDeleting
          ? { opacity: 0, x: 50, scale: 0.95 }
          : { opacity: 1, x: 0, scale: 1 }
      }
      transition={{ duration: 0.2 }}
      className="flex gap-3 p-3 border-b hover:bg-gray-50 hover:shadow-sm transition relative"
    >
      <div className="w-9 h-9 rounded-full bg-white border border-[#034EA2] text-[#034EA2] flex items-center justify-center font-semibold">
        {firstLetter}
      </div>
      <div className="flex-1 flex flex-col gap-1">
        <div className="flex justify-between items-center">
          <p className="font-semibold text-[#034EA2] text-sm sm:text-base">
            {task.title}
          </p>

          <div className="flex items-center gap-1 text-xs">
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: statusColor }}
            />
            {statusLabel}
          </div>
        </div>

        <p className="text-xs sm:text-sm text-gray-500">{task.description}</p>

        <div className="flex justify-between items-center mt-1">
          <span className="text-xs text-gray-400">{formattedDate}</span>
          {!isCompleted && (
            <div className="flex gap-3">
              <button
                onClick={() => navigate(`/edit/${task.id}`)}
                className="p-1 rounded hover:bg-gray-200 transition"
              >
                <Pencil size={16} />
              </button>

              <button
                disabled={isDeleting}
                onClick={() => setShowConfirm(true)}
                className="p-1 rounded hover:bg-gray-200 transition text-[#E32A34]"
                aria-label="Delete task"
              >
                <Trash2 size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
      {showConfirm && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black/20 z-50"
          onClick={() => setShowConfirm(false)}
        >
          <div
            className="bg-white p-4 rounded-lg shadow-md space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-2">
              <h2 className="text-sm font-semibold text-gray-800">
                Delete Task
              </h2>

              <p className="text-sm text-gray-500">
                Are you sure you want to delete{" "}
                <span className="font-medium text-gray-700">
                  "{task.title}"
                </span>
                ?
              </p>
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-3 py-1 border border-[#034EA2] text-[#034EA2] rounded"
              >
                Cancel
              </button>

              <button
                disabled={isDeleting}
                onClick={() => {
                  setIsDeleting(true);
                  setTimeout(() => {
                    deleteTask(task.id);
                  }, 200);
                }}
                className="px-3 py-1 bg-[#E32A34] text-white rounded"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
}
