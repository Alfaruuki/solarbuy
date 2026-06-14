"use client"

import React, { useState } from "react";
import Link from "next/link";
import CartButton from "./components/CartButton";
import CartDrawer from "./components/CartDrawer";
import LoginModal from "./components/LoginModal";
import RegisterModal from "./components/RegisterModal";
import ContactModal from "./components/ContactModal";
import { type CartEntry } from "./components/CartDrawer";
import { type Tag, TAGS } from "./components/FloatingTags";

const quantities = ["1", "2", "3"];

export default function HeroPage() {
  const [activeTag, setActiveTag] = useState<Tag | null>(null);
  const [index, setIndex] = useState(0);
  const [search, setSearch] = useState("");
  const [selectedQty, setSelectedQty] = useState("1");
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isRegisterOpen, setIsRegisterOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const filteredTags = TAGS.filter(tag =>
    search === "" ||
    tag.items.some(item =>
      item.name.toLowerCase().includes(search.toLowerCase())
    )
  );

  const isFirstCategory = activeTag ? TAGS[0].id === activeTag.id : false;
  const isLastCategory = activeTag ? TAGS[TAGS.length - 1].id === activeTag.id : false;

  const cartCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  const selectTag = (tag: Tag) => {
    setActiveTag(tag);
    setIndex(0);
  };

  const next = () => {
    if (!activeTag) return;
    if (index < activeTag.items.length - 1) {
      setIndex(i => i + 1);
      return;
    }
    const currentTagIndex = TAGS.findIndex(t => t.id === activeTag.id);
    if (currentTagIndex < TAGS.length - 1) {
      setActiveTag(TAGS[currentTagIndex + 1]);
      setIndex(0);
    }
  };

  const prev = () => {
    if (!activeTag) return;
    if (index > 0) {
      setIndex(i => i - 1);
      return;
    }
    const currentTagIndex = TAGS.findIndex(t => t.id === activeTag.id);
    if (currentTagIndex > 0) {
      const prevTag = TAGS[currentTagIndex - 1];
      setActiveTag(prevTag);
      setIndex(prevTag.items.length - 1);
    }
  };

  const addToCart = () => {
    if (!activeTag) return;
    const product = activeTag.items[index];
    const qty = parseInt(selectedQty, 10);
    setCart(prev => {
      const existing = prev.find(e => e.product.name === product.name);
      if (existing) {
        return prev.map(e =>
          e.product.name === product.name
            ? { ...e, quantity: e.quantity + qty }
            : e
        );
      }
      return [...prev, { product, quantity: qty, category: activeTag.label }];
    });
  };

  return (
    <main className="page-shell">
      <nav className="nav-top" aria-label="Primary">
        <Link className="logo" href="/" aria-label="SolarBuy home">
          <span className="logo-text">
            <span className="logo-solar">Solar</span>
            <span className="logo-buy">Buy</span>
          </span>
        </Link>

        <div className="nav-search">
          <svg className="nav-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            className="nav-search-input"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            aria-label="Search products"
          />
        </div>

        <div className="nav-right">
          {/* Desktop icons */}
          <div className="nav-right-desktop">
            <div style={{ position: "relative" }}>
              <button className="icon-link" onClick={() => setIsContactOpen(true)} aria-label="Contact">
                <svg className="nav-cart" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </button>
              <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
            </div>
            <div onClick={() => setIsCartOpen(true)} style={{ cursor: "pointer" }}>
              <CartButton count={cartCount} />
            </div>
            <button className="icon-link" onClick={() => setIsLoginOpen(true)} aria-label="Account">
              <svg className="nav-cart" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </button>
            <button className="pill-button" type="button" onClick={() => setIsCartOpen(true)}>
              Place order
              <span aria-hidden="true">›</span>
            </button>
          </div>

          {/* Hamburger (mobile) */}
          <button
            className={`hamburger-btn ${isMobileMenuOpen ? "hamburger--open" : ""}`}
            onClick={() => setIsMobileMenuOpen(o => !o)}
            aria-label="Menu"
          >
            <span className="hamburger-line" />
            <span className="hamburger-line" />
            <span className="hamburger-line" />
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      <div className={`mobile-menu ${isMobileMenuOpen ? "mobile-menu--open" : ""}`}>
        <button className="mobile-menu-item" onClick={() => { setIsContactOpen(true); setIsMobileMenuOpen(false); }}>
          <svg className="mobile-menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
            <polyline points="22,6 12,13 2,6" />
          </svg>
          <span>Message</span>
        </button>
        <button className="mobile-menu-item" onClick={() => { setIsCartOpen(true); setIsMobileMenuOpen(false); }}>
          <div style={{ position: "relative", display: "inline-flex" }}>
            <svg className="mobile-menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M3 6h2l1.6 9.6A2 2 0 007.6 18h8.8a2 2 0 001.98-1.6L21 8H6" />
              <circle cx="10" cy="20" r="1.5" />
              <circle cx="18" cy="20" r="1.5" />
            </svg>
            {cartCount > 0 && <span className="mobile-menu-badge">{cartCount}</span>}
          </div>
          <span>Cart</span>
        </button>
        <button className="mobile-menu-item" onClick={() => { setIsLoginOpen(true); setIsMobileMenuOpen(false); }}>
          <svg className="mobile-menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          <span>Account</span>
        </button>
        <button className="mobile-menu-item pill-button" type="button" onClick={() => { setIsCartOpen(true); setIsMobileMenuOpen(false); }}>
          Place order
          <span aria-hidden="true">›</span>
        </button>
      </div>

      <div className="nav-sub">
        <div className="nav-sub-inner">
          <div className="quick-tabs" aria-label="Product categories">
            {filteredTags.map(tag => (
              <button key={tag.id} className="tab" type="button" onClick={() => selectTag(tag)}>
                {tag.label}
              </button>
            ))}
          </div>
          <div className="nav-sub-links">
            <a className="tab" href="#Blog">Blog</a>
            <a className="tab" href="#About">About</a>
          </div>
        </div>
      </div>

      <section className="hero" id="products" aria-label="SolarBuy product showcase">
        {/* Left: description */}
        <div className="category-panel">
          {!activeTag && (
            <div className="category-panel-empty">
              <div className="hero-badge">Solar energy, built for ownership</div>
              <h1 className="category-heading">Buy solar like a premium product.</h1>
              <p className="category-subtitle">Discover panels, batteries, inverters, and complete kits with clear pricing, expert guidance, and flexible installment options.</p>
              <ul className="category-features hero-features">
                <li>Buy Solar Products</li>
                <li>Pay in Installments</li>
                <li>Nationwide Delivery</li>
              </ul>
              <div className="category-ctas">
                <a className="pill-button" href="#shop">Shop systems</a>
                <a className="tab" href="#learn">Talk to an advisor</a>
              </div>
            </div>
          )}
          {activeTag && (
            <div className="category-viewer">
              <header className="overlay-header">
                <strong>{activeTag.label}</strong>
                <button className="overlay-close" onClick={() => setActiveTag(null)} aria-label="Close viewer">Done</button>
              </header>
              <div className="overlay-body">
                <p className="overlay-product-name">{activeTag.items[index].name}</p>
                <p className="overlay-product-desc">{activeTag.items[index].description}</p>
                <ul className="overlay-product-specs">
                  {activeTag.items[index].specs.map((spec, i) => (
                    <li key={i}>{spec}</li>
                  ))}
                </ul>
              </div>
              <footer className="overlay-footer">
                <button onClick={prev} disabled={isFirstCategory && index === 0} className="overlay-nav">Prev</button>
                {isLastCategory && index >= activeTag.items.length - 1 ? (
                  <button onClick={() => setActiveTag(null)} className="overlay-nav primary">Close</button>
                ) : (
                  <button onClick={next} className="overlay-nav primary">Next</button>
                )}
              </footer>
            </div>
          )}
        </div>

        {/* Middle: product image */}
        <div className="stage">
          {activeTag ? (
            <img
              src={activeTag.items[index].image}
              alt={activeTag.items[index].name}
              className="stage-image"
            />
          ) : (
            <img src="/panel.png" alt="Solar panel product" className="stage-image" />
          )}
        </div>

        <aside className="size-panel" aria-labelledby="size-heading">
          {activeTag ? (
            <div className="price-block" aria-hidden="false">
              <div className="price-current">{activeTag.items[index].price}</div>
              <div className="overlay-product-installments" style={{ justifyContent: "flex-end" }}>
                <span className="installment-badge">{activeTag.items[index].installment6} × 6mo</span>
                <span className="installment-badge">{activeTag.items[index].installment12} × 12mo</span>
                <span className="installment-badge">{activeTag.items[index].installment24} × 24mo</span>
              </div>
            </div>
          ) : (
            <div className="savings-card">
              <div className="savings-header">
                <span className="savings-label">Estimated monthly savings</span>
                <svg className="savings-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M13 2L3 14h7l-1 8 10-12h-7l1-8z" fill="currentColor" />
                </svg>
              </div>
              <div className="savings-amount">₦350,000</div>
              <p className="savings-note">Based on a 7.2 kW system with battery-ready inverter and local utility offset.</p>
              <div className="savings-stats">
                {['7.2 kW', '25 yrs', '0 down'].map((item) => (
                  <div key={item} className="savings-stat">{item}</div>
                ))}
              </div>
            </div>
          )}

          {activeTag && (
            <>
              <h2 id="quantity-heading">Quantity</h2>
              <div className="size-options" role="radiogroup" aria-label="Choose your quantity">
                {quantities.map(q => (
                  <button
                    key={q}
                    className={selectedQty === q ? "size active" : "size"}
                    type="button"
                    role="radio"
                    aria-checked={selectedQty === q}
                    onClick={() => setSelectedQty(q)}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </>
          )}

          {activeTag && (
            <button className="pill-button add-to-cart-btn" type="button" onClick={addToCart}>
              Add to cart
              <svg className="add-to-cart-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M3 6h2l1.6 9.6A2 2 0 007.6 18h8.8a2 2 0 001.98-1.6L21 8H6" />
                <circle cx="10" cy="20" r="1.5" />
                <circle cx="18" cy="20" r="1.5" />
              </svg>
            </button>
          )}
        </aside>
      </section>

      <footer className="footer" id="contact">
        <div className="socials" aria-label="Social links">
          <a href="#" aria-label="Instagram">T</a>
          <a href="#" aria-label="Facebook">f</a>
          <a href="#" aria-label="Dribbble">◉</a>
          <a href="#" aria-label="Behance">Be</a>
        </div>

      </footer>

      <CartDrawer isOpen={isCartOpen} items={cart} onClose={() => setIsCartOpen(false)} onRemoveItem={(i) => setCart(prev => prev.filter((_, idx) => idx !== i))} />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} onSwitchToRegister={() => { setIsLoginOpen(false); setIsRegisterOpen(true); }} />
      <RegisterModal isOpen={isRegisterOpen} onClose={() => setIsRegisterOpen(false)} onSwitchToLogin={() => { setIsRegisterOpen(false); setIsLoginOpen(true); }} />
    </main>
  );
}