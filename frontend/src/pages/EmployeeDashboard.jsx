import React, { useEffect, useState } from "react";
import api from "../api";
import { Link } from "react-router-dom";

const EmployeeDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res = await api.get("/dashboard/employee");
      setData(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  if (loading) return <div>Loading dashboard...</div>;

  const { todayStatus, monthSummary, recentAttendance } = data || {};

  return (
    <div>
      <h2 className="mb-2">Employee Dashboard</h2>

      <div className="flex" style={{ flexWrap: "wrap" }}>
        <div className="card" style={{ flex: 1, minWidth: "230px" }}>
          <h3 className="text-lg mb-1">Today's Status</h3>
          <p className="mb-1">
            Status:{" "}
            <span className={`badge ${todayStatus?.status || ""}`}>
              {todayStatus?.status}
            </span>
          </p>
          <p className="text-sm">
            Checked In: {todayStatus?.checkedIn ? "Yes" : "No"} | Checked Out:{" "}
            {todayStatus?.checkedOut ? "Yes" : "No"}
          </p>
          <div className="mt-2 flex">
            <Link to="/employee/mark" className="btn">
              Quick Check In/Out
            </Link>
          </div>
        </div>

        <div className="card" style={{ flex: 1, minWidth: "230px" }}>
          <h3 className="text-lg mb-1">This Month Summary</h3>
          <p className="text-sm mb-1">Present: {monthSummary?.present}</p>
          <p className="text-sm mb-1">Late: {monthSummary?.late}</p>
          <p className="text-sm mb-1">Half-day: {monthSummary?.halfDay}</p>
          <p className="text-sm mb-1">Absent: {monthSummary?.absent}</p>
          <p className="text-sm">
            Total Hours: {monthSummary?.totalHours?.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg mb-1">Recent Attendance (Last 7 days)</h3>
        {recentAttendance?.length ? (
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Status</th>
                <th>Total Hours</th>
              </tr>
            </thead>
            <tbody>
              {recentAttendance.map((r) => (
                <tr key={r._id}>
                  <td>{new Date(r.date).toLocaleDateString()}</td>
                  <td>
                    <span className={`badge ${r.status}`}>{r.status}</span>
                  </td>
                  <td>{r.totalHours?.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-sm">No attendance records yet.</p>
        )}
      </div>
    </div>
  );
};

export default EmployeeDashboard;