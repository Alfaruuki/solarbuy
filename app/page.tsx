const quantities = ["1", "2", "3"];

import Link from "next/link";
import CartButton from "./components/CartButton";
import FloatingTags from "./components/FloatingTags";

export default function Home() {
  return (
    <main className="page-shell">
      <nav className="nav" aria-label="Primary">
        <Link className="logo" href="/hero" aria-label="SolarBuy home">
          <span className="logo-text">
            <span className="logo-solar">Solar</span>
            <span className="logo-buy">Buy</span>
          </span>
        </Link>

        <div className="quick-tabs" aria-label="Featured sections">
          <a className="tab active" href="#products">Products</a>
          <a className="tab" href="#About">About</a>
          <a className="tab" href="#contact">Contact</a>
        </div>

        <div className="nav-links">
          {/* client cart button with dynamic badge */}
          <CartButton initialCount={3} hideWhenZero={false} />
          <a className="tab" href="#Login">Login</a>
          <a className="pill-button" href="#order">
            Place order
            <span aria-hidden="true">›</span>
          </a>
        </div>
      </nav>

      <section className="hero" id="products" aria-label="Pure Taste product showcase">
        <aside className="copy-block">
          <h1>Power Your Home With Solar</h1>

          <ul className="feature-list" aria-hidden="false" style={{marginTop:18, marginBottom:18}}>
            <li>Buy Solar Products</li>
            <li>Pay in Installments</li>
            <li>Nationwide Delivery</li>
          </ul>

          <div style={{marginTop:6, display:'flex', gap:12}}>
            <a className="pill-button" href="#shop">Shop Now</a>
            <a className="tab" href="#packages">Browse Packages</a>
          </div>
        </aside>

        <div className="stage" aria-hidden="true">
          <div className="glow" />
          <div className="paint paint-left" />
          <div className="paint paint-right" />
          <div className="pure-word">PURE</div>
          <FloatingTags />
          <div className="bottle">
            <div className="cap" />
            <div className="neck" />
            <div className="bottle-body">
              <div className="label">
                <div className="leaf" />
                <span className="brand">suja</span>
                <span className="organic">ORGANIC</span>
                <strong>GUT HEALTH</strong>
                <span className="flavor">Berry<br />Lemon</span>
                <small>
                  Probiotics<br />
                  Prebiotic Fiber<br />
                  Lemon Tart Cherry
                </small>
              </div>
            </div>
          </div>
          <div className="berry berry-one" />
          <div className="berry berry-two" />
          <div className="berry berry-three" />
        </div>

        <aside className="size-panel" aria-labelledby="size-heading">
          <div className="price-block" aria-hidden="false">
            <div className="price-current">₦149,000</div>
            <div className="price-original">₦199,000</div>
          </div>

          <h2 id="quantity-heading">Quantity</h2>
          <div className="size-options" role="list" aria-label="Choose your quantity">
            {quantities.map((q, index) => (
              <button className={index === 0 ? "size active" : "size"} key={q} type="button">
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

        <a className="pill-button import" href="#template">
          Import template
          <span aria-hidden="true">›</span>
        </a>
      </footer>
    </main>
  );
}
