import { Link } from 'react-router-dom';
import { Icon } from './Icons';
import { useApp } from '../context/AppContext';
import { t } from '../utils/translations';

const Footer = () => {
  const { language } = useApp();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container container">
        <div className="footer-grid">
          {/* Brand Section */}
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              <span className="logo-icon">
                <Icon name="GraduationCap" size={28} />
              </span>
              <span className="logo-text">
                <strong>Iman</strong>Tech
              </span>
            </Link>
            <p className="footer-description">
              {t('footerBrand', language)}
            </p>
            <div className="footer-social">
              <a href="#" className="social-link" aria-label="Telegram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                </svg>
              </a>
              <a href="#" className="social-link" aria-label="YouTube">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h4 className="footer-title">{t('quickLinks', language)}</h4>
            <ul className="footer-list">
              <li><Link to="/">{t('footerHome', language)}</Link></li>
              <li><Link to="/courses">{t('footerCourses', language)}</Link></li>
              <li><Link to="/about">{t('footerAbout', language)}</Link></li>
              <li><Link to="/contact">{t('footerContact', language)}</Link></li>
            </ul>
          </div>

          {/* Courses */}
          <div className="footer-links">
            <h4 className="footer-title">{t('courseCategories', language)}</h4>
            <ul className="footer-list">
              <li><Link to="/courses?category=frontend">{t('webDevelopment', language)}</Link></li>
              <li><Link to="/courses?category=mobile">{t('mobileDevelopment', language)}</Link></li>
              <li><Link to="/courses?category=design">{t('graphicDesign', language)}</Link></li>
              <li><Link to="/courses?category=marketing">{t('marketing', language)}</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="footer-contact">
            <h4 className="footer-title">{t('contactInfo', language)}</h4>
            <ul className="footer-contact-list">
              <li>
                <Icon name="MapPin" size={16} />
                <span>{t('footerAddress', language)}</span>
              </li>
              <li>
                <Icon name="Phone" size={16} />
                <span>{t('footerPhone', language)}</span>
              </li>
              <li>
                <Icon name="Mail" size={16} />
                <span>{t('footerEmail', language)}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p className="copyright">
            © {currentYear} ImanTech. {t('copyright', language)}
          </p>
          <div className="footer-bottom-links">
            <a href="#">{t('privacyPolicy', language)}</a>
            <a href="#">{t('termsOfService', language)}</a>
          </div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: var(--bg-secondary);
          border-top: 1px solid var(--border-color);
          padding: 4rem 0 2rem;
          margin-top: 4rem;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 3rem;
          margin-bottom: 3rem;
        }

        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        .footer-logo {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
          color: var(--text-primary);
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 1rem;
        }

        .footer-logo .logo-icon {
          color: var(--primary-color);
        }

        .footer-logo .logo-text strong {
          color: var(--primary-color);
        }

        .footer-description {
          color: var(--text-secondary);
          font-size: 0.875rem;
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }

        .footer-social {
          display: flex;
          gap: 0.75rem;
        }

        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 36px;
          height: 36px;
          background: var(--bg-tertiary);
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          transition: var(--transition);
        }

        .social-link:hover {
          background: var(--primary-color);
          color: var(--text-primary);
          transform: translateY(-2px);
        }

        .footer-title {
          font-size: 1rem;
          font-weight: 600;
          color: var(--text-primary);
          margin-bottom: 1.25rem;
        }

        .footer-list {
          list-style: none;
        }

        .footer-list li {
          margin-bottom: 0.75rem;
        }

        .footer-list a {
          color: var(--text-secondary);
          font-size: 0.875rem;
          transition: var(--transition);
        }

        .footer-list a:hover {
          color: var(--primary-color);
          padding-left: 0.5rem;
        }

        .footer-contact-list {
          list-style: none;
        }

        .footer-contact-list li {
          display: flex;
          align-items: flex-start;
          gap: 0.75rem;
          margin-bottom: 1rem;
          color: var(--text-secondary);
          font-size: 0.875rem;
        }

        .footer-contact-list li svg {
          flex-shrink: 0;
          margin-top: 2px;
          color: var(--primary-color);
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 2rem;
          border-top: 1px solid var(--border-color);
        }

        @media (max-width: 768px) {
          .footer-bottom {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
        }

        .copyright {
          color: var(--text-muted);
          font-size: 0.75rem;
        }

        .footer-bottom-links {
          display: flex;
          gap: 1.5rem;
        }

        .footer-bottom-links a {
          color: var(--text-muted);
          font-size: 0.75rem;
          transition: var(--transition);
        }

        .footer-bottom-links a:hover {
          color: var(--primary-color);
        }
      `}</style>
    </footer>
  );
};

export default Footer;