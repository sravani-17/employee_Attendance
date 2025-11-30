import React from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore";

const Navbar = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <nav
      style={{
        background: "#111827",
        color: "#f9fafb",
        padding: "0.6rem 1rem"
      }}
    >
      <div className="flex-between" style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div>
          <Link
            to={user?.role === "manager" ? "/manager/dashboard" : "/employee/dashboard"}
            style={{ color: "#f9fafb", textDecoration: "none", fontWeight: 600 }}
          >
            Attendance System
          </Link>
        </div>
        <div className="flex">
          {user && (
            <>
              <span className="text-sm">
                {user.name} ({user.role})
              </span>
              {user.role === "employee" && (
                <>
                  <Link
                    to="/employee/history"
                    style={{ color: "#e5e7eb", fontSize: "0.9rem" }}
                  >
                    My History
                  </Link>
                  <Link
                    to="/employee/profile"
                    style={{ color: "#e5e7eb", fontSize: "0.9rem" }}
                  >
                    Profile
                  </Link>
                </>
              )}
              {user.role === "manager" && (
                <>
                  <Link
                    to="/manager/attendance"
                    style={{ color: "#e5e7eb", fontSize: "0.9rem" }}
                  >
                    Attendance
                  </Link>
                  <Link
                    to="/manager/reports"
                    style={{ color: "#e5e7eb", fontSize: "0.9rem" }}
                  >
                    Reports
                  </Link>
                </>
              )}
              <button className="btn secondary" onClick={handleLogout}>
                Logout
              </button>
            </>
          )}
          {!user && (
            <Link to="/login" style={{ color: "#e5e7eb", fontSize: "0.9rem" }}>
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;