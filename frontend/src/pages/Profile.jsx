import React from "react";
import useAuthStore from "../store/authStore";

const Profile = () => {
  const { user } = useAuthStore();

  if (!user) return null;

  return (
    <div>
      <h2 className="mb-2">My Profile</h2>
      <div className="card">
        <p className="mb-1">
          <strong>Name:</strong> {user.name}
        </p>
        <p className="mb-1">
          <strong>Email:</strong> {user.email}
        </p>
        <p className="mb-1">
          <strong>Employee ID:</strong> {user.employeeId}
        </p>
        <p className="mb-1">
          <strong>Department:</strong> {user.department}
        </p>
        <p className="mb-1">
          <strong>Role:</strong> {user.role}
        </p>
        <p className="text-sm mt-1">
          (Profile update feature can be added later.)
        </p>
      </div>
    </div>
  );
};

export default Profile;