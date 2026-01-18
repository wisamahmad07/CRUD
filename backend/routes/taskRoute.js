import express from "express";
import {
  createTask,
  softDeleteTask,
  getTasks,
  getUserTasks,
  handleStatus,
} from "../controllers/taskController.js";
import adminAuth from "../middleware/adminAuth.js";
import userAuth from "../middleware/userAuth.js";

const taskRouter = express.Router();

taskRouter.post("/taskapi", userAuth, createTask);
taskRouter.get("/usertaskapi", userAuth, getUserTasks);
taskRouter.get("/alltaskapi", adminAuth, getTasks);
taskRouter.delete("/taskapi/:id", adminAuth, softDeleteTask);
taskRouter.post("/handlestatus", userAuth, handleStatus);

export default taskRouter;
