import React, { useState } from 'react';
import './footer.css';

const SOCIAL_STRIPS = [
  {
    id: 'facebook',
    label: 'Havora Studio on Facebook',
    bg: '#0866FF',
    href: '#social-facebook',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.04c-5.5 0-9.96 4.46-9.96 9.96 0 4.97 3.64 9.09 8.4 9.84v-6.96H7.92V12h2.52V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.23.19 2.23.19v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.88h-2.34v6.96c4.76-.75 8.4-4.87 8.4-9.84 0-5.5-4.46-9.96-9.96-9.96Z" />
      </svg>
    ),
  },
  {
    id: 'instagram',
    label: 'Havora Studio on Instagram',
    bg: '#131F35',
    href: '#social-instagram',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
        <rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5" />
        <circle cx="12" cy="12" r="4.1" />
        <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'pinterest',
    label: 'Havora Studio on Pinterest',
    bg: '#D96600',
    href: '#social-pinterest',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2.2C6.58 2.2 2.2 6.58 2.2 12c0 4.16 2.58 7.72 6.23 9.15-.09-.78-.16-1.97.03-2.82.18-.77 1.15-4.9 1.15-4.9s-.29-.59-.29-1.46c0-1.36.79-2.38 1.77-2.38.84 0 1.24.63 1.24 1.38 0 .84-.54 2.1-.81 3.26-.23.97.49 1.77 1.45 1.77 1.74 0 3.08-1.84 3.08-4.49 0-2.35-1.69-3.99-4.1-3.99-2.79 0-4.43 2.09-4.43 4.26 0 .84.32 1.75.73 2.24.08.1.09.18.07.28l-.27 1.11c-.04.18-.14.22-.33.13-1.24-.58-2.01-2.39-2.01-3.85 0-3.13 2.28-6.01 6.56-6.01 3.44 0 6.12 2.45 6.12 5.73 0 3.42-2.16 6.17-5.15 6.17-1.01 0-1.95-.52-2.28-1.14l-.62 2.36c-.22.86-.83 1.94-1.23 2.6.93.29 1.91.44 2.93.44 5.42 0 9.8-4.38 9.8-9.8 0-5.42-4.38-9.8-9.8-9.8Z" />
      </svg>
    ),
  },
  {
    id: 'youtube',
    label: 'Havora Studio on YouTube',
    bg: '#A3230E',
    href: '#social-youtube',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M21.6 7.2a2.5 2.5 0 0 0-1.76-1.77C18.28 5 12 5 12 5s-6.28 0-7.84.43A2.5 2.5 0 0 0 2.4 7.2 26.2 26.2 0 0 0 2 12a26.2 26.2 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.76 1.77C5.72 19 12 19 12 19s6.28 0 7.84-.43a2.5 2.5 0 0 0 1.76-1.77A26.2 26.2 0 0 0 22 12a26.2 26.2 0 0 0-.4-4.8ZM10 15.1V8.9l5.3 3.1-5.3 3.1Z" />
      </svg>
    ),
  },
  {
    id: 'behance',
    label: 'Havora Studio on Behance',
    bg: '#0047FF',
    href: '#social-behance',
    icon: (
      <span className="hvf-behance-glyph" aria-hidden="true">Bē</span>
    ),
  },
  {
    id: 'houzz',
    label: 'Havora Studio on Houzz',
    bg: '#55B308',
    href: '#social-houzz',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M4.5 3.5h4.2v6.6l5.6-3.1 5.2 2.9v10.6h-5.3v-5.7H9.8v5.7H4.5V3.5Z" />
      </svg>
    ),
  },
];

