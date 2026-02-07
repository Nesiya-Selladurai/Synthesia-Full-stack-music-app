import React, { useEffect } from "react";
import "../../css/common/Modal.css";

const Modal = ({ open, onClose, title, children }) => {
  useEffect(() => {
    const handleEscape = (e) => e.key === "Escape" && onClose?.();
    if (open) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ position: "relative" }}
      >
        {onClose && (
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        )}
        {title && <h2 className="modal-header">{title}</h2>}
        {children}
      </div>
    </div>
  );
};

export default Modal;
