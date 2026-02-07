import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { resetPassword, clearError } from "../store/slices/authSlice";
import "../css/auth/ResetPassword.css";
import "../css/auth/Input.css";

const ResetPasswordPage = () => {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const dispatch = useDispatch();
  const { loading, error } = useSelector((s) => s.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirm) return;
    dispatch(clearError());
    const result = await dispatch(resetPassword({ token, password }));
    if (resetPassword.fulfilled.match(result)) navigate("/", { replace: true });
  };

  return (
    <div className="homepage-root" style={{ alignItems: "center", justifyContent: "center" }}>
      <div className="reset-wrapper" style={{ maxWidth: 420 }}>
        <h2 className="reset-title">Set new password</h2>
        <p className="reset-subtitle">Enter your new password below.</p>
        <form className="reset-form" onSubmit={handleSubmit}>
          {error && <div className="reset-error">{error}</div>}
          <div className="input-wrapper">
            <label className="input-label">New password</label>
            <input
              type="password"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min 6 characters"
              minLength={6}
              required
            />
          </div>
          <div className="input-wrapper">
            <label className="input-label">Confirm password</label>
            <input
              type="password"
              className="input-field"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              placeholder="Repeat password"
              minLength={6}
              required
            />
          </div>
          {password && confirm && password !== confirm && (
            <div className="reset-error">Passwords do not match.</div>
          )}
          <button type="submit" className="reset-submit-btn" disabled={loading || password !== confirm}>
            <span>{loading ? "Saving…" : "Reset password"}</span>
          </button>
        </form>
        <button
          type="button"
          className="forgot-link"
          style={{ marginTop: 16 }}
          onClick={() => navigate("/")}
        >
          ← Back to home
        </button>
      </div>
    </div>
  );
};

export default ResetPasswordPage;
