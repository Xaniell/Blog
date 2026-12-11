import User from "../models/userModel.js";
import jwt from "jsonwebtoken";

export const protect = async (req, res, next) => {
  try {
    const token = req.cookies.accessToken;

    if (!token) {
      return res.status(401).json({ message: "User Not authorized, no token" });
    }

    const verified = jwt.verify(token, process.env.JWT_ACCESS_TOKEN_SECRET);
    req.user = await User.findById(verified.id).select("-password");

    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(401).json({ message: "User not found, please login" });
    }

    req.user = user;
    next();
  } catch (error) {
    res.status(401).json({ message: "User not authorized, Please login" });
  }
};
