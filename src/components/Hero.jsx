import WhatsAppIcon from './WhatsAppIcon';
import './Hero.css';

const WHATSAPP_URL = 'https://wa.me/923448068141';

function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-grid">
        {/* Left Column: Core Hero Content */}
        <div className="hero-content">
          <div className="hero-location-badge">
            <span className="location-dot" aria-hidden="true" />
            <span>Hyderabad, Sindh, Pakistan</span>
          </div>

          <h1 className="hero-title">
            Welcome to <span className="hero-brand-highlight">APNA BAZAAR</span>
          </h1>

          <div className="hero-taglines">
            <p className="hero-tagline-primary">Your Choice, Your Market!</p>
            <p className="hero-tagline-secondary">Shop Smart. Shop Easy.</p>
          </div>

          <p className="hero-description">
            Discover great products at affordable prices. Explore our collection
            and order your favourite products directly through WhatsApp.
          </p>

          <div className="hero-buttons">
            <a href="#products" className="btn-primary">
              <span>Explore Products</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </a>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
            >
              <WhatsAppIcon size={20} />
              <span>Contact on WhatsApp</span>
            </a>
          </div>

          <div className="hero-highlights">
            <div className="highlight-item">
              <span className="highlight-check" aria-hidden="true">✓</span>
              <span>Affordable Prices</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-check" aria-hidden="true">✓</span>
              <span>Direct WhatsApp Ordering</span>
            </div>
            <div className="highlight-item">
              <span className="highlight-check" aria-hidden="true">✓</span>
              <span>Trusted Local Store</span>
            </div>
          </div>
        </div>

        {/* Right Column: Stylish Storefront Visual Card */}
        <div className="hero-visual" aria-hidden="true">
          <div className="hero-card-backdrop" />

          <div className="storefront-card">
            <div className="storefront-card-header">
              <span className="store-pill">Online Store</span>
              <span className="store-status">
                <span className="status-pulse" />
                Open for Orders
              </span>
            </div>

            <div className="storefront-emblem">
              <div className="emblem-bag">
                <span className="emblem-monogram">AB</span>
              </div>
              <p className="emblem-title">
                <span className="brand-apna">APNA</span>{' '}
                <span className="brand-bazaar">BAZAAR</span>
              </p>
              <p className="emblem-caption">Your Choice, Your Market!</p>
            </div>

            <div className="storefront-info-strip">
              <div className="info-box">
                <span className="info-label">Location</span>
                <span className="info-value">Hyderabad, Sindh</span>
              </div>
              <div className="info-divider" />
              <div className="info-box">
                <span className="info-label">WhatsApp</span>
                <span className="info-value">+92 344 8068141</span>
              </div>
            </div>
          </div>

          <div className="floating-badge floating-badge-top">
            <span className="floating-icon">🛍️</span>
            <span>Smart Shopping</span>
          </div>

          <div className="floating-badge floating-badge-bottom">
            <span className="floating-icon">💬</span>
            <span>Fast WhatsApp Order</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
