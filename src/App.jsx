import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage/LoginPage";
import OtpPage from "./pages/VerificationPage/OtpPage";
import AttendancePage from "./pages/Attendance/AttendancePage";
import Layout from "./components/Layout/Layout";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/verify-otp" element={<OtpPage />} />

      <Route element={<Layout />}>
        <Route path="/attendance" element={<AttendancePage />} />
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;