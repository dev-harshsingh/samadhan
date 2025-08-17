import authMiddleware from "../middleware/authMiddleware.js";
import { isAdmin } from "../middleware/isAdmin.js";
import {
  allComplaints,
  getComplaint,
  updateStatus,
} from "../controllers/adminController.js";
import express from "express";
const router = express.Router();
router.get("/allComplaints", authMiddleware, isAdmin, allComplaints);
router.get("/complaint/:id", authMiddleware, isAdmin, getComplaint);
router.put("/status/:id", authMiddleware, isAdmin, updateStatus);

export default router;
