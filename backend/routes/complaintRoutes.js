import {
  createComplaint,
  getComplaints,
} from "../controllers/complaintController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import express from "express";
import upload from "../middleware/uploadMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, upload.single("photo"), createComplaint);
router.get("/mine", authMiddleware, getComplaints);

export default router;
