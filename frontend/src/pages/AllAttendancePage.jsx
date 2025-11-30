import React, { useEffect, useState } from "react";
import api from "../api";

const AllAttendancePage = () => {
  const [records, setRecords] = useState([]);
  const [filters, setFilters] = useState({
    employeeId: "",
    date: "",
    status: ""
  });
  const [loading, setLoading] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const res = await api.get("/attendance/all", { params: filters });
      setRecords(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    setFilters((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  return (
    <div>
      <h2 className="mb-2">All Employees Attendance</h2>
      <div className="card">
        <div className="flex" style={{ flexWrap: "wrap" }}>
          <div>
            <label className="text-sm">Employee ID</label>
            <input
              className="input"
              name="employeeId"
              value={filters.employeeId}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="text-sm">Date</label>
            <input
              className="input"
              type="date"
              name="date"
              value={filters.date}
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="text-sm">Status</label>
            <select
              className="input"
              name="status"
              value={filters.status}
              onChange={handleChange}
            >
              <option value="">All</option>
              <option value="present">Present</option>
              <option value="late">Late</option>
              <option value="half-day">Half-day</option>
              <option value="absent">Absent</option>
            </select>
          </div>
          <div style={{ alignSelf: "flex-end" }}>
            <button className="btn" onClick={fetchData} disabled={loading}>
              Apply Filters
            </button>
          </div>
        </div>

        {loading ? (
          <p>Loading...</p>
        ) : records.length ? (
          <table className="table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Employee</th>
                <th>Emp ID</th>
                <th>Dept</th>
                <th>Status</th>
                <th>Total Hours</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
                <tr key={r._id}>
                  <td>{new Date(r.date).toLocaleDateString()}</td>
                  <td>{r.user?.name}</td>
                  <td>{r.user?.employeeId}</td>
                  <td>{r.user?.department}</td>
                  <td>
                    <span className={`badge ${r.status}`}>{r.status}</span>
                  </td>
                  <td>{r.totalHours?.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="text-sm mt-2">No records found.</p>
        )}
      </div>
    </div>
  );
};

export default AllAttendancePage;