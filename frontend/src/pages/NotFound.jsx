import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="card text-center">
      <h2 className="mb-2">404 - Page Not Found</h2>
      <Link to="/login" className="btn">
        Go to Login
      </Link>
    </div>
  );
};

export default NotFound;