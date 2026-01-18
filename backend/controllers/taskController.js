import Task from "../models/taskModel.js";
import { asyncHandler } from "../utils/asyncHandler.js";

// 1. Create Task
export const createTask = asyncHandler(async (req, res) => {
  const { title, description, dueDate } = req.body.formData;

  if (!title) return res.status(400).json({ message: "Title is required" });

  const newTask = await Task.create({
    title,
    description,
    dueDate,
    owner: req.body.userId,
  });

  res.status(201).json({ success: true, task: newTask });
});

// 2. Get Tasks (Filters out deleted tasks automatically)
export const getTasks = asyncHandler(async (req, res) => {
  const { status, search } = req.query;
  const filter = {};

  // 📌 Status filter
  if (status) {
    filter.status = status;
  }

  // 🔍 Search (title only, safe)
  if (search) {
    filter.title = { $regex: search, $options: "i" };
  }

  console.log("filter :>> ", filter);
  const tasks = await Task.find(filter).sort({ createdAt: -1 }).select("-__v");

  res.status(200).json({
    success: true,
    tasks,
  });
});

// 3. Soft Delete Task
export const softDeleteTask = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const task = await Task.findOne({ _id: id });
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  // 2. Toggle the value in JavaScript (Simple and Clean)
  task.isDeleted = !task.isDeleted;

  // 3. Save the changes
  await task.save();

  // 4. Return
  const message = task.isDeleted ? "Task moved to trash" : "Task restored";
  console.log("message :>> ", message);
  res.status(200).json({
    success: true,
    message,
    task,
  });
});

// 4. getUserTasks
export const getUserTasks = asyncHandler(async (req, res) => {
  const { userId } = req.body;

  const tasks = await Task.find({ owner: userId, isDeleted: false });
  if (!tasks) return res.status(404).json({ message: "Task not found" });

  res
    .status(200)
    .json({ success: true, message: "Tasks fetch successfully", tasks });
});

export const handleStatus = asyncHandler(async (req, res) => {
  const { userId, id, status } = req.body;

  const task = await Task.findOne({ _id: id, owner: userId });
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  const prevStatus = task.status;

  // 🚫 Business Rules
  if (prevStatus === "pending" && status === "completed") {
    return res.status(400).json({
      success: false,
      message: "Task must be in-progress before completion",
    });
  }

  if (
    (prevStatus === "completed" && status !== "completed") ||
    (prevStatus === "in-progress" && status === "pending")
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid task status transition",
    });
  }

  // ✅ Valid transition
  task.status = status;
  await task.save();

  res.status(200).json({
    success: true,
    message: "Task status updated successfully",
    task,
  });
});
