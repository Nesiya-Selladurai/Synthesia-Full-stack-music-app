import React, { useState } from "react";
import Modal from "../common/Modal";
import LoginForm from "./LoginForm";
import SignupForm from "./SignupForm";
import ForgotPasswordForm from "./ForgotPasswordForm";

const AuthModals = ({ open, onClose }) => {
  const [mode, setMode] = useState("login"); // login | signup | forgot

  const handleSuccess = () => {
    onClose?.();
    setMode("login");
  };

  const content = () => {
    if (mode === "login") {
      return (
        <LoginForm
          onSuccess={handleSuccess}
          onSwitchToSignup={() => setMode("signup")}
          onForgotPassword={() => setMode("forgot")}
        />
      );
    }
    if (mode === "signup") {
      return (
        <SignupForm onSuccess={handleSuccess} onSwitchToLogin={() => setMode("login")} />
      );
    }
    if (mode === "forgot") {
      return <ForgotPasswordForm onBack={() => setMode("login")} onSuccess={() => {}} />;
    }
    return null;
  };

  return (
    <Modal open={open} onClose={onClose} title={null}>
      {content()}
    </Modal>
  );
};

export default AuthModals;
