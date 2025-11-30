import React, { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import EmployeeDashboard from "./pages/EmployeeDashboard";
import MarkAttendance from "./pages/MarkAttendance";
import MyHistory from "./pages/MyHistory";
import Profile from "./pages/Profile";
import ManagerDashboard from "./pages/ManagerDashboard";
import AllAttendancePage from "./pages/AllAttendancePage";
import ReportsPage from "./pages/ReportsPage";
import NotFound from "./pages/NotFound";
import PrivateRoute from "./components/PrivateRoute";
import useAuthStore from "./store/authStore";

const App = () => {
  const { setUserFromToken } = useAuthStore();

  useEffect(() => {
    setUserFromToken();
  }, [setUserFromToken]);

  return (
    <div className="app-container">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="/login" element={<LoginPage />} />

          {/* Employee */}
          <Route
            path="/employee/dashboard"
            element={
              <PrivateRoute role="employee">
                <EmployeeDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/employee/mark"
            element={
              <PrivateRoute role="employee">
                <MarkAttendance />
              </PrivateRoute>
            }
          />
          <Route
            path="/employee/history"
            element={
              <PrivateRoute role="employee">
                <MyHistory />
              </PrivateRoute>
            }
          />
          <Route
            path="/employee/profile"
            element={
              <PrivateRoute role="employee">
                <Profile />
              </PrivateRoute>
            }
          />

          {/* Manager */}
          <Route
            path="/manager/dashboard"
            element={
              <PrivateRoute role="manager">
                <ManagerDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/manager/attendance"
            element={
              <PrivateRoute role="manager">
                <AllAttendancePage />
              </PrivateRoute>
            }
          />
          <Route
            path="/manager/reports"
            element={
              <PrivateRoute role="manager">
                <ReportsPage />
              </PrivateRoute>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;