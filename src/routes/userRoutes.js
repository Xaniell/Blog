import express from "express";
import {
  registerUser,
  loginUser,
  viewProfile,
} from "../controllers/userController.js";
import { protect } from "../middlewares/authMiddleware.js";

const router = express.Router();

// routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/viewProfile", protect, viewProfile);
// router.patch("/changePassword", changePassword);
export default router;
