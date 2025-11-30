import React, { useEffect, useState } from "react";
import api from "../api";

const MyHistory = () => {
  const [records, setRecords] = useState([]);
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const params = {};
      if (month) params.month = month;
      if (year) params.year = year;

      const res = await api.get("/attendance/my-history", { params });
      setRecords(res.data);
      setLoading(false);
    } catch (err) {
      console.error(err);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  return (
    <div>
      <h2 className="mb-2">My Attendance History</h2>
      <div className="card">
        <div className="flex" style={{ flexWrap: "wrap" }}>
          <div>
            <label className="text-sm">Month (1-12)</label>
            <input
              className="input"
              value={month}
              onChange={(e) => setMonth(e.target.value)}
              placeholder="e.g. 1 for Jan"
            />
          </div>
          <div>
            <label className="text-sm">Year</label>
            <input
              className="input"
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder="e.g. 2025"
            />
          </div>
          <div style={{ alignSelf: "flex-end" }}>
            <button className="btn" onClick={fetchHistory} disabled={loading}>
              Filter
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
                <th>Status</th>
                <th>Total Hours</th>
              </tr>
            </thead>
            <tbody>
              {records.map((r) => (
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
          <p className="text-sm mt-2">No records found.</p>
        )}
      </div>
    </div>
  );
};

export default MyHistory;