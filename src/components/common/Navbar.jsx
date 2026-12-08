import React, { useEffect, useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import Button from './Button';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import '../../styles/navbar.css';

const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Results', path: '/results' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Testimonials', path: '/testimonials' },
  { name: 'Contact', path: '/contact' },
];

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const { settings } = useSiteSettings();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMobileMenu = () => setMobileMenuOpen(false);
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber);

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        {/* Brand */}
        <Link to="/" className="navbar__brand" onClick={closeMobileMenu}>
          <div className="navbar__logo-icon">OF</div>
          <div className="navbar__brand-text">
            <span className="navbar__brand-name">COACHING WITH OMKAR</span>
            <span className="navbar__brand-sub">Sports Performance &amp; Fitness</span>
          </div>
        </Link>

        {/* Desktop 7-Section Navigation */}
        <nav aria-label="Main Navigation">
          <ul className="navbar__links">
            {NAV_LINKS.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.path === '/'}
                  className={({ isActive }) =>
                    `navbar__link ${isActive ? 'navbar__link--active' : ''}`
                  }
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        {/* Desktop Actions */}
        <div className="navbar__actions">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="navbar__whatsapp-btn"
            aria-label="Chat on WhatsApp"
          >
            <MessageCircle size={15} />
            <span>WhatsApp</span>
          </a>

          <Button
            variant="primary"
            size="sm"
            onClick={() => navigate('/contact')}
          >
            Book a Session
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="navbar__toggle"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`navbar__mobile-menu ${
          mobileMenuOpen ? 'navbar__mobile-menu--open' : ''
        }`}
      >
        {NAV_LINKS.map((link) => (
          <NavLink
            key={link.path}
            to={link.path}
            end={link.path === '/'}
            className={({ isActive }) =>
              `navbar__mobile-link ${isActive ? 'navbar__mobile-link--active' : ''}`
            }
            onClick={closeMobileMenu}
          >
            {link.name}
          </NavLink>
        ))}

        <div style={{ marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <Button
            variant="primary"
            fullWidth
            onClick={() => {
              closeMobileMenu();
              navigate('/contact');
            }}
          >
            Book a Session
          </Button>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-btn luxury-btn--outline-olive luxury-btn--md luxury-btn--full"
            onClick={closeMobileMenu}
          >
            <MessageCircle size={17} />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
