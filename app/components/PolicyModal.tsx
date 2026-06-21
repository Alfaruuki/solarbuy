"use client"

import React from "react";

type Props = {
  isOpen: boolean;
  onClose: () => void;
  type: string;
};

const content: Record<string, { title: string; subtitle: string; body: React.ReactNode }> = {
  privacy: {
    title: "Privacy Policy",
    subtitle: "How we collect, use, and protect your data",
    body: (
      <>
        <p><strong>Information We Collect</strong></p>
        <p>We collect information you provide directly, such as your name, email address, phone number, and shipping details when you place an order or contact us. We also automatically collect certain technical data including IP address, browser type, and device information to improve our services.</p>

        <p><strong>How We Use Your Information</strong></p>
        <p>Your data is used to process orders, provide customer support, send important updates about your purchases, and improve our product offerings. We may also send promotional materials if you have opted in to receive them.</p>

        <p><strong>Data Sharing</strong></p>
        <p>We do not sell your personal information. We may share data with trusted third-party service providers (payment processors, delivery partners) strictly for order fulfillment and service improvement.</p>

        <p><strong>Your Rights</strong></p>
        <p>You have the right to access, correct, or delete your personal data at any time. Contact us at support@solarbuy.com to exercise these rights.</p>
      </>
    ),
  },
  cookies: {
    title: "Cookie Policy",
    subtitle: "How we use cookies and similar technologies",
    body: (
      <>
        <p><strong>What Are Cookies</strong></p>
        <p>Cookies are small text files stored on your device when you visit our website. They help us remember your preferences, understand how you use our site, and improve your browsing experience.</p>

        <p><strong>Types of Cookies We Use</strong></p>
        <p><strong>Essential:</strong> Required for the website to function properly, including shopping cart and account features.</p>
        <p><strong>Analytics:</strong> Help us understand which pages are most popular and how users navigate our site.</p>
        <p><strong>Functional:</strong> Remember your preferences and settings for a personalized experience.</p>

        <p><strong>Managing Cookies</strong></p>
        <p>You can control cookies through your browser settings. Disabling certain cookies may affect website functionality. Most browsers allow you to block or delete cookies from their privacy settings.</p>
      </>
    ),
  },
  "data-deletion": {
    title: "Data Deletion Request",
    subtitle: "Request removal of your personal information",
    body: (
      <>
        <p><strong>Your Right to Deletion</strong></p>
        <p>Under applicable privacy laws, you have the right to request the deletion of your personal data that we have collected and stored. We will process your request within 30 days.</p>

        <p><strong>What We Delete</strong></p>
        <p>Upon verification, we will delete your account information, order history, saved preferences, and any personal data associated with your email address. Some data may be retained for legal or regulatory compliance purposes.</p>

        <p><strong>How to Request</strong></p>
        <p>Send an email to <strong>support@solarbuy.com</strong> with the subject line "Data Deletion Request" from the email address associated with your account. Include your full name and any order numbers if applicable.</p>

        <p><strong>Verification</strong></p>
        <p>We may need to verify your identity before processing the deletion request to protect your account from unauthorized access.</p>
      </>
    ),
  },
};

export default function PolicyModal({ isOpen, onClose, type }: Props) {
  if (!isOpen) return null;

  const { title, subtitle, body } = content[type];

  return (
    <>
      <div className="modal-overlay" onClick={onClose} />
      <div className="modal-center" role="dialog" aria-label={title}>
        <div className="modal-policy-panel">
          <button className="modal-close-top" onClick={onClose} aria-label={`Close ${title}`}>✕</button>

          <h2 className="modal-title">{title}</h2>
          <p className="modal-subtitle">{subtitle}</p>

          <div className="policy-modal-body">
            {body}
          </div>
        </div>
      </div>

      <style>{`
        .modal-policy-panel {
          position: relative;
          width: 100%;
          max-width: 560px;
          max-height: 80vh;
          background: #1a1a2e;
          border-radius: 16px;
          padding: 40px 32px 28px;
          box-shadow: 0 24px 80px rgba(0, 0, 0, 0.5);
          display: flex;
          flex-direction: column;
          align-items: center;
          overflow: hidden;
        }
        .policy-modal-body {
          width: 100%;
          overflow-y: auto;
          padding: 8px 4px 4px 0;
          color: rgba(255, 255, 255, 0.88);
          font-size: 14px;
          line-height: 1.7;
          display: flex;
          flex-direction: column;
          gap: 10px;
          scrollbar-width: thin;
          scrollbar-color: rgba(255,255,255,0.15) transparent;
        }
        .policy-modal-body::-webkit-scrollbar {
          width: 4px;
        }
        .policy-modal-body::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.15);
          border-radius: 4px;
        }
        .policy-modal-body p {
          margin: 0;
        }
        .policy-modal-body p strong {
          color: var(--white);
          display: block;
          margin-bottom: 2px;
        }
      `}</style>
    </>
  );
}