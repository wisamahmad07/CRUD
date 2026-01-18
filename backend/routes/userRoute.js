import express from "express";
import {
  userLogin,
  userRegister,
  adminLogin,
  /* 
  isSubscribed,
  subscribedUser, */
  getUsers,
} from "../controllers/userController.js";
import adminAuth from "../middleware/adminAuth.js";

const userRouter = express.Router();

userRouter.post("/login", userLogin);
userRouter.post("/register", userRegister);
userRouter.post("/admin", adminLogin);
// userRouter.post("/isSubscribed", isSubscribed);
userRouter.post("/users", adminAuth, getUsers);
// admin
// userRouter.get("/subscribedUser", adminAuth, subscribedUser);

export default userRouter;
