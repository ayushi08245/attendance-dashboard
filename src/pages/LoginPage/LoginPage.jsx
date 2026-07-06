import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ENDPOINTS } from "../../constants/api";
import "./LoginPage.css";

function LoginPage() {
  const [companyCode, setCompanyCode] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setError("");

    if (!companyCode.trim() || !phone.trim()) {
      setError("Please enter company code and phone number.");
      return;
    }
    if (!/^\d{10}$/.test(phone)) {
      setError("Enter a valid 10-digit phone number.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(ENDPOINTS.GENERATE_OTP, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ companyCode, mobile: phone }),
      });

      const data = await res.json();

      if (!res.ok || !data.isSuccess) {
        setError(data.message || "Failed to send OTP. Please try again.");
        return;
      }

      navigate("/verify-otp", { state: { companyCode, phone } });
    } catch {
      setError("Network error. Please check your connection.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSendOtp}>
        <h2>Sign In</h2>

        <label>Company Code</label>
        <input
          type="text"
          value={companyCode}
          onChange={(e) => setCompanyCode(e.target.value)}
          placeholder="Enter company code"
        />

        <label>Phone Number</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="Enter 10-digit phone number"
          maxLength={10}
        />

        {error && <p className="error-text">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send OTP"}
        </button>
      </form>
    </div>
  );
}

export default LoginPage;