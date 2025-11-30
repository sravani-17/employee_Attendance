import React, { useEffect, useState } from "react";
import api from "../api";

const MarkAttendance = () => {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [todayInfo, setTodayInfo] = useState(null);

  const fetchToday = async () => {
    try {
      const res = await api.get("/attendance/today");
      setTodayInfo(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchToday();
  }, []);

  const handleCheckIn = async () => {
    try {
      setLoading(true);
      const res = await api.post("/attendance/checkin");
      setStatus(res.data.message);
      await fetchToday();
    } catch (err) {
      setStatus(err.response?.data?.message || "Check-in failed");
    } finally {
      setLoading(false);
    }
  };

  const handleCheckOut = async () => {
    try {
      setLoading(true);
      const res = await api.post("/attendance/checkout");
      setStatus(res.data.message);
      await fetchToday();
    } catch (err) {
      setStatus(err.response?.data?.message || "Check-out failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h2 className="mb-2">Mark Attendance</h2>
      <div className="card">
        <p className="mb-1">
          Today's Status:{" "}
          <span className={`badge ${todayInfo?.status || ""}`}>
            {todayInfo?.status || "not-checked-in"}
          </span>
        </p>
        <p className="text-sm mb-2">
          Checked In: {todayInfo?.checkedIn ? "Yes" : "No"} | Checked Out:{" "}
          {todayInfo?.checkedOut ? "Yes" : "No"}
        </p>

        <div className="flex">
          <button
            className="btn"
            onClick={handleCheckIn}
            disabled={loading || todayInfo?.checkedIn}
          >
            Check In
          </button>
          <button
            className="btn secondary"
            onClick={handleCheckOut}
            disabled={loading || !todayInfo?.checkedIn || todayInfo?.checkedOut}
          >
            Check Out
          </button>
        </div>

        {status && <p className="mt-2 text-sm">{status}</p>}
      </div>
    </div>
  );
};

export default MarkAttendance;