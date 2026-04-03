import { useEffect, useState } from "react";
import { useTasks } from "../hooks/useTasks";
import TaskSection from "../components/TaskSection";
import TaskItem from "../components/TaskItem";
import { useNavigate } from "react-router-dom";
import type { TaskStatus, Task } from "../types/task";
import { Search } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Home() {
  const { tasks } = useTasks();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<"all" | "completed" | "incomplete">(
    "all",
  );
  const [activeSection, setActiveSection] = useState<TaskStatus | null>(
    "in-progress",
  );
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const filtered = tasks.filter((t) => {
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase());

    if (filter === "completed")
      return matchesSearch && t.status === "completed";
    if (filter === "incomplete")
      return matchesSearch && t.status !== "completed";

    return matchesSearch;
  });

  const allSections: { key: TaskStatus; title: string }[] = [
    { key: "in-progress", title: "In Progress" },
    { key: "pending", title: "Pending" },
    { key: "completed", title: "Completed" },
  ];

  const visibleSections = allSections.filter(({ key }) => {
    if (filter === "completed") return key === "completed";
    if (filter === "incomplete") return key !== "completed";
    return true;
  });

  const grouped: Record<TaskStatus, Task[]> = {
    "in-progress": filtered.filter((t) => t.status === "in-progress"),
    pending: filtered.filter((t) => t.status === "pending"),
    completed: filtered.filter((t) => t.status === "completed"),
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center">
      <div className="w-full lg:max-w-6xl lg:mx-auto bg-white flex flex-col shadow-md rounded-lg">
        <div className="p-3 sm:p-4 md:p-5">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              placeholder="Search To-Do"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full border rounded-lg pl-10 pr-3 py-2 focus:ring-2 focus:ring-[#034EA2] outline-none"
            />
          </div>
        </div>

        <div className="px-3 sm:px-4 md:px-5 flex gap-2">
          {["all", "completed", "incomplete"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f as any)}
              className={`px-3 py-1 rounded-full text-sm border transition ${filter === f ? "bg-[#034EA2] text-white" : "bg-white text-gray-600 hover:bg-gray-100"}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto pt-4 px-3 sm:px-4 md:px-5">
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-3">
            {visibleSections.map(({ key, title }) => {
              const tasks = grouped[key];

              return (
                <TaskSection
                  key={key}
                  title={title}
                  count={tasks.length}
                  isOpen={isMobile ? activeSection === key : true}
                  onToggle={() =>
                    isMobile &&
                    setActiveSection((prev) => (prev === key ? null : key))
                  }
                >
                  <AnimatePresence>
                    {tasks.map((task) => (
                      <motion.div
                        key={task.id}
                        layout
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                      >
                        <TaskItem task={task} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </TaskSection>
              );
            })}
          </div>
        </div>

        <button
          onClick={() => navigate("/add")}
          className="fixed bottom-6 right-6 bg-[#034EA2] text-white w-12 h-12 rounded-full"
        >
          +
        </button>
      </div>
    </div>
  );
}
