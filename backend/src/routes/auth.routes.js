import express from "express";
import {
  registerUser,
  loginUser,
  updatePassword,
  logoutUser,
} from "../controllers/auth.controller.js";


import authMiddleware  from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.put(
  "/update-password",
  authMiddleware,
  updatePassword
);
router.post("/logout", logoutUser);

export default router;