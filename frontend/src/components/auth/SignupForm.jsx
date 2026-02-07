import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { signup, clearError } from "../../store/slices/authSlice";
import "../../css/auth/Signup.css";
import "../../css/auth/Input.css";

const SignupForm = ({ onSuccess, onSwitchToLogin }) => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const dispatch = useDispatch();
  const { loading, error } = useSelector((s) => s.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    dispatch(clearError());
    const result = await dispatch(signup({ name, email, password }));
    if (signup.fulfilled.match(result)) onSuccess?.();
  };

  return (
    <div className="signup-wrapper">
      <h2 className="signup-title">Sign up</h2>
      <p className="signup-subtitle">Create an account to save favourites and more.</p>
      <form className="signup-form" onSubmit={handleSubmit}>
        {error && <div className="signup-error">{error}</div>}
        <div className="input-wrapper">
          <label className="input-label">Name</label>
          <div className="input-container">
            <input
              type="text"
              className="input-field"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              required
            />
          </div>
        </div>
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
              placeholder="Min 6 characters"
              minLength={6}
              required
            />
          </div>
        </div>
        <div className="signup-actions">
          <button type="submit" className="signup-btn-submit" disabled={loading}>
            <span>{loading ? "Creating…" : "Create account"}</span>
          </button>
        </div>
        {onSwitchToLogin && (
          <p className="login-subtitle" style={{ marginTop: 8, marginBottom: 0 }}>
            Already have an account?{" "}
            <button type="button" className="forgot-link" onClick={onSwitchToLogin}>
              Log in
            </button>
          </p>
        )}
      </form>
    </div>
  );
};

export default SignupForm;
