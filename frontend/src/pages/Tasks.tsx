import React, { useContext, useEffect, useState } from "react";
import { ShopContext } from "../contexts/ShopContext";
import axios from "axios";
import { toast } from "react-toastify";

interface Task {
  _id: string;
  title: string;
  description?: string;
  status: "pending" | "in-progress" | "completed";
  dueDate?: string;
  isDeleted: boolean;
}
const Tasks = () => {
  const { token, backendUrl } = useContext(ShopContext)!;
  const [tasks, setTasks] = useState<Task[]>([]);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    dueDate: "",
  });
  const [loading, setLoading] = useState(false);

  // 2. Create Task
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title) return;

    try {
      setLoading(true);
      const response = await axios.post(
        backendUrl + "/api/task/taskapi",
        { formData },
        {
          headers: { token },
        }
      );
      if (response.data.success) {
        setTasks([response.data.task, ...tasks]);
        setFormData({ title: "", description: "", dueDate: "" });
      }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        toast.error(error.response.data.message || "Error logging in..");
      } else {
        toast.error("Error logging in... Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await axios.get(backendUrl + "/api/task/usertaskapi", {
          headers: { token },
        });
        console.log("response.data :>> ", response.data.tasks);
        if (response.data.success) {
          setTasks(response.data.tasks);
        }
      } catch (err) {
        console.error("Failed to fetch tasks", err);
      }
    };

    if (token) fetchTasks();
  }, [backendUrl, token]);
  // 3. Soft Delete Task
  const handleStatus = async (id: string, status: string) => {
    try {
      const response = await axios.post(
        `${backendUrl}/api/task/handlestatus`,
        { id, status },
        {
          headers: { token },
        }
      );
      if (response.data.success) {
        setTasks((prev) =>
          prev.map((task) =>
            task._id === id
              ? { ...task, status: status as Task["status"] }
              : task
          )
        );
        toast.success(response.data.message);
      }
    } catch (error) {
      if (axios.isAxiosError(error) && error.response) {
        toast.error(error.response.data.message || "Error logging in..");
      } else {
        toast.error("Error logging in... Please try again.");
      }
    }
  };

  return (
    <div>
      {/* --- Create Task Form --- */}
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg shadow-md mb-8 border border-gray-200"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <input
            type="text"
            placeholder="Task Title (Required)"
            className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.title}
            onChange={(e) =>
              setFormData({ ...formData, title: e.target.value })
            }
            required
          />
          <input
            type="date"
            className="border p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={formData.dueDate}
            onChange={(e) =>
              setFormData({ ...formData, dueDate: e.target.value })
            }
          />
        </div>
        <textarea
          placeholder="Description"
          className="border p-2 rounded w-full mb-4 focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={2}
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
        />
        <button
          disabled={loading}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Adding..." : "Add Task"}
        </button>
      </form>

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
                <select
                  value={task.status}
                  onChange={(e) => handleStatus(task._id, e.target.value)}
                  className={`px-2 py-1 text-xs rounded-full border outline-none cursor-pointer
    ${
      task.status === "completed"
        ? "bg-green-100 text-green-800 border-green-200"
        : task.status === "in-progress"
        ? "bg-yellow-100 text-yellow-800 border-yellow-200"
        : "bg-gray-100 text-gray-800 border-gray-200"
    }`}
                >
                  <option value="pending">Pending</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Tasks;
