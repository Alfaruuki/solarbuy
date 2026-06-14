"use client"

import React from "react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  onSwitchToRegister: () => void;
};

export default function LoginModal({ isOpen, onClose, onSwitchToRegister }: Props) {
  if (!isOpen) return null;

  return (
    <>
      <div className="modal-overlay" onClick={onClose} />
      <div className="modal-center" role="dialog" aria-label="Login">
        <div className="modal-panel">
          <button className="modal-close-top" onClick={onClose} aria-label="Close login">✕</button>

          <h2 className="modal-title">Welcome back</h2>
          <p className="modal-subtitle">Sign in to your SolarBuy account</p>

          <form className="modal-form" onSubmit={e => e.preventDefault()}>
            <label className="modal-label">
              Email
              <input type="email" className="modal-input" placeholder="you@example.com" required />
            </label>
            <label className="modal-label">
              Password
              <input type="password" className="modal-input" placeholder="••••••••" required />
            </label>

            <button className="pill-button modal-submit" type="submit">
              Sign in
            </button>

            <p className="modal-footer-text">
              Don't have an account?{" "}
              <a href="#" className="modal-link" onClick={(e) => { e.preventDefault(); onSwitchToRegister(); }}>
                Register
              </a>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}