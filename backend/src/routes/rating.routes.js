import express from "express";

import authMiddleware from "../middleware/auth.middleware.js";

import {
  submitRating,
  updateRating
} from "../controllers/rating.controller.js";

const router = express.Router();

router.post(
  "/submit",
  authMiddleware,
  submitRating
);

router.put(
  "/update/:storeId",
  authMiddleware,
  updateRating
);

export default router;