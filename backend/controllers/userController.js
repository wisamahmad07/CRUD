import userModel from "../models/userModel.js";
import validator from "validator";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { asyncHandler } from "../utils/asyncHandler.js";

// create user jwt token
const createToken = (id, role) => {
  return jwt.sign({ id, role }, process.env.JWT_SECRET_KEY, {
    expiresIn: process.env.JWT_EXPIRATION_TIME,
  });
};

// route for user login
const userLogin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  // check user is already exists or not
  const existingUser = await userModel.findOne({ email });
  if (!existingUser) {
    return res
      .status(400)
      .json({ success: false, message: "User does not exist" });
  }
  // validating email format
  if (!validator.isEmail(email)) {
    return res.json({
      success: false,
      message: "Email is not valid",
    });
  }
  // checking password
  const isPasswordValid = await bcrypt.compare(password, existingUser.password);
  if (!isPasswordValid) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid password" });
  }

  if (existingUser.role === undefined) {
    res.status(200).json({
      success: false,
      message: "Error in login",
      token: "",
    });
  }

  if (existingUser.role === "user") {
    const token = createToken(existingUser._id, "user");
    res.status(200).json({
      success: true,
      message: "User logged in successfully",
      token,
    });
  } else {
    res.status(200).json({
      success: false,
      message: "You are not Authorized to login",
    });
  }
});

// route for user registration
const userRegister = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  // check user is already exists or not
  const existingUser = await userModel.findOne({ email });

  if (existingUser) {
    return res
      .status(400)
      .json({ sucess: false, message: "User already exists" });
  }
  // validating email format or strong password
  if (!validator.isEmail(email)) {
    return res.json({
      success: false,
      message: "Email is not valid",
    });
  }
  if (password.length < 8) {
    return res.json({
      success: false,
      message: "Password must be at least 8 characters long",
    });
  }
  // hashing user password
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);

  const newUser = new userModel({
    name,
    email,
    password: hashedPassword,
  });

  const user = await newUser.save();

  const token = createToken(user._id, "user");
  res.status(201).json({
    success: true,
    message: "User registered successfully",
    token,
  });
});

// route for admin login
const adminLogin = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  // check user is already exists or not
  const existingUser = await userModel.findOne({ email });
  if (!existingUser) {
    return res
      .status(400)
      .json({ success: false, message: "User does not exist" });
  }
  // validating email format
  if (!validator.isEmail(email)) {
    return res.json({
      success: false,
      message: "Email is not valid",
    });
  }
  // checking password
  const isPasswordValid = await bcrypt.compare(password, existingUser.password);
  if (!isPasswordValid) {
    return res
      .status(400)
      .json({ success: false, message: "Invalid password" });
  }

  if (existingUser.role === undefined) {
    res.status(200).json({
      success: false,
      message: "Error in login",
      token: "",
    });
  }
  if (existingUser.role === "admin") {
    const token = createToken(existingUser._id, "admin");
    res.status(200).json({
      success: true,
      message: "Admin logged in successfully",
      token,
    });
  } else {
    res.status(200).json({
      success: false,
      message: "Not Authorized",
      token: "",
    });
  }
});

// subscribe user to newsletter
/* const isSubscribed = async (req, res) => {
  try {
    const { email } = req.body;

    // Validate email format
    if (!validator.isEmail(email)) {
      return res.json({
        success: false,
        message: "Email is not valid",
      });
    }

    // Check if user exists
    const existingUser = await userModel.findOne({ email });

    if (!existingUser) {
      return res.json({
        success: false,
        message: "User not found",
      });
    }

    // Check if already subscribed
    if (existingUser.isSubscribed === true) {
      return res.json({
        success: true,
        message:
          "User is already subscribed, we will email you vouchers and discounts soon",
      });
    }

    // Update isSubscribe to true
    existingUser.isSubscribed = true;
    await existingUser.save();

    return res.json({
      success: true,
      message: "User subscription updated successfully",
    });
  } catch (error) {
    res.json({
      success: false,
      message: "Something went wrong, please try again later. " + error.message,
    });
  }
};

const subscribedUser = async (req, res) => {
  try {
    const subscribedUsers = await userModel
      .find({ isSubscribed: true })
      .select("email -_id");

    // Extract only email strings
    const emailList = subscribedUsers.map((user) => user.email);

    res.json({
      success: true,
      message: "Subscribed users fetched successfully",
      subscribedUsers: emailList,
    });
  } catch (error) {
    res.json({
      success: false,
      message: "Something went wrong, please try again later. " + error.message,
    });
  }
}; */

const getUsers = asyncHandler(async (req, res) => {
  const users = await userModel.find({}).select("-password -__v");

  if (!users) {
    return res.status(404).json({
      success: false,
      message: "User not found",
    });
  }

  res.status(200).json({
    success: true,
    users,
  });
});

export {
  userLogin,
  userRegister,
  adminLogin,
  /*
  isSubscribed,
  subscribedUser, */
  getUsers,
};
