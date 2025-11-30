import express from "express";
import {
  checkIn,
  checkOut,
  getMyHistory,
  getMySummary,
  getTodayStatus,
  getAllAttendance,
  getEmployeeAttendance,
  getTeamSummary,
  getTodayTeamStatus
} from "../controllers/attendanceController.js";

import { protect, managerOnly } from "../middleware/authMiddleware.js";

const router = express.Router();

// Employee
router.post("/checkin", protect, checkIn);
router.post("/checkout", protect, checkOut);
router.get("/my-history", protect, getMyHistory);
router.get("/my-summary", protect, getMySummary);
router.get("/today", protect, getTodayStatus);

// Manager
router.get("/all", protect, managerOnly, getAllAttendance);
router.get("/employee/:id", protect, managerOnly, getEmployeeAttendance);
router.get("/summary", protect, managerOnly, getTeamSummary);
router.get("/today-status", protect, managerOnly, getTodayTeamStatus);

export default router;