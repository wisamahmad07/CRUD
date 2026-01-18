import jwt from "jsonwebtoken";

const adminAuth = (req, res, next) => {
  try {
    const token = req.headers.token;
    if (!token) {
      return res
        .status(401)
        .json({ success: false, message: "Unauthorized access, Login again" });
    }
    const decoded = jwt.verify(token, process.env.JWT_SECRET_KEY);
    req.body.userId = decoded.id;
    req.body.role = decoded.role;

    if (decoded.role !== "admin") {
      return res
        .status(403)
        .json({ success: false, message: "Forbidden access" });
    }
    next();
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal server error, please try again later",
    });
  }
};

export default adminAuth;
