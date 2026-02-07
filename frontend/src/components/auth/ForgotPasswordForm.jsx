import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { forgotPassword, clearError } from "../../store/slices/authSlice";
import "../../css/auth/Login.css";
import "../../css/auth/Input.css";
import "../../css/auth/ResetPassword.css";

const ForgotPasswordForm = ({ onBack, onSuccess }) => {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const dispatch = useDispatch();
  const { loading, error } = useSelector((s) => s.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(clearError());
    const result = await dispatch(forgotPassword(email));
    if (forgotPassword.fulfilled.match(result)) {
      setSent(true);
      onSuccess?.();
    }
  };

  return (
    <div className="reset-wrapper forgot-wrapper">
      <h2 className="reset-title">Forgot password</h2>
      <p className="reset-subtitle">Enter your email and we’ll send a reset link.</p>
      <form className="reset-form" onSubmit={handleSubmit}>
        {error && <div className="reset-error">{error}</div>}
        {sent && (
          <div className="reset-success">
            If an account exists for that email, we’ve sent a reset link. Check your inbox (and
            spam). In development, the reset token may be in the API response.
          </div>
        )}
        {!sent && (
          <>
            <div className="input-wrapper">
              <label className="input-label">Email</label>
              <div className="input-container">
                <input
                  type="email"
                  className="input-field"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                />
              </div>
            </div>
            <div className="signup-actions">
              <button type="submit" className="reset-submit-btn" disabled={loading}>
                <span>{loading ? "Sending…" : "Send reset link"}</span>
              </button>
            </div>
          </>
        )}
        {onBack && (
          <button type="button" className="forgot-link" onClick={onBack}>
            ← Back to login
          </button>
        )}
      </form>
    </div>
  );
};

export default ForgotPasswordForm;
