import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icons';
import { findUserByEmail, setCurrentUser } from '../utils/storage';
import { useApp } from '../context/AppContext';
import { t } from '../utils/translations';

const Login = () => {
  const { language } = useApp();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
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

    const { email, password } = formData;

    if (!email || !password) {
      setError(language === 'uz' ? "Iltimos, barcha maydonlarni to'ldiring" : language === 'ru' ? 'Пожалуйста, заполните все поля' : 'Please fill in all fields');
      setLoading(false);
      return;
    }

    // Check user credentials
    const user = findUserByEmail(email);

    if (!user) {
      setError(language === 'uz' ? 'Foydalanuvchi topilmadi' : language === 'ru' ? 'Пользователь не найден' : 'User not found');
      setLoading(false);
      return;
    }

    if (user.password !== password) {
      setError(language === 'uz' ? "Parol noto'g'ri" : language === 'ru' ? 'Неверный пароль' : 'Incorrect password');
      setLoading(false);
      return;
    }

    // Set current user and redirect
    setCurrentUser(user);

    if (user.role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/student');
    }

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
            <h1 className="auth-title">{language === 'uz' ? 'Xush kelibsiz' : language === 'ru' ? 'Добро пожаловать' : 'Welcome'}</h1>
            <p className="auth-description">
              {t('loginTitle', language)}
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
              <label className="form-label">{t('password', language)}</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="form-input"
                placeholder="••••••••"
                autoComplete="current-password"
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
                  {language === 'uz' ? 'Kirilmoqda...' : language === 'ru' ? 'Вход...' : 'Logging in...'}
                </>
              ) : (
                <>
                  <Icon name="LogIn" size={18} />
                  {t('loginButton', language)}
                </>
              )}
            </button>
          </form>

          <div className="auth-footer">
            <p>
              {t('dontHaveAccount', language)}{' '}
              <Link to="/register" className="auth-link">
                {t('registerButton', language)}
              </Link>
            </p>
          </div>

          <div className="auth-demo">
            <p className="demo-title">{language === 'uz' ? 'Demo hisob:' : language === 'ru' ? 'Демо аккаунт:' : 'Demo Account:'}
            </p>
            <p className="demo-credentials">
              Email: <strong>admin@imantech.uz</strong><br />
              {t('password', language)}: <strong>admin123</strong>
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
          margin-bottom: 1.5rem;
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

        .auth-demo {
          padding: 1rem;
          background: rgba(99, 102, 241, 0.05);
          border: 1px solid rgba(99, 102, 241, 0.2);
          border-radius: var(--radius-md);
          text-align: center;
        }

        .demo-title {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.5rem;
        }

        .demo-credentials {
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin: 0;
          line-height: 1.6;
        }

        .demo-credentials strong {
          color: var(--primary-color);
        }
      `}</style>
    </div>
  );
};

export default Login;