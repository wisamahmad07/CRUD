import express from "express";
import cors from "cors";
import "dotenv/config.js";
import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import userRouter from "./routes/userRoute.js";
import taskRouter from "./routes/taskRoute.js";
import { errorHandler } from "./middleware/errorHandler.js";
// import productRouter from "./routes/productRoute.js";

// App Configuration
const app = express();
const port = process.env.PORT || 4000;

// Middleware
app.use(cors());
app.use(express.json());
connectDB();
app.use(errorHandler);
connectCloudinary();

// api endpoints
app.use("/api/user", userRouter);
app.use("/api/task", taskRouter);
// app.use("/api/product", productRouter);

// Home route
app.get("/", (req, res) => {
  res.send("Welcome to the Task Manager API");
});
// Start the server
app.listen(port, () => {
  console.log("server is running on port " + port);
});
