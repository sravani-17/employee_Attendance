import Attendance from "../models/Attendance.js";
import User from "../models/User.js";

const getTodayRange = () => {
  const start = new Date();
  start.setHours(0, 0, 0, 0);
  const end = new Date();
  end.setHours(23, 59, 59, 999);
  return { start, end };
};

// GET /api/dashboard/employee
export const getEmployeeDashboard = async (req, res) => {
  try {
    const userId = req.user._id;

    const { start: todayStart, end: todayEnd } = getTodayRange();
    const todayRecord = await Attendance.findOne({
      user: userId,
      date: { $gte: todayStart, $lte: todayEnd }
    });

    const now = new Date();
    const m = now.getMonth();
    const y = now.getFullYear();

    const monthStart = new Date(y, m, 1);
    const monthEnd = new Date(y, m + 1, 0, 23, 59, 59, 999);

    const monthRecords = await Attendance.find({
      user: userId,
      date: { $gte: monthStart, $lte: monthEnd }
    }).sort({ date: -1 });

    let present = 0,
      late = 0,
      halfDay = 0,
      absent = 0,
      totalHours = 0;

    monthRecords.forEach((r) => {
      if (r.status === "present") present++;
      if (r.status === "late") late++;
      if (r.status === "half-day") halfDay++;
      if (r.status === "absent") absent++;
      totalHours += r.totalHours || 0;
    });

    const last7Days = await Attendance.find({
      user: userId
    })
      .sort({ date: -1 })
      .limit(7);

    res.json({
      todayStatus: todayRecord
        ? {
            status: todayRecord.status,
            checkedIn: !!todayRecord.checkInTime,
            checkedOut: !!todayRecord.checkOutTime
          }
        : {
            status: "not-checked-in",
            checkedIn: false,
            checkedOut: false
          },
      monthSummary: {
        present,
        late,
        halfDay,
        absent,
        totalHours: Number(totalHours.toFixed(2))
      },
      recentAttendance: last7Days
    });
  } catch (error) {
    console.error("Employee dashboard error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/dashboard/manager
export const getManagerDashboard = async (req, res) => {
  try {
    const totalEmployees = await User.countDocuments({ role: "employee" });

    const { start, end } = getTodayRange();
    const todayRecords = await Attendance.find({
      date: { $gte: start, $lte: end }
    }).populate("user", "department");

    const presentCount = todayRecords.length;
    const employees = await User.find({ role: "employee" });
    const absentCount = totalEmployees - presentCount;

    const lateArrivals = todayRecords.filter((r) => r.status === "late");

    const weeklyTrend = await Attendance.aggregate([
      {
        $match: {
          date: {
            $gte: new Date(new Date() - 7 * 24 * 60 * 60 * 1000)
          }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$date" }
          },
          count: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    const deptWise = await Attendance.aggregate([
      {
        $lookup: {
          from: "users",
          localField: "user",
          foreignField: "_id",
          as: "user"
        }
      },
      { $unwind: "$user" },
      {
        $group: {
          _id: "$user.department",
          count: { $sum: 1 }
        }
      },
      { $sort: { count: -1 } }
    ]);

    const presentIds = new Set(todayRecords.map((r) => r.user._id.toString()));
    const absentEmployees = employees.filter(
      (e) => !presentIds.has(e._id.toString())
    );

    res.json({
      totalEmployees,
      today: {
        present: presentCount,
        absent: absentCount
      },
      lateArrivals,
      weeklyTrend,
      departmentWise: deptWise,
      absentEmployeesToday: absentEmployees
    });
  } catch (error) {
    console.error("Manager dashboard error:", error);
    res.status(500).json({ message: "Server error" });
  }
};