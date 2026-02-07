import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { login, clearError } from "../../store/slices/authSlice";
import "../../css/auth/Login.css";
import "../../css/auth/Input.css";

const LoginForm = ({ onSuccess, onSwitchToSignup, onForgotPassword }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const { loading, error } = useSelector((s) => s.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(clearError());
    const result = await dispatch(login({ email, password }));
    if (login.fulfilled.match(result)) onSuccess?.();
  };

  return (
    <div className="login-wrapper">
      <h2 className="login-title">Login</h2>
      <p className="login-subtitle">Welcome back. Sign in to continue.</p>
      <form className="login-form" onSubmit={handleSubmit}>
        {error && <div className="login-error">{error}</div>}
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
        <div className="input-wrapper">
          <label className="input-label">Password</label>
          <div className="input-container">
            <input
              type="password"
              className="input-field"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </div>
        </div>
        <div className="forgot-wrapper">
          <button type="button" className="forgot-link" onClick={onForgotPassword}>
            Forgot password?
          </button>
        </div>
        <button type="submit" className="login-submit-btn" disabled={loading}>
          <span>{loading ? "Signing in…" : "Sign in"}</span>
        </button>
        {onSwitchToSignup && (
          <p className="login-subtitle" style={{ marginTop: 8, marginBottom: 0 }}>
            No account?{" "}
            <button type="button" className="forgot-link" onClick={onSwitchToSignup}>
              Sign up
            </button>
          </p>
        )}
      </form>
    </div>
  );
};

export default LoginForm;
