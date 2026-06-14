"use client"

import React, { useState } from "react";
import Link from "next/link";
import CartButton from "../components/CartButton";
import { type Tag, TAGS } from "../components/FloatingTags";

const quantities = ["1", "2", "3"];

export default function HeroPage() {
  const [activeTag, setActiveTag] = useState<Tag | null>(null);
  const [index, setIndex] = useState(0);
  const [search, setSearch] = useState("");

  const filteredTags = TAGS.filter(tag =>
    search === "" ||
    tag.items.some(item =>
      item.name.toLowerCase().includes(search.toLowerCase())
    )
  );

  const isFirstCategory = activeTag ? TAGS[0].id === activeTag.id : false;
  const isLastCategory = activeTag ? TAGS[TAGS.length - 1].id === activeTag.id : false;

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
    // jump to next category
    const currentTagIndex = TAGS.findIndex(t => t.id === activeTag.id);
    if (currentTagIndex < TAGS.length - 1) {
      setActiveTag(TAGS[currentTagIndex + 1]);
      setIndex(0);
    }
    // if last category & last item: do nothing (show Close)
  };

  const prev = () => {
    if (!activeTag) return;
    if (index > 0) {
      setIndex(i => i - 1);
      return;
    }
    // jump to previous category's last item
    const currentTagIndex = TAGS.findIndex(t => t.id === activeTag.id);
    if (currentTagIndex > 0) {
      const prevTag = TAGS[currentTagIndex - 1];
      setActiveTag(prevTag);
      setIndex(prevTag.items.length - 1);
    }
    // if first category & first item: Prev stays disabled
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
          <a className="icon-link" href="#contact" aria-label="Contact">
            <svg className="nav-cart" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
              <polyline points="22,6 12,13 2,6" />
            </svg>
          </a>
          <CartButton initialCount={3} hideWhenZero={false} />
          <a className="icon-link" href="#Login" aria-label="Account">
            <svg className="nav-cart" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </a>
          <a className="pill-button" href="#order">
            Place order
            <span aria-hidden="true">›</span>
          </a>
        </div>
      </nav>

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
              <h1 className="category-heading">
                <span className="category-heading-icon" aria-hidden="true">⚡</span>
                Power Your Life With Solar
              </h1>
              <p className="category-subtitle">Premium solar products delivered nationwide</p>
              <ul className="category-features">
                <li>Buy Solar Products</li>
                <li>Pay in Installments</li>
                <li>Nationwide Delivery</li>
              </ul>
              <div className="category-ctas">
                <a className="pill-button" href="#shop">Shop Products</a>
                <a className="tab" href="#learn">Learn More</a>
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
            <div className="price-block" aria-hidden="false">
              <div className="price-current">₦149,000</div>
              <div className="price-original">₦199,000</div>
            </div>
          )}

          <h2 id="quantity-heading">Quantity</h2>
          <div className="size-options" role="list" aria-label="Choose your quantity">
            {quantities.map((q, idx) => (
              <button className={idx === 0 ? "size active" : "size"} key={q} type="button">
                {q}
              </button>
            ))}
          </div>
        </aside>
      </section>

      <footer className="footer" id="contact">
        <div className="socials" aria-label="Social links">
          <a href="#" aria-label="Instagram">T</a>
          <a href="#" aria-label="Facebook">f</a>
          <a href="#" aria-label="Dribbble">◉</a>
          <a href="#" aria-label="Behance">Be</a>
        </div>

        <div className="choose-size">
          <span />
          <strong>Choose your size</strong>
          <span />
        </div>

      </footer>
    </main>
  );
}