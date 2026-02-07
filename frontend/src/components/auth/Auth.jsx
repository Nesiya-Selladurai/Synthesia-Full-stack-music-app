import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/slices/authSlice";
import AuthModals from "./AuthModals";
import "../../css/auth/Auth.css";

const Auth = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();

  const handleLogout = () => dispatch(logout());

  if (user) {
    return (
      <div className="auth-container">
        <button type="button" className="auth-btn logout" onClick={handleLogout}>
          Logout
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="auth-container">
        <button type="button" className="auth-btn signup" onClick={() => setModalOpen(true)}>
          Signup
        </button>
        <button type="button" className="auth-btn login" onClick={() => setModalOpen(true)}>
          Login
        </button>
      </div>
      <AuthModals open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
};

export default Auth;
