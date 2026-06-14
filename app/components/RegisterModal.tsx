"use client"

import React from "react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToLogin: () => void;
};

export default function RegisterModal({ isOpen, onClose, onSwitchToLogin }: Props) {
  if (!isOpen) return null;

  return (
    <>
      <div className="modal-overlay" onClick={onClose} />
      <div className="modal-center" role="dialog" aria-label="Register">
        <div className="modal-panel">
          <button className="modal-close-top" onClick={onClose} aria-label="Close register">✕</button>

          <h2 className="modal-title">Create account</h2>
          <p className="modal-subtitle">Join SolarBuy and start shopping</p>

          <form className="modal-form" onSubmit={e => e.preventDefault()}>
            <label className="modal-label">
              Email
              <input type="email" className="modal-input" placeholder="you@example.com" required />
            </label>
            <label className="modal-label">
              Password
              <input type="password" className="modal-input" placeholder="••••••••" required />
            </label>
            <label className="modal-label">
              Confirm password
              <input type="password" className="modal-input" placeholder="••••••••" required />
            </label>

            <button className="pill-button modal-submit" type="submit">
              Register
            </button>

            <p className="modal-footer-text">
              Already have an account?{" "}
              <a href="#" className="modal-link" onClick={(e) => { e.preventDefault(); onSwitchToLogin(); }}>
                Sign in
              </a>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}