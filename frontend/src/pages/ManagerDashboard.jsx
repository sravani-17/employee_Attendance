import React, { useEffect, useState } from "react";
import api from "../api";

const ManagerDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      const res = await api.get("/dashboard/manager");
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

  const { totalEmployees, today, lateArrivals, weeklyTrend, departmentWise, absentEmployeesToday } =
    data || {};

  return (
    <div>
      <h2 className="mb-2">Manager Dashboard</h2>

      <div className="flex" style={{ flexWrap: "wrap" }}>
        <div className="card" style={{ flex: 1, minWidth: "230px" }}>
          <h3 className="text-lg mb-1">Summary</h3>
          <p className="text-sm mb-1">Total Employees: {totalEmployees}</p>
          <p className="text-sm mb-1">Present Today: {today?.present}</p>
          <p className="text-sm">Absent Today: {today?.absent}</p>
        </div>

        <div className="card" style={{ flex: 1, minWidth: "230px" }}>
          <h3 className="text-lg mb-1">Late Arrivals Today</h3>
          {lateArrivals?.length ? (
            <ul className="text-sm">
              {lateArrivals.map((rec) => (
                <li key={rec._id}>
                  {rec.user?.name} ({rec.user?.employeeId})
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm">No late arrivals today.</p>
          )}
        </div>
      </div>

      <div className="card">
        <h3 className="text-lg mb-1">Weekly Attendance Trend (count)</h3>
        {weeklyTrend?.length ? (
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Records</th>
              </tr>
            </thead>
            <tbody>
              {weeklyTrend.map((d) => (
                <tr key={d._id}>
                  <td>{d._id}</td>
                  <td>{d.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-sm">No data.</p>
        )}
      </div>

      <div className="card">
        <h3 className="text-lg mb-1">Department-wise Attendance (count)</h3>
        {departmentWise?.length ? (
          <table className="table">
            <thead>
              <tr>
                <th>Department</th>
                <th>Records</th>
              </tr>
            </thead>
            <tbody>
              {departmentWise.map((d) => (
                <tr key={d._id}>
                  <td>{d._id}</td>
                  <td>{d.count}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-sm">No data.</p>
        )}
      </div>

      <div className="card">
        <h3 className="text-lg mb-1">Absent Employees Today</h3>
        {absentEmployeesToday?.length ? (
          <ul className="text-sm">
            {absentEmployeesToday.map((emp) => (
              <li key={emp._id}>
                {emp.name} ({emp.employeeId}) - {emp.department}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm">No one is absent.</p>
        )}
      </div>
    </div>
  );
};

export default ManagerDashboard;