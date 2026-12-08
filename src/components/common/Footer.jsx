import React from 'react';
import { Link } from 'react-router-dom';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Youtube,
  Lock,
} from 'lucide-react';
import { useSiteSettings } from '../../hooks/useSiteSettings';
import { buildWhatsAppUrl } from '../../utils/whatsapp';
import '../../styles/footer.css';

const WhatsAppIcon = ({ size = 18 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.9"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    <path d="M9.5 9.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.4-.1.6l-.5.6c-.1.2-.2.3 0 .6.4.7 1.1 1.4 1.9 1.9.3.2.4.1.6 0l.6-.5c.2-.2.4-.2.6-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3 0 .5-.4.7-.5.3-1.4.5-2.5.1-1.4-.5-3-1.7-4.1-3.2-.8-1.1-1.3-2.2-1.4-3.1 0-.6.2-1.1.4-1.4z" />
  </svg>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { settings } = useSiteSettings();
  const whatsappUrl = buildWhatsAppUrl(settings.whatsappNumber);

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          {/* Brand Column */}
          <div>
            <div className="footer__brand-row">
              <div className="footer__brand-monogram">OF</div>
              <div>
                <h3 className="footer__brand-title">COACHING WITH OMKAR</h3>
                <div className="footer__brand-sub">1-on-1 Home Personal Training</div>
              </div>
            </div>
            <p className="footer__brand-desc">
              Private, structured one-to-one personal fitness coaching delivered directly to your
              home in Mumbai. Built on discipline, safe progression, and sustainable results.
            </p>
            <div className="footer__socials">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-btn"
                aria-label="WhatsApp"
                title="WhatsApp"
              >
                <WhatsAppIcon size={18} />
              </a>
              <a
                href={settings.instagramUrl || 'https://www.instagram.com/coachingwithomkar/'}
                target="_blank"
                rel="noopener noreferrer"
                className="footer__social-btn"
                aria-label="Instagram"
                title="Instagram"
              >
                <Instagram size={18} />
              </a>
              {settings.youtubeUrl && (
                <a
                  href={settings.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer__social-btn"
                  aria-label="YouTube"
                  title="YouTube"
                >
                  <Youtube size={18} />
                </a>
              )}
            </div>
          </div>

          {/* 7 Sections Navigation */}
          <div>
            <h4 className="footer__col-title">Explore</h4>
            <ul className="footer__links">
              <li><Link to="/" className="footer__link">Home</Link></li>
              <li><Link to="/about" className="footer__link">About Trainer</Link></li>
              <li><Link to="/services" className="footer__link">Services</Link></li>
              <li><Link to="/results" className="footer__link">Results</Link></li>
              <li><Link to="/gallery" className="footer__link">Gallery</Link></li>
              <li><Link to="/testimonials" className="footer__link">Testimonials</Link></li>
              <li><Link to="/contact" className="footer__link">Contact</Link></li>
            </ul>
          </div>

          {/* Services Quick Links */}
          <div>
            <h4 className="footer__col-title">Training Services</h4>
            <ul className="footer__links">
              <li><Link to="/services?service=Sports%20Performance%20Training" className="footer__link">Sports Performance Training</Link></li>
              <li><Link to="/services?service=Speed%20%26%20Sprint%20Training" className="footer__link">Speed &amp; Sprint Training</Link></li>
              <li><Link to="/services?service=Strength%20%26%20Conditioning" className="footer__link">Strength &amp; Conditioning</Link></li>
              <li><Link to="/services?service=Explosive%20Power%20%26%20Plyometrics" className="footer__link">Explosive Power &amp; Plyometrics</Link></li>
              <li><Link to="/services?service=Muscle%20Building" className="footer__link">Muscle Building</Link></li>
              <li><Link to="/services?service=Fat%20Loss%20%26%20General%20Fitness" className="footer__link">Fat Loss &amp; General Fitness</Link></li>
              <li><Link to="/services?service=Full-Body%20Mobility%20%26%20Flexibility" className="footer__link">Full-Body Mobility &amp; Flexibility</Link></li>
              <li><Link to="/services?service=Stretching%20%26%20Cooldown%20Sessions" className="footer__link">Stretching &amp; Cooldown Sessions</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="footer__col-title">Mumbai Training</h4>
            <div className="footer__contact-info">
              <div className="footer__contact-item">
                <MapPin size={17} className="footer__contact-icon" />
                <span>
                  {settings.location}
                  {settings.serviceAreas ? ` • ${settings.serviceAreas}` : ''}
                </span>
              </div>
              <div className="footer__contact-item">
                <Phone size={17} className="footer__contact-icon" />
                <a href={`tel:${settings.phone}`}>{settings.phone}</a>
              </div>
              <div className="footer__contact-item">
                <Mail size={17} className="footer__contact-icon" />
                <a href={`mailto:${settings.email}`}>{settings.email}</a>
              </div>
              <div className="footer__contact-item">
                <Instagram size={17} className="footer__contact-icon" />
                <a
                  href={settings.instagramUrl || 'https://www.instagram.com/coachingwithomkar/'}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {settings.instagramHandle || '@coachingwithomkar'}
                </a>
              </div>
              <div className="footer__contact-item">
                <Clock size={17} className="footer__contact-icon" />
                <span>{settings.workingHours}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            &copy; {currentYear}{' '}
            <span className="footer__copyright-brand">COACHING WITH OMKAR</span>. Personal Home Training,
            Mumbai. All rights reserved.
          </p>
          <Link to="/admin/login" className="footer__admin-link">
            <Lock size={13} />
            <span>Admin Login</span>
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
