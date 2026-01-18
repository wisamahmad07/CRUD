import axios from "axios";
import { useState, useEffect } from "react";
import { toast } from "react-toastify";

const backendUrl = import.meta.env.VITE_BACKEND_URL;

// Define the Task Interface
interface Task {
  _id: string;
  title: string;
  description?: string;
  status: "pending" | "in-progress" | "completed";
  dueDate?: string;
  isDeleted: boolean;
}

const TaskManager = ({ token }: { token: string }) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState(search);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300); // waits until user stops typing

    return () => clearTimeout(timer);
  }, [search]);

  // 1. Fetch Tasks (On Load)
  useEffect(() => {
    const params: Record<string, string | undefined> = {};
    if (statusFilter !== "all") params.status = statusFilter;
    if (debouncedSearch.trim()) params.search = debouncedSearch.trim();
    console.log("debouncedSearch :>> ", debouncedSearch);
    const fetchTasks = async () => {
      try {
        const response = await axios.get(backendUrl + "/api/task/alltaskapi", {
          headers: { token },
          params,
        });

        if (response.data.success) setTasks(response.data.tasks);
      } catch (err) {
        console.error("Failed to fetch tasks", err);
      }
    };

    fetchTasks();
  }, [token, statusFilter, debouncedSearch]);

  const isOverdue = (task: Task) => {
    if (!task.dueDate) return false;
    return (
      new Date(task.dueDate) < new Date() &&
      task.status !== "completed" &&
      !task.isDeleted
    );
  };

  // 3. Soft Delete Task
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this task?")) return;
    try {
      setTasks((prev) =>
        prev.map((task) =>
          task._id === id ? { ...task, isDeleted: !task.isDeleted } : task,
        ),
      );

      const response = await axios.delete(
        `${backendUrl}/api/task/taskapi/${id}`,
        {
          headers: { token },
        },
      );
      if (response.data.success) {
        toast.success(response.data.message);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <div className="flex gap-4 mb-6">
        <input
          type="text"
          placeholder="Search tasks..."
          className="border px-3 py-2 rounded w-full"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border px-3 py-2 rounded"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All</option>
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      <h1 className="text-3xl font-bold mb-6 text-gray-800">My Tasks</h1>

      {/* --- Task List --- */}
      <div className="space-y-4">
        {tasks.length === 0 ? (
          <p className="text-gray-500 text-center">No active tasks found.</p>
        ) : (
          tasks.map((task) => (
            <div
              key={task._id}
              className="flex justify-between items-center bg-white p-4 rounded shadow hover:shadow-md transition"
            >
              <div>
                <h3 className="font-semibold text-lg text-gray-800">
                  {task.title}
                </h3>
                <p className="text-gray-600 text-sm">{task.description}</p>
                {task.dueDate && (
                  <span className="text-xs text-gray-400 mt-1 block">
                    Due: {new Date(task.dueDate).toLocaleDateString()}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4">
                <h3 className="font-semibold text-lg text-gray-800 flex items-center gap-2">
                  {isOverdue(task) && (
                    <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded">
                      Overdue
                    </span>
                  )}
                </h3>
                <span
                  className={`px-2 py-1 text-xs rounded-full ${
                    task.status === "completed"
                      ? "bg-green-100 text-green-800"
                      : task.status === "in-progress"
                        ? "bg-yellow-100 text-yellow-800"
                        : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {task.status}
                </span>

                <button
                  onClick={() => handleDelete(task._id)}
                  className="text-red-500 hover:text-red-700 font-medium text-sm"
                >
                  {task.isDeleted ? "Restore" : "Delete"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default TaskManager;