export function Footer({ onNavigate, onEnquire }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState({ type: '', message: '' });

  const handleSubscribe = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setStatus({ type: 'error', message: 'Please enter a valid email address.' });
      return;
    }
    setStatus({ type: 'success', message: 'Subscribed to Havora Studio updates.' });
    setEmail('');
  };

  return (
    <section id="s9" className="sec hvf-section" aria-label="Site footer">
      <div className="hvf-inner">
        {/* Top 4-column editorial layout */}
        <div className="hvf-grid">
          {/* Column 1: Brand identity & contact */}
          <div className="hvf-brand-col">
            <a
              href="#top"
              className="hvf-wordmark"
              aria-label="Havora Studio Home"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) onNavigate(0);
              }}
            >
              <span>HAVORA</span>
              <sup>®</sup>
            </a>

            <p className="hvf-bio">
              Havora Studio is your destination for contemporary, handcrafted luxury furniture and architectural interiors. We design sculptural seating, sofas, dining tables, coffee tables, and bespoke joinery — crafted for spaces across India.
            </p>

            <div className="hvf-contact">
              <p>Phone : +91 (Studio Line)</p>
              <p className="hvf-email-line">
                Write to us at :{' '}
                <a
                  href="mailto:hello@havorastudio.com"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onEnquire) onEnquire('General Enquiry');
                  }}
                >
                  hello@havorastudio.com
                </a>
              </p>
            </div>
          </div>

          {/* Column 2: Shop Online */}
          <nav className="hvf-col" aria-label="Shop online">
            <h3 className="hvf-col-title">SHOP ONLINE</h3>
            <ul className="hvf-links">
              <li>
                <a
                  href="#customisations"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onEnquire) onEnquire('Custom Furniture');
                  }}
                >
                  YOUR CUSTOMISATIONS
                </a>
              </li>
              <li>
                <a
                  href="#shipping"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onEnquire) onEnquire('Shipping Enquiry');
                  }}
                >
                  WORLD WIDE SHIPPING
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigate) onNavigate(5);
                  }}
                >
                  GALLERY
                </a>
              </li>
            </ul>
          </nav>

          {/* Column 3: Quick Info */}
          <nav className="hvf-col" aria-label="Quick information">
            <h3 className="hvf-col-title">QUICK INFO</h3>
            <ul className="hvf-links">
              <li>
                <a
                  href="#about"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onNavigate) onNavigate(1);
                  }}
                >
                  ABOUT US
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    if (onEnquire) onEnquire('Residential Interior Design');
                  }}
                >
                  CONTACT US
                </a>
              </li>
              <li>
                <a href="#blogs" onClick={(e) => e.preventDefault()}>
                  BLOGS
                </a>
              </li>
              <li>
                <a href="#privacy-policy" onClick={(e) => e.preventDefault()}>
                  PRIVACY POLICY
                </a>
              </li>
              <li>
                <a href="#cancellation-refund-return" onClick={(e) => e.preventDefault()}>
                  CANCELLATION, REFUND &amp; RETURN POLICY
                </a>
              </li>
              <li>
                <a href="#shipping-policy" onClick={(e) => e.preventDefault()}>
                  SHIPPING POLICY
                </a>
              </li>
              <li>
                <a href="#terms" onClick={(e) => e.preventDefault()}>
                  TERMS AND CONDITIONS
                </a>
              </li>
            </ul>
          </nav>

          {/* Column 4: Signature Vertical Social Colour Strips */}
          <div className="hvf-social-strips" aria-label="Social media channels">
            {SOCIAL_STRIPS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="hvf-social-strip"
                style={{ backgroundColor: item.bg }}
                aria-label={item.label}
                onClick={(e) => e.preventDefault()}
              >
                <span className="hvf-social-icon">{item.icon}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Centered Newsletter Subscribe Block */}
        <div className="hvf-newsletter">
          <h3 className="hvf-news-heading">
            <span>SUBSCRIBE US</span>
            <span>FOR NEW COLLECTIONS &amp; EXCLUSIVE OFFERS</span>
          </h3>

          <form className="hvf-news-form" onSubmit={handleSubscribe} noValidate>
            <label htmlFor="hvf-email-input" className="hvf-sr-only">
              Email address
            </label>
            <input
              id="hvf-email-input"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status.message) setStatus({ type: '', message: '' });
              }}
              placeholder="Email"
              autoComplete="email"
            />
            <button type="submit">SUBSCRIBE</button>
          </form>

          {status.message && (
            <p
              className={`hvf-news-status ${status.type === 'error' ? 'is-error' : ''}`}
              role="status"
              aria-live="polite"
            >
              {status.message}
            </p>
          )}
        </div>
      </div>

      {/* Full-width bottom rule & copyright */}
      <div className="hvf-bottom">
        <p className="hvf-copy">
          © {new Date().getFullYear()}. HAVORA STUDIO ( Contemporary Furniture &amp; Interior Design )
        </p>
        <button
          type="button"
          className="hvf-scroll-top"
          aria-label="Back to top"
          onClick={() => onNavigate && onNavigate(0)}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="m7 14 5-5 5 5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>

      {/* Right-edge floating utility rail (matching reference layout) */}
      <div className="hvf-float-rail">
        <button
          type="button"
          className="hvf-whatsapp-btn"
          aria-label="WhatsApp Havora Studio"
          onClick={() => onEnquire && onEnquire('Custom Furniture')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
            <path
              d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.5L3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 20.5 11.8Z"
              strokeLinejoin="round"
            />
            <path
              d="M9.4 9.1c.2-.4.5-.5.8-.5h.5c.2 0 .4.2.5.4l.7 1.6c.1.2 0 .4-.1.6l-.5.6c-.1.1-.2.3-.1.5.3.6 1 1.4 1.7 1.8.2.1.4.1.5-.1l.6-.6c.2-.2.4-.2.6-.1l1.5.7c.2.1.3.3.3.5 0 .6-.4 1.3-1 1.6-.6.3-1.4.3-2.4-.1-1.5-.6-3-2-3.7-3.4-.5-1-.5-2-.3-2.6Z"
              fill="currentColor"
              stroke="none"
            />
          </svg>
        </button>

        <button
          type="button"
          className="hvf-enquiry-tab"
          aria-label="Open Enquiry form"
          onClick={() => onEnquire && onEnquire('Custom Furniture')}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M4 12a8 8 0 0 1 16 0" strokeLinecap="round" />
            <rect x="3" y="12" width="3.5" height="6" rx="1.2" />
            <rect x="17.5" y="12" width="3.5" height="6" rx="1.2" />
            <path d="M20 18v.5a3 3 0 0 1-3 3h-3.5" strokeLinecap="round" />
          </svg>
          <span>ENQUIRY</span>
        </button>
      </div>
    </section>
  );
}
