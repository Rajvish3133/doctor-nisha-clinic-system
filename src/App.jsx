import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useSelector } from "react-redux";

// Components
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/RoleRoute";
import Shell from "./components/Shell";

// Features Pages
import LoginPage from "./features/auth/LoginPage";
import AppointmentsPage from "./features/appointments/AppointmentsPage";
import PrescriptionsPage from "./features/prescriptions/PrescriptionsPage";
import PaymentsPage from "./features/payments/PaymentsPage";
import DoctorSlotsPage from "./features/doctor/DoctorSlotsPage";
import StaffCheckinPage from "./features/staff/StaffCheckinPage";
import ReportsPage from "./features/admin/ReportsPage";

const HomePage = () => {
  const user = useSelector((s) => s.auth.user);
  return (
    <Shell>
      <h1 className="text-2xl font-bold mb-2">Welcome to Dr. Nisha Clinic</h1>
      {user ? (
        <p className="text-gray-600">
          You are logged in as <b>{user.role}</b>.
        </p>
      ) : (
        <p className="text-gray-600">Please login to continue.</p>
      )}
    </Shell>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<LoginPage />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/appointments" element={<AppointmentsPage />} />
          <Route path="/prescriptions" element={<PrescriptionsPage />} />
          <Route path="/payments" element={<PaymentsPage />} />

          {/* Role Specific */}
          <Route element={<RoleRoute allow={["doctor"]} />}>
            <Route path="/doctor/slots" element={<DoctorSlotsPage />} />
          </Route>
          <Route element={<RoleRoute allow={["staff"]} />}>
            <Route path="/staff/checkin" element={<StaffCheckinPage />} />
          </Route>
          <Route element={<RoleRoute allow={["admin"]} />}>
            <Route path="/admin/reports" element={<ReportsPage />} />
          </Route>
        </Route>

        {/* Fallback */}
        <Route path="*" element={<LoginPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
