"use client"

import React from "react";
import { type ProductItem } from "./FloatingTags";

export type CartEntry = {
  product: ProductItem;
  quantity: number;
  category: string;
};

type Props = {
  isOpen: boolean;
  items: CartEntry[];
  onClose: () => void;
  onRemoveItem: (index: number) => void;
};

function parsePrice(p: string): number {
  return parseInt(p.replace(/[₦,]/g, ""), 10);
}

function formatPrice(n: number): string {
  return "₦" + n.toLocaleString("en-US");
}

export default function CartDrawer({ isOpen, items, onClose, onRemoveItem }: Props) {
  const total = items.reduce((sum, entry) => sum + parsePrice(entry.product.price) * entry.quantity, 0);

  return (
    <>
      {/* Overlay */}
      {isOpen && <div className="drawer-overlay" onClick={onClose} />}

      {/* Drawer panel */}
      <aside className={`cart-drawer ${isOpen ? "cart-drawer--open" : ""}`} aria-label="Shopping cart">
        <div className="drawer-header">
          <h2 className="drawer-title">Your Cart</h2>
          <button className="drawer-close" onClick={onClose} aria-label="Close cart">✕</button>
        </div>

        {items.length === 0 ? (
          <div className="drawer-empty">
            <p>Your cart is empty</p>
            <p className="drawer-empty-hint">Browse products and add items to get started.</p>
          </div>
        ) : (
          <ul className="drawer-items">
            {items.map((entry, i) => (
              <li key={i} className="drawer-item">
                <button
                  className="drawer-item-remove"
                  onClick={() => onRemoveItem(i)}
                  aria-label={`Remove ${entry.product.name} from cart`}
                >
                  ✕
                </button>
                <img
                  src={entry.product.image}
                  alt={entry.product.name}
                  className="drawer-item-img"
                />
                <div className="drawer-item-info">
                  <span className="drawer-item-cat">{entry.category}</span>
                  <strong className="drawer-item-name">{entry.product.name}</strong>
                  <span className="drawer-item-qty">Qty: {entry.quantity}</span>
                </div>
                <span className="drawer-item-price">
                  {formatPrice(parsePrice(entry.product.price) * entry.quantity)}
                </span>
              </li>
            ))}
          </ul>
        )}

        <div className="drawer-footer">
          <div className="drawer-total">
            <span>Total</span>
            <strong>{formatPrice(total)}</strong>
          </div>
          <button className="pill-button drawer-checkout" type="button" disabled={items.length === 0}>
            Checkout
          </button>
        </div>
      </aside>
    </>
  );
}