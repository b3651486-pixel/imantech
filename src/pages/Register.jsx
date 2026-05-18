import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icons';
import { addUser, findUserByEmail, setCurrentUser } from '../utils/storage';
import { useApp } from '../context/AppContext';
import { t } from '../utils/translations';

const Register = () => {
  const { language } = useApp();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const { name, email, phone, password, confirmPassword } = formData;

    // Validation
    if (!name || !email || !phone || !password || !confirmPassword) {
      setError(language === 'uz' ? "Iltimos, barcha maydonlarni to'ldiring" : language === 'ru' ? 'Пожалуйста, заполните все поля' : 'Please fill in all fields');
      setLoading(false);
      return;
    }

    if (password !== confirmPassword) {
      setError(language === 'uz' ? 'Parollar mos kelmadi' : language === 'ru' ? 'Пароли не совпадают' : 'Passwords do not match');
      setLoading(false);
      return;
    }

    if (password.length < 6) {
      setError(language === 'uz' ? "Parol kamida 6 ta belgidan iborat bo'lishi kerak" : language === 'ru' ? 'Пароль должен состоять из минимум 6 символов' : 'Password must be at least 6 characters');
      setLoading(false);
      return;
    }

    // Check if email already exists
    const existingUser = findUserByEmail(email);
    if (existingUser) {
      setError(language === 'uz' ? "Bu email allaqachon ro'yxatdan o'tgan" : language === 'ru' ? 'Этот email уже зарегистрирован' : 'This email is already registered');
      setLoading(false);
      return;
    }

    // Create new user
    const newUser = addUser({
      name,
      email,
      phone,
      password,
      role: 'student'
    });

    // Auto login
    setCurrentUser(newUser);
    navigate('/student');

    setLoading(false);
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-card">
          <div className="auth-header">
            <Link to="/" className="auth-logo">
              <Icon name="GraduationCap" size={32} />
              <span><strong>Iman</strong>Tech</span>
            </Link>
            <h1 className="auth-title">{t('registerButton', language)}</h1>
            <p className="auth-description">
              {language === 'uz' ? 'Yangi hisob yaratish' : language === 'ru' ? 'Создать новый аккаунт' : 'Create a new account'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="auth-form">
            {error && (
              <div className="auth-error">
                <Icon name="X" size={16} />
                <span>{error}</span>
              </div>
            )}

            <div className="form-group">
              <label className="form-label">{t('fullName', language)}</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                placeholder={language === 'uz' ? 'Ismingizni kiriting' : language === 'ru' ? 'Введите ваше имя' : 'Enter your name'}
                autoComplete="name"
              />
            </div>

            <div className="form-group">
              <label className="form-label">{t('email', language)}</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                placeholder="email@example.com"
                autoComplete="email"
              />
            </div>

            <div className="form-group">
              <label className="form-label">{t('phone', language)}</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="form-input"
                placeholder={t('yourPhone', language)}
                autoComplete="tel"
              />
            </div>

            <div className="form-group">
              <label className="form-label">{t('password', language)}</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="form-input"
                placeholder="••••••••"
                autoComplete="new-password"
              />
            </div>

            <div className="form-group">
              <label className="form-label">{t('confirmPassword', language)}</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="form-input"
                placeholder="••••••••"
                autoComplete="new-password"
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary btn-block"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner"></span>
                  {language === 'uz' ? 'Yaratilmoqda...' : language === 'ru' ? 'Создание...' : 'Creating...'}
                </>
              ) : (
                <>
                  <Icon name="User" size={18} />
                  {t('registerButton', language)}
                </>
              )}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              {t('alreadyHaveAccount', language)}{' '}
              <Link to="/login" className="auth-link">
                {t('loginButton', language)}
              </Link>
            </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .auth-page {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          padding-top: 90px;
        }

        .auth-container {
          width: 100%;
          max-width: 420px;
        }

        .auth-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-xl);
          padding: 2.5rem;
        }

        .auth-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .auth-logo {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          text-decoration: none;
          color: var(--text-primary);
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 1.5rem;
        }

        .auth-logo svg {
          color: var(--primary-color);
        }

        .auth-logo strong {
          color: var(--primary-color);
        }

        .auth-title {
          font-size: 1.75rem;
          margin-bottom: 0.5rem;
        }

        .auth-description {
          color: var(--text-secondary);
          font-size: 0.875rem;
          margin: 0;
        }

        .auth-form {
          margin-bottom: 1.5rem;
        }

        .auth-error {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          background: rgba(239, 68, 68, 0.1);
          border: 1px solid rgba(239, 68, 68, 0.3);
          border-radius: var(--radius-md);
          color: var(--error-color);
          font-size: 0.875rem;
          margin-bottom: 1.5rem;
        }

        .btn-block {
          width: 100%;
          justify-content: center;
        }

        .spinner {
          width: 16px;
          height: 16px;
          border: 2px solid rgba(255, 255, 255, 0.3);
          border-top-color: white;
          border-radius: 50%;
          animation: spin 0.6s linear infinite;
        }

        @keyframes spin {
          to { transform: rotate(360deg); }
        }

        .auth-footer {
          text-align: center;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border-color);
        }

        .auth-footer p {
          color: var(--text-secondary);
          font-size: 0.875rem;
          margin: 0;
        }

        .auth-link {
          color: var(--primary-color);
          font-weight: 500;
          text-decoration: none;
        }

        .auth-link:hover {
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
};

export default Register;