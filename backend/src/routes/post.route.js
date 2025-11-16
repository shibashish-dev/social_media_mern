import express from "express";
import { postValidator } from "../validators/post.validator.js";
import { upload } from "../services/storage.service.js";
const router = express.Router();
import {
  getPosts,
  createPost,
  updatePost,
  deletePost,
  getUserPosts,
  likePost,
  getPostById,
} from "../controllers/post.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";
router.use(protectRoute);
router.get("/", getPosts);
router.post(
  "/create",
  upload("medias").array("media"),
  postValidator,
  createPost
);
router.get("/user/:id", getUserPosts);
router.put("/:id", updatePost);
router.delete("/:id", deletePost);
router.post("/:id/like", likePost);
router.get("/:id", getPostById);
export default router;
