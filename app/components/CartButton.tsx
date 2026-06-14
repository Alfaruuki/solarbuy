"use client"

import React, { useState } from "react";

type Props = {
  initialCount?: number;
  hideWhenZero?: boolean;
};

export default function CartButton({ initialCount = 0, hideWhenZero = true }: Props) {
  const [count] = useState<number>(initialCount);

  const handleClick = () => {
    // basic navigation fallback for this prototype
    if (typeof window !== "undefined") window.location.href = "#shop";
  };

  return (
    <button type="button" className="icon-link" aria-label="Open cart" onClick={handleClick}>
      <svg className="nav-cart" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 6h2l1.6 9.6A2 2 0 007.6 18h8.8a2 2 0 001.98-1.6L21 8H6" />
        <circle cx="10" cy="20" r="1.5" />
        <circle cx="18" cy="20" r="1.5" />
      </svg>
      {!(hideWhenZero && count === 0) && (
        <span className="cart-badge" aria-hidden={count === 0}>{count}</span>
      )}
    </button>
  );
}
