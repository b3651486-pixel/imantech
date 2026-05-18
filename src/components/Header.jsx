import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from './Icons';
import {
  isAuthenticated,
  getCurrentUser,
  clearCurrentUser
} from '../utils/storage';

import { useApp } from '../context/AppContext';
import {
  languageNames,
  languageFlags,
  t
} from '../utils/translations';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);

  const {
    toggleTheme,
    language,
    changeLanguage,
    isDark
  } = useApp();

  const location = useLocation();

  const user = getCurrentUser();
  const isAuth = isAuthenticated();

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const handleLogout = () => {
    clearCurrentUser();
    window.location.href = '/';
  };

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }

    return location.pathname.startsWith(path);
  };

  const handleLanguageChange = (lang) => {
    changeLanguage(lang);
    setLangMenuOpen(false);
  };

  const navLinks = [
    {
      path: '/',
      label: t('home', language)
    },
    {
      path: '/courses',
      label: t('courses', language)
    },
    {
      path: '/about',
      label: t('about', language)
    },
    {
      path: '/contact',
      label: t('contact', language)
    }
  ];

  return (
    <>
      <header className="header">
        <div className="header-container container">

          <Link to="/" className="header-logo">
            <span className="logo-icon">
              <Icon name="GraduationCap" size={28} />
            </span>

            <span className="logo-text">
              <strong>Iman</strong>Tech
            </span>
          </Link>

          <nav className={`header-nav ${mobileMenuOpen ? 'open' : ''}`}>
            <ul className="nav-list">

              {navLinks.map((link) => (
                <li key={link.path} className="nav-item">

                  <Link
                    to={link.path}
                    className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>

                </li>
              ))}

            </ul>
          </nav>

          <div className="header-actions">

            <button
              className="theme-toggle"
              onClick={toggleTheme}
            >
              <Icon
                name={isDark ? 'Sun' : 'Moon'}
                size={20}
              />
            </button>

            <div className="language-selector">

              <button
                className="lang-toggle"
                onClick={() => setLangMenuOpen(!langMenuOpen)}
              >
                <span>{languageFlags[language]}</span>

                <span className="lang-name">
                  {languageNames[language]}
                </span>

                <Icon name="ChevronDown" size={14} />
              </button>

              {langMenuOpen && (
                <div className="lang-dropdown">

                  {Object.entries(languageNames).map(([code, name]) => (

                    <button
                      key={code}
                      className={`lang-option ${language === code ? 'active' : ''}`}
                      onClick={() => handleLanguageChange(code)}
                    >
                      <span>{languageFlags[code]}</span>
                      <span>{name}</span>
                    </button>

                  ))}

                </div>
              )}

            </div>

            {isAuth ? (

              <div className="header-user">

                {user.role === 'admin' ? (

                  <Link
                    to="/admin"
                    className="btn btn-primary btn-sm"
                  >
                    <Icon name="LayoutDashboard" size={16} />
                    Admin
                  </Link>

                ) : (

                  <Link
                    to="/student"
                    className="btn btn-primary btn-sm"
                  >
                    <Icon name="User" size={16} />
                    {user.name}
                  </Link>

                )}

                <button
                  className="btn btn-secondary btn-sm"
                  onClick={handleLogout}
                >
                  <Icon name="LogOut" size={16} />
                </button>

              </div>

            ) : (

              <div className="header-auth">

                <Link
                  to="/login"
                  className="btn btn-secondary btn-sm"
                >
                  {t('login', language)}
                </Link>

                <Link
                  to="/register"
                  className="btn btn-primary btn-sm"
                >
                  {t('register', language)}
                </Link>

              </div>

            )}

            <button
              className={`mobile-menu-btn ${mobileMenuOpen ? 'open' : ''}`}
              onClick={toggleMobileMenu}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>

          </div>
        </div>
      </header>

      <style>{`
        .header {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          background: rgba(15, 23, 42, 0.95);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid rgba(255,255,255,0.08);
        }

        .header-container {
          height: 72px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .header-logo {
          display: flex;
          align-items: center;
          gap: 10px;
          color: white;
          text-decoration: none;
          font-size: 24px;
          font-weight: 700;
        }

        .logo-icon {
          color: #3b82f6;
          display: flex;
          align-items: center;
        }

        .logo-text strong {
          color: #3b82f6;
        }

        .header-nav {
          display: flex;
          align-items: center;
        }

        .nav-list {
          display: flex;
          align-items: center;
          gap: 10px;
          list-style: none;
        }

        .nav-link {
          padding: 10px 16px;
          border-radius: 10px;
          color: #cbd5e1;
          text-decoration: none;
          transition: 0.3s;
          font-size: 15px;
          font-weight: 500;
        }

        .nav-link:hover {
          background: rgba(59,130,246,0.15);
          color: white;
        }

        .nav-link.active {
          background: #3b82f6;
          color: white;
        }

        .header-actions {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .theme-toggle,
        .lang-toggle {
          height: 40px;
          padding: 0 14px;
          border-radius: 12px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.05);
          color: white;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .language-selector {
          position: relative;
        }

        .lang-dropdown {
          position: absolute;
          top: 50px;
          right: 0;
          width: 140px;
          background: #111827;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.08);
        }

        .lang-option {
          width: 100%;
          padding: 12px;
          border: none;
          background: transparent;
          color: white;
          display: flex;
          align-items: center;
          gap: 10px;
          cursor: pointer;
        }

        .lang-option:hover {
          background: rgba(255,255,255,0.06);
        }

        .header-user,
        .header-auth {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .mobile-menu-btn {
          display: none;
          flex-direction: column;
          justify-content: center;
          gap: 5px;
          width: 40px;
          height: 40px;
          background: none;
          border: none;
          cursor: pointer;
        }

        .mobile-menu-btn span {
          width: 24px;
          height: 2px;
          background: white;
          border-radius: 10px;
          transition: 0.3s;
        }

        .mobile-menu-btn.open span:nth-child(1) {
          transform: rotate(45deg) translate(5px, 5px);
        }

        .mobile-menu-btn.open span:nth-child(2) {
          opacity: 0;
        }

        .mobile-menu-btn.open span:nth-child(3) {
          transform: rotate(-45deg) translate(5px, -5px);
        }

        @media (max-width: 900px) {

          .header-nav {
            position: fixed;
            top: 72px;
            left: -100%;
            width: 100%;
            height: calc(100vh - 72px);
            background: #0f172a;
            transition: 0.3s;
            padding: 30px;
          }

          .header-nav.open {
            left: 0;
          }

          .nav-list {
            flex-direction: column;
            align-items: flex-start;
            width: 100%;
          }

          .nav-link {
            width: 100%;
            font-size: 18px;
            padding: 14px;
          }

          .mobile-menu-btn {
            display: flex;
          }

          .header-auth {
            display: none;
          }

          .lang-name {
            display: none;
          }
        }

        @media (max-width: 600px) {

          .header-container {
            height: 65px;
          }

          .header-logo {
            font-size: 20px;
          }

          .theme-toggle,
          .lang-toggle {
            width: 38px;
            padding: 0;
            justify-content: center;
          }

          .header-user .btn,
          .header-auth .btn {
            padding: 8px 12px;
            font-size: 12px;
          }
        }
      `}</style>
    </>
  );
};

export default Header;