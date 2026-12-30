import { useState } from 'react';
import WhatsAppIcon from './WhatsAppIcon';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Products', href: '#products' },
  { label: 'About Us', href: '#about' },
  { label: 'Contact Us', href: '#contact' },
];

const WHATSAPP_URL = 'https://wa.me/923448068141';

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('Home');

  const handleLinkClick = (label) => {
    setActiveLink(label);
    setIsMenuOpen(false);
  };

  return (
    <header className="navbar-header">
      <nav className="container navbar" aria-label="Main navigation">
        {/* Text-based APNA BAZAAR Branding */}
        <a
          href="#home"
          className="brand-logo"
          onClick={() => handleLinkClick('Home')}
        >
          <span className="brand-wordmark">
            <span className="brand-apna">APNA</span>
            <span className="brand-bazaar">BAZAAR</span>
          </span>
          <span className="brand-subtext">Your Choice, Your Market!</span>
        </a>

        {/* Desktop Navigation Links */}
        <ul className="nav-links">
          {NAV_LINKS.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                className={`nav-link ${activeLink === item.label ? 'active' : ''}`}
                onClick={() => handleLinkClick(item.label)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop WhatsApp CTA */}
        <div className="nav-actions">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-whatsapp-btn"
          >
            <WhatsAppIcon size={18} />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          className={`hamburger-btn ${isMenuOpen ? 'open' : ''}`}
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          onClick={() => setIsMenuOpen((prev) => !prev)}
        >
          <span className="hamburger-line" />
          <span className="hamburger-line" />
          <span className="hamburger-line" />
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
        <div className="container mobile-menu-inner">
          <ul className="mobile-nav-links">
            {NAV_LINKS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className={`mobile-nav-link ${activeLink === item.label ? 'active' : ''}`}
                  onClick={() => handleLinkClick(item.label)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-whatsapp-btn"
            onClick={() => setIsMenuOpen(false)}
          >
            <WhatsAppIcon size={20} />
            <span>Order on WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
