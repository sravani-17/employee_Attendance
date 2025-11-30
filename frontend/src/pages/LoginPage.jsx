import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuthStore from "../store/authStore";

const LoginPage = () => {
  const { login, register, loading, error } = useAuthStore();
  const [isRegister, setIsRegister] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    employeeId: "",
    role: "employee",
    department: "IT"
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    let ok = false;

    if (isRegister) {
      ok = await register(form);
    } else {
      ok = await login(form.email, form.password);
    }

    if (ok) {
      if (form.role === "manager") {
        navigate("/manager/dashboard");
      } else {
        navigate("/employee/dashboard");
      }
    }
  };

  return (
    <div className="card" style={{ maxWidth: "420px", margin: "2rem auto" }}>
      <h2 className="mb-2">{isRegister ? "Register" : "Login"}</h2>
      {error && <div className="mb-2" style={{ color: "red" }}>{error}</div>}
      <form onSubmit={handleSubmit}>
        {isRegister && (
          <>
            <label className="text-sm">Name</label>
            <input
              className="input"
              name="name"
              value={form.name}
              onChange={handleChange}
              required={isRegister}
            />

            <label className="text-sm">Employee ID</label>
            <input
              className="input"
              name="employeeId"
              value={form.employeeId}
              onChange={handleChange}
              required={isRegister}
            />

            <label className="text-sm">Department</label>
            <input
              className="input"
              name="department"
              value={form.department}
              onChange={handleChange}
            />

            <label className="text-sm">Role</label>
            <select
              className="input"
              name="role"
              value={form.role}
              onChange={handleChange}
            >
              <option value="employee">Employee</option>
              <option value="manager">Manager</option>
            </select>
          </>
        )}

        <label className="text-sm">Email</label>
        <input
          className="input"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label className="text-sm">Password</label>
        <input
          className="input"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button className="btn" type="submit" disabled={loading}>
          {loading ? "Please wait..." : isRegister ? "Register" : "Login"}
        </button>
      </form>

      <div className="mt-2 text-sm">
        {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
        <button
          type="button"
          className="btn secondary"
          onClick={() => setIsRegister((v) => !v)}
        >
          {isRegister ? "Go to Login" : "Go to Register"}
        </button>
      </div>
    </div>
  );
};

export default LoginPage;