"use client"

import React, { useState } from "react";
import Link from "next/link";
import CartButton from "./components/CartButton";
import CartDrawer from "./components/CartDrawer";
import LoginModal from "./components/LoginModal";
import RegisterModal from "./components/RegisterModal";
import ContactModal from "./components/ContactModal";
import PolicyModal from "./components/PolicyModal";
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
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false);
  const [isCookiesOpen, setIsCookiesOpen] = useState(false);
  const [isDataDeletionOpen, setIsDataDeletionOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [showSpecs, setShowSpecs] = useState(false);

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
    setShowSpecs(false);
    setIsMobileMenuOpen(false);
  };

  const next = () => {
    if (!activeTag) return;
    setShowSpecs(false);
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
    setShowSpecs(false);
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

  const toggleSection = (section: string) => {
    setOpenSection(prev => prev === section ? null : section);
  };

  // Resource categories for the Resources accordion
  const resourceLinks = [
    { label: "Solar Guides", icon: "📘" },
    { label: "Blog", icon: "📝" },
    { label: "FAQs", icon: "❓" },
  ];

  // Company links
  const companyLinks = [
    { label: "About Us", icon: "🏢" },
    { label: "Reviews", icon: "⭐" },
    { label: "Contact", icon: "📞" },
  ];

  return (
    <main className="page-shell">
      <header className="page-header">
      <nav className="nav-top" aria-label="Primary">
        {/* Hamburger (always first on mobile via CSS order) */}
        <button
          className={`hamburger-btn ${isMobileMenuOpen ? "hamburger--open" : ""}`}
          onClick={() => setIsMobileMenuOpen(o => !o)}
          aria-label="Menu"
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>

        <Link className="logo" href="/" aria-label="SolarBuy home" onClick={() => { setActiveTag(null); setSearch(""); setShowSpecs(false); }}>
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
            <button className="icon-link" onClick={() => setIsContactOpen(true)} aria-label="Contact">
              <svg className="nav-cart" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </button>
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

          {/* Mobile icons */}
          <div className="nav-mobile-icons">
            <button className="icon-link" onClick={() => setIsMobileSearchOpen(o => !o)} aria-label="Toggle search">
              <svg className="nav-cart" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
            <div onClick={() => setIsCartOpen(true)} style={{ cursor: "pointer" }}>
              <CartButton count={cartCount} />
            </div>
            <button className="icon-link" onClick={() => setIsLoginOpen(true)} aria-label="Account">
              <svg className="nav-cart" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile search bar (hidden until search icon is tapped) */}
      <div className={`mobile-search-bar ${isMobileSearchOpen ? "mobile-search-bar--open" : ""}`}>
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
            autoFocus
          />
        </div>
      </div>

      {/* Mobile menu drawer - full screen overlay */}
      {isMobileMenuOpen && (
        <div className="mobile-drawer-overlay" onClick={() => setIsMobileMenuOpen(false)} />
      )}
      <div className={`mobile-drawer ${isMobileMenuOpen ? "mobile-drawer--open" : ""}`}>
        {/* Drawer header */}
        <div className="mobile-drawer-header">
          <div className="mobile-drawer-header-left">
            <button className="mobile-drawer-close" onClick={() => setIsMobileMenuOpen(false)} aria-label="Close menu">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <span className="mobile-drawer-logo">SolarBuy</span>
          </div>
          <div className="mobile-drawer-search">
            <svg className="mobile-drawer-search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              aria-label="Search products"
              className="mobile-drawer-search-input"
            />
          </div>
        </div>

        {/* Drawer body */}
        <div className="mobile-drawer-body">
          {/* Shop Systems Accordion */}
          <div className="mob-accordion">
            <button className="mob-accordion-trigger" onClick={() => toggleSection("shop")}>
              <span className="mob-accordion-icon">📦</span>
              <span>Shop Systems</span>
              <span className={`mob-accordion-arrow ${openSection === "shop" ? "rotated" : ""}`}>▶</span>
            </button>
            <div className={`mob-accordion-content ${openSection === "shop" ? "open" : ""}`}>
              {TAGS.map(tag => (
                <button
                  key={tag.id}
                  className="mob-accordion-item"
                  onClick={() => selectTag(tag)}
                >
                  <span className="mob-accordion-item-icon">{tag.icon}</span>
                  <span>{tag.label}</span>
                  <span className="mob-accordion-item-arrow">›</span>
                </button>
              ))}
            </div>
          </div>

          {/* Resources Accordion */}
          <div className="mob-accordion">
            <button className="mob-accordion-trigger" onClick={() => toggleSection("resources")}>
              <span className="mob-accordion-icon">📚</span>
              <span>Resources</span>
              <span className={`mob-accordion-arrow ${openSection === "resources" ? "rotated" : ""}`}>▶</span>
            </button>
            <div className={`mob-accordion-content ${openSection === "resources" ? "open" : ""}`}>
              {resourceLinks.map(item => (
                <a key={item.label} className="mob-accordion-item" href={`#${item.label.toLowerCase().replace(/\s+/g, "-")}`}>
                  <span className="mob-accordion-item-icon">{item.icon}</span>
                  <span>{item.label}</span>
                  <span className="mob-accordion-item-arrow">›</span>
                </a>
              ))}
            </div>
          </div>

          {/* Company Accordion */}
          <div className="mob-accordion">
            <button className="mob-accordion-trigger" onClick={() => toggleSection("company")}>
              <span className="mob-accordion-icon">🏢</span>
              <span>Company</span>
              <span className={`mob-accordion-arrow ${openSection === "company" ? "rotated" : ""}`}>▶</span>
            </button>
            <div className={`mob-accordion-content ${openSection === "company" ? "open" : ""}`}>
              {companyLinks.map(item => (
                <a key={item.label} className="mob-accordion-item" href={`#${item.label.toLowerCase().replace(/\s+/g, "-")}`}>
                  <span className="mob-accordion-item-icon">{item.icon}</span>
                  <span>{item.label}</span>
                  <span className="mob-accordion-item-arrow">›</span>
                </a>
              ))}
            </div>
          </div>

          {/* Divider */}
          <div className="mob-drawer-divider" />

          {/* Direct action links */}
          <div className="mob-drawer-actions">
            <button className="mob-action-btn" onClick={() => { setIsMobileMenuOpen(false); }}>
              <span className="mob-action-icon">🔥</span>
              <span>Pay in Installments</span>
            </button>
            <button className="mob-action-btn" onClick={() => { setIsContactOpen(true); setIsMobileMenuOpen(false); }}>
              <span className="mob-action-icon">📞</span>
              <span>Talk to an Advisor</span>
              <span className="mob-action-call">Call</span>
            </button>
            <button className="mob-action-btn" onClick={() => { setIsMobileMenuOpen(false); }}>
              <span className="mob-action-icon">📍</span>
              <span>Find Installer Near Me</span>
            </button>
          </div>

        </div>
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
      </header>

      <section className="hero" id="products" aria-label="SolarBuy product showcase">
        {/* Left: description (empty state or product viewer) */}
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
                <button className="pill-button" type="button" onClick={() => selectTag(TAGS[0])}>Shop systems</button>
                <button className="tab" type="button" onClick={() => setIsContactOpen(true)}>Talk to an advisor</button>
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
                <p className="overlay-product-desc">
                  {activeTag.items[index].description}
                  <span className="mob-read-more" onClick={() => setShowSpecs(true)}> ... read more</span>
                </p>
                <ul className={`overlay-product-specs ${showSpecs ? "" : "mob-specs-hidden"}`}>
                  {activeTag.items[index].specs.map((spec, i) => (
                    <li key={i}>{spec}</li>
                  ))}
                </ul>
              </div>
              <footer className="overlay-footer overlay-footer-desktop">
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

        {/* Middle: product image with carousel arrows */}
        <div className="stage">
          {activeTag && (
            <>
              <img
                src={activeTag.items[index].image}
                alt={activeTag.items[index].name}
                className="stage-image"
              />
              <button className="mob-carousel-arrow mob-carousel-left" onClick={prev} disabled={isFirstCategory && index === 0} aria-label="Previous">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <polyline points="15,18 9,12 15,6" />
                </svg>
              </button>
              {isLastCategory && index >= activeTag.items.length - 1 ? (
                <button className="mob-carousel-arrow mob-carousel-right" onClick={() => setActiveTag(null)} aria-label="Close">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <line x1="18" y1="6" x2="6" y2="18" />
                    <line x1="6" y1="6" x2="18" y2="18" />
                  </svg>
                </button>
              ) : (
                <button className="mob-carousel-arrow mob-carousel-right" onClick={next} disabled={false} aria-label="Next">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="9,18 15,12 9,6" />
                  </svg>
                </button>
              )}
            </>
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
          ) : null}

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
          <a href="#" aria-label="Instagram">
            <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
          </a>
          <a href="#" aria-label="Facebook">
            <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" aria-hidden="true">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </a>
          <a href="#" aria-label="Twitter">
            <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
          <a href="#" aria-label="TikTok">
            <svg viewBox="0 0 24 24" fill="currentColor" width="22" height="22" aria-hidden="true">
              <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
            </svg>
          </a>
        </div>
        <div />
        <div className="footer-links">
          <button className="footer-link" onClick={() => setIsPrivacyOpen(true)}>Privacy</button>
          <button className="footer-link" onClick={() => setIsCookiesOpen(true)}>Cookies</button>
          <button className="footer-link" onClick={() => setIsDataDeletionOpen(true)}>Data Deletion</button>
        </div>
      </footer>

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <PolicyModal isOpen={isPrivacyOpen} onClose={() => setIsPrivacyOpen(false)} type="privacy" />
      <PolicyModal isOpen={isCookiesOpen} onClose={() => setIsCookiesOpen(false)} type="cookies" />
      <PolicyModal isOpen={isDataDeletionOpen} onClose={() => setIsDataDeletionOpen(false)} type="data-deletion" />
      <CartDrawer isOpen={isCartOpen} items={cart} onClose={() => setIsCartOpen(false)} onRemoveItem={(i) => setCart(prev => prev.filter((_, idx) => idx !== i))} />
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} onSwitchToRegister={() => { setIsLoginOpen(false); setIsRegisterOpen(true); }} />
      <RegisterModal isOpen={isRegisterOpen} onClose={() => setIsRegisterOpen(false)} onSwitchToLogin={() => { setIsRegisterOpen(false); setIsLoginOpen(true); }} />
    </main>
  );
}