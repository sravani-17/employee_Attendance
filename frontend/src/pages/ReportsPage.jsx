import React, { useEffect, useState } from "react";
import api from "../api";

const ReportsPage = () => {
  const [summary, setSummary] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchSummary = async () => {
    try {
      setLoading(true);
      const res = await api.get("/attendance/summary");
      setSummary(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSummary();
  }, []);

  const handleExport = async () => {
    // you can later connect to /api/attendance/export (CSV)
    alert("CSV export endpoint can be wired here.");
  };

  return (
    <div>
      <h2 className="mb-2">Reports</h2>
      <div className="card">
        <div className="flex-between mb-2">
          <h3 className="text-lg">Team Attendance Summary</h3>
          <button className="btn" onClick={handleExport}>
            Export CSV
          </button>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : summary.length ? (
          <table className="table">
            <thead>
              <tr>
                <th>Employee</th>
                <th>Emp ID</th>
                <th>Dept</th>
                <th>Present</th>
                <th>Late</th>
                <th>Half-day</th>
                <th>Absent</th>
                <th>Total Hours</th>
              </tr>
            </thead>
            <tbody>
              {summary.map((s) => (
                <tr key={s.userId}>
                  <td>{s.name}</td>
                  <td>{s.employeeId}</td>
                  <td>{s.department}</td>
                  <td>{s.present}</td>
                  <td>{s.late}</td>
                  <td>{s.halfDay}</td>
                  <td>{s.absent}</td>
                  <td>{s.totalHours?.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-sm">No summary data.</p>
        )}
      </div>
    </div>
  );
};

export default ReportsPage;