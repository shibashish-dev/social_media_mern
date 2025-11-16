import express from "express";
import {
  addToCircle,
  joinCircle,
  leaveCircle,
  getUserCircle,
  getOutgoingCircleReq,
  getCircleDetails,
  declineCircle,
} from "../controllers/circle.controller.js";
import { protectRoute } from "../middleware/auth.middleware.js";
const router = express.Router();
router.use(protectRoute);
router.get("/", getUserCircle);
router.post("/add/:id", addToCircle);
router.post("/join/:id", joinCircle);
router.post("/decline/:id", declineCircle);
router.delete("/leave/:id", leaveCircle);
router.get("/outgoing-circle", getOutgoingCircleReq);
router.get("/requests", getCircleDetails); // Assuming this is to get circle requests
export default router;
