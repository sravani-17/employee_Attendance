import Attendance from "../models/Attendance.js";
import User from "../models/User.js";

// Helper: get start/end of today
const getTodayRange = () => {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  return { start, end };
};

// POST /api/attendance/checkin
export const checkIn = async (req, res) => {
  try {
    const userId = req.user._id;
    const { start, end } = getTodayRange();

    let record = await Attendance.findOne({
      user: userId,
      date: { $gte: start, $lte: end }
    });

    if (record && record.checkInTime) {
      return res.status(400).json({ message: "Already checked in today" });
    }

    const now = new Date();
    const status = now.getHours() > 9 ? "late" : "present";

    if (!record) {
      record = await Attendance.create({
        user: userId,
        date: now,
        checkInTime: now,
        status
      });
    } else {
      record.checkInTime = now;
      record.status = status;
      await record.save();
    }

    res.json({ message: "Check-in successful", record });
  } catch (error) {
    console.error("Check-in error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// POST /api/attendance/checkout
export const checkOut = async (req, res) => {
  try {
    const userId = req.user._id;
    const { start, end } = getTodayRange();

    const record = await Attendance.findOne({
      user: userId,
      date: { $gte: start, $lte: end }
    });

    if (!record || !record.checkInTime) {
      return res
        .status(400)
        .json({ message: "You must check in before check out" });
    }

    if (record.checkOutTime) {
      return res.status(400).json({ message: "Already checked out today" });
    }

    const now = new Date();
    record.checkOutTime = now;

    const diffMs = now - record.checkInTime;
    const hours = diffMs / (1000 * 60 * 60);
    record.totalHours = Number(hours.toFixed(2));

    if (record.totalHours < 4) {
      record.status = "half-day";
    } else if (record.totalHours < 8 && record.status === "present") {
      record.status = "late";
    }

    await record.save();

    res.json({ message: "Check-out successful", record });
  } catch (error) {
    console.error("Check-out error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/attendance/my-history
export const getMyHistory = async (req, res) => {
  try {
    const userId = req.user._id;
    const { month, year } = req.query;

    let filter = { user: userId };
    if (month && year) {
      const m = parseInt(month) - 1;
      const y = parseInt(year);
      const start = new Date(y, m, 1);
      const end = new Date(y, m + 1, 0, 23, 59, 59, 999);
      filter.date = { $gte: start, $lte: end };
    }

    const records = await Attendance.find(filter).sort({ date: -1 });

    res.json(records);
  } catch (error) {
    console.error("My history error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/attendance/my-summary
export const getMySummary = async (req, res) => {
  try {
    const userId = req.user._id;
    const { month, year } = req.query;

    const now = new Date();
    const m = month ? parseInt(month) - 1 : now.getMonth();
    const y = year ? parseInt(year) : now.getFullYear();

    const start = new Date(y, m, 1);
    const end = new Date(y, m + 1, 0, 23, 59, 59, 999);

    const records = await Attendance.find({
      user: userId,
      date: { $gte: start, $lte: end }
    });

    let present = 0,
      late = 0,
      halfDay = 0,
      absent = 0,
      totalHours = 0;

    records.forEach((r) => {
      if (r.status === "present") present++;
      if (r.status === "late") late++;
      if (r.status === "half-day") halfDay++;
      if (r.status === "absent") absent++;
      totalHours += r.totalHours || 0;
    });

    res.json({
      month: m + 1,
      year: y,
      present,
      late,
      halfDay,
      absent,
      totalHours: Number(totalHours.toFixed(2))
    });
  } catch (error) {
    console.error("My summary error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/attendance/today
export const getTodayStatus = async (req, res) => {
  try {
    const userId = req.user._id;
    const { start, end } = getTodayRange();

    const record = await Attendance.findOne({
      user: userId,
      date: { $gte: start, $lte: end }
    });

    if (!record) {
      return res.json({ status: "not-checked-in" });
    }

    res.json({
      status: record.status,
      checkedIn: !!record.checkInTime,
      checkedOut: !!record.checkOutTime,
      record
    });
  } catch (error) {
    console.error("Today status error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// -------- MANAGER ENDPOINTS ----------

// GET /api/attendance/all
export const getAllAttendance = async (req, res) => {
  try {
    const { employeeId, date, status } = req.query;

    let filter = {};
    if (status) filter.status = status;

    if (date) {
      const d = new Date(date);
      const start = new Date(d);
      start.setHours(0, 0, 0, 0);
      const end = new Date(d);
      end.setHours(23, 59, 59, 999);
      filter.date = { $gte: start, $lte: end };
    }

    let userFilter = {};
    if (employeeId) {
      userFilter.employeeId = employeeId;
    }

    const users = await User.find(userFilter);
    const userIds = users.map((u) => u._id);

    if (userIds.length > 0) {
      filter.user = { $in: userIds };
    }

    const records = await Attendance.find(filter)
      .populate("user", "name email employeeId department role")
      .sort({ date: -1 });

    res.json(records);
  } catch (error) {
    console.error("All attendance error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/attendance/employee/:id
export const getEmployeeAttendance = async (req, res) => {
  try {
    const { id } = req.params;

    const records = await Attendance.find({ user: id }).sort({ date: -1 });

    res.json(records);
  } catch (error) {
    console.error("Employee attendance error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/attendance/summary
export const getTeamSummary = async (req, res) => {
  try {
    const summary = await Attendance.aggregate([
      {
        $group: {
          _id: "$user",
          totalDays: { $sum: 1 },
          totalHours: { $sum: "$totalHours" },
          present: {
            $sum: { $cond: [{ $eq: ["$status", "present"] }, 1, 0] }
          },
          late: {
            $sum: { $cond: [{ $eq: ["$status", "late"] }, 1, 0] }
          },
          halfDay: {
            $sum: { $cond: [{ $eq: ["$status", "half-day"] }, 1, 0] }
          },
          absent: {
            $sum: { $cond: [{ $eq: ["$status", "absent"] }, 1, 0] }
          }
        }
      },
      {
        $lookup: {
          from: "users",
          localField: "_id",
          foreignField: "_id",
          as: "user"
        }
      },
      { $unwind: "$user" },
      {
        $project: {
          _id: 0,
          userId: "$user._id",
          name: "$user.name",
          email: "$user.email",
          employeeId: "$user.employeeId",
          department: "$user.department",
          totalDays: 1,
          totalHours: 1,
          present: 1,
          late: 1,
          halfDay: 1,
          absent: 1
        }
      }
    ]);

    res.json(summary);
  } catch (error) {
    console.error("Team summary error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/attendance/today-status
export const getTodayTeamStatus = async (req, res) => {
  try {
    const { start, end } = getTodayRange();

    const todayRecords = await Attendance.find({
      date: { $gte: start, $lte: end }
    }).populate("user", "name employeeId department");

    const employees = await User.find({ role: "employee" });

    const present = todayRecords.map((r) => r.user);
    const presentIds = new Set(todayRecords.map((r) => r.user._id.toString()));

    const absent = employees.filter((e) => !presentIds.has(e._id.toString()));

    res.json({
      presentCount: present.length,
      absentCount: absent.length,
      present,
      absent
    });
  } catch (error) {
    console.error("Today team status error:", error);
    res.status(500).json({ message: "Server error" });
  }
};