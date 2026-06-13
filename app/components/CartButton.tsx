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
      <img src="/icons/cart.svg" alt="Shop" className="nav-cart" />
      {!(hideWhenZero && count === 0) && (
        <span className="cart-badge" aria-hidden={count === 0}>{count}</span>
      )}
    </button>
  );
}
