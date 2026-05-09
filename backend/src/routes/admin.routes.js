import express from "express";

import authMiddleware from "../middleware/auth.middleware.js";
import allowRoles from "../middleware/role.middleware.js";
import roleMiddleware from "../middleware/role.middleware.js";


import {
  createStoreOwner,
  createStore,
  getAdminStats,
  getAllUsers,
  getAllStoresAdmin,
  createNormalUser,
  createAdminUser,
  getUserDetails,
} from "../controllers/admin.controller.js";

const router = express.Router();

router.get(
  "/dashboard",
  authMiddleware,
  allowRoles("ADMIN"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome Admin",
    });
  }
);

router.post(
  "/create-store-owner",
  authMiddleware,
  allowRoles("ADMIN"),
  createStoreOwner
);

router.post(
  "/create-store",
  authMiddleware,
  allowRoles("ADMIN"),
  createStore
);

router.get(
  "/stats",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getAdminStats
);

router.get(
  "/users",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getAllUsers
);

router.get(
  "/stores",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getAllStoresAdmin
);

router.post(
  "/create-user",
  authMiddleware,
  roleMiddleware("ADMIN"),
  createNormalUser
);

router.post(
  "/create-admin",
  authMiddleware,
  roleMiddleware("ADMIN"),
  createAdminUser
);

router.get(
  "/users/:id",
  authMiddleware,
  roleMiddleware("ADMIN"),
  getUserDetails
);
export default router;