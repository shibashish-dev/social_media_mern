import express from "express";

import { protectRoute } from "../middleware/auth.middleware.js";
import {
  getQueryUsers,
  getUserById,
  getUsers,
  updateUser,
  uploadCover,
} from "../controllers/user.controller.js";

import { upload } from "../services/storage.service.js";
import { updateUserValidator } from "../validators/user.validator.js";
const router = express.Router();

router.use(protectRoute);

router.get("/", getUsers);
router.put("/update", upload("profiles").single("profile") ,updateUserValidator, updateUser);
router.post("/upload/cover", upload("covers").single("cover"), uploadCover);
router.get("/:id", getUserById);
router.get("/query", getQueryUsers);

export default router;
