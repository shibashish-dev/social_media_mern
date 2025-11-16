import { Router } from "express";
import { register, login, logout } from "../controllers/auth.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";
import {
  loginValidator,
  registerValidator,
} from "../validators/auth.validator.js";

const router = Router();

// Auth routes
router.post("/register", registerValidator, register);
router.post("/login", loginValidator, login);
router.post("/logout", logout);

// Protected route
router.get("/user", protectRoute, (req, res) => {
  res.status(200).json({ user: req.user });
});


export default router;