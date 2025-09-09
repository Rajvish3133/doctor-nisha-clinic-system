import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/auth/authSlice";

const Shell = ({ children }) => {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="bg-white border-b">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          <Link to="/" className="font-bold text-lg">
            Dr. Nisha Clinic
          </Link>
          <nav className="flex gap-4">
            <Link to="/appointments">Appointments</Link>
            <Link to="/prescriptions">Prescriptions</Link>
            <Link to="/payments">Payments</Link>
            {user?.role === "admin" && <Link to="/admin/reports">Reports</Link>}
            {user ? (
              <button
                className="border px-3 py-1 rounded-lg"
                onClick={() => {
                  dispatch(logout());
                  navigate("/login");
                }}
              >
                Logout ({user.role})
              </button>
            ) : (
              <Link to="/login">Login</Link>
            )}
          </nav>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-6">{children}</main>
      <footer className="text-center text-gray-500 border-t py-4 text-sm">
        © {new Date().getFullYear()} Dr. Nisha Clinic
      </footer>
    </div>
  );
};

export default Shell;
