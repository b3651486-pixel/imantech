import { useState } from 'react';
import { Icon } from '../components/Icons';
import { useApp } from '../context/AppContext';
import { t } from '../utils/translations';

const Contact = () => {
  const { language } = useApp();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    setSubmitted(true);
    setLoading(false);
    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
  };

  const contactInfo = [
    {
      icon: 'MapPin',
      title: t('address', language),
      content: t('contactInfoAddress', language)
    },
    {
      icon: 'Phone',
      title: t('phone', language),
      content: t('contactInfoPhone', language)
    },
    {
      icon: 'Mail',
      title: t('email', language),
      content: t('contactInfoEmail', language)
    }
  ];

  return (
    <div className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <div className="container">
          <h1>{t('contactTitle', language)}</h1>
          <p>{t('contactSubtitle', language)}</p>
        </div>
      </section>

      {/* Content */}
      <section className="contact-section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Form */}
            <div className="contact-form-wrapper">
              <h2>{t('writeToUs', language)}</h2>
              <p>{t('writeInstructions', language)}</p>

              {submitted ? (
                <div className="success-message">
                  <Icon name="Check" size={48} />
                  <h3>{t('successTitle', language)}</h3>
                  <p>{t('successMessage', language)}</p>
                  <button 
                    className="btn btn-secondary"
                    onClick={() => setSubmitted(false)}
                  >
                    {t('newMessage', language)}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">{t('name', language)}</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className="form-input"
                        placeholder={t('yourName', language)}
                        required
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
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label className="form-label">{t('phone', language)}</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="form-input"
                        placeholder={t('yourPhone', language)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">{t('subject', language)}</label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="form-input"
                        required
                      >
                        <option value="">{language === 'uz' ? 'Mavzuni tanlang' : language === 'ru' ? 'Выберите тему' : 'Select a subject'}</option>
                        <option value="course">{language === 'uz' ? 'Kurs haqida savol' : language === 'ru' ? 'Вопрос о курсе' : 'Course Question'}</option>
                        <option value="registration">{language === 'uz' ? "Ro'yxatdan o'tish" : language === 'ru' ? 'Регистрация' : 'Registration'}</option>
                        <option value="payment">{language === 'uz' ? "To'lov" : language === 'ru' ? 'Платеж' : 'Payment'}</option>
                        <option value="other">{language === 'uz' ? 'Boshqa' : language === 'ru' ? 'Другое' : 'Other'}</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">{t('message', language)}</label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      className="form-input form-textarea"
                      placeholder={t('yourMessage', language)}
                      rows="5"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary btn-lg btn-block"
                    disabled={loading}
                  >
                    {loading ? (language === 'uz' ? 'Yuborilmoqda...' : language === 'ru' ? 'Отправка...' : 'Sending...') : t('send', language)}
                  </button>
                </form>
              )}
            </div>

            {/* Contact Info */}
            <div className="contact-info-wrapper">
              <h2>{language === 'uz' ? 'Aloqa ma\'lumotlari' : language === 'ru' ? 'Контактная информация' : 'Contact Information'}</h2>
              <p>{language === 'uz' ? 'Biz bilan quyidagi usullarda bog\'lanishingiz mumkin' : language === 'ru' ? 'Вы можете связаться с нами следующими способами' : 'You can contact us in the following ways'}</p>

              <div className="contact-cards">
                {contactInfo.map((item, index) => (
                  <div key={index} className="contact-card">
                    <div className="contact-card-icon">
                      <Icon name={item.icon} size={24} />
                    </div>
                    <div className="contact-card-content">
                      <h4>{item.title}</h4>
                      <p>{item.content}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="map-wrapper">
                <div className="map-placeholder">
                  <Icon name="MapPin" size={48} />
                  <p>Xarita yuklanmoqda...</p>
                </div>
              </div>

              {/* Social links */}
              <div className="social-links">
                <h4>Ijtimoiy tarmoqlar</h4>
                <div className="social-buttons">
                  <a href="#" className="social-btn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                    </svg>
                    Telegram
                  </a>
                  <a href="#" className="social-btn">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/>
                    </svg>
                    Instagram
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
        .contact-page {
          padding-top: 70px;
        }

        .contact-hero {
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          padding: 4rem 0;
          text-align: center;
        }

        .contact-hero h1 {
          font-size: 2.5rem;
          color: white;
          margin-bottom: 0.5rem;
        }

        .contact-hero p {
          color: rgba(255, 255, 255, 0.9);
          font-size: 1.125rem;
          margin: 0;
        }

        .contact-section {
          padding: 4rem 0;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr;
          gap: 4rem;
        }

        @media (max-width: 1024px) {
          .contact-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }

        .contact-form-wrapper h2,
        .contact-info-wrapper h2 {
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }

        .contact-form-wrapper > p,
        .contact-info-wrapper > p {
          color: var(--text-secondary);
          margin-bottom: 2rem;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        @media (max-width: 768px) {
          .form-row {
            grid-template-columns: 1fr;
          }
        }

        .success-message {
          text-align: center;
          padding: 3rem;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
        }

        .success-message svg {
          color: var(--success-color);
          margin-bottom: 1rem;
        }

        .success-message h3 {
          color: var(--success-color);
          margin-bottom: 0.5rem;
        }

        .success-message p {
          margin-bottom: 1.5rem;
        }

        .contact-cards {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          margin-bottom: 2rem;
        }

        .contact-card {
          display: flex;
          gap: 1rem;
          padding: 1rem;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
        }

        .contact-card-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(99, 102, 241, 0.1);
          border-radius: var(--radius-md);
          color: var(--primary-color);
          flex-shrink: 0;
        }

        .contact-card-content h4 {
          font-size: 0.875rem;
          color: var(--text-muted);
          margin-bottom: 0.25rem;
        }

        .contact-card-content p {
          margin: 0;
          color: var(--text-primary);
        }

        .map-wrapper {
          margin-bottom: 2rem;
        }

        .map-placeholder {
          height: 200px;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
        }

        .map-placeholder p {
          margin-top: 0.5rem;
          font-size: 0.875rem;
        }

        .social-links h4 {
          font-size: 0.875rem;
          color: var(--text-muted);
          margin-bottom: 1rem;
        }

        .social-buttons {
          display: flex;
          gap: 1rem;
        }

        .social-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.875rem;
          transition: var(--transition);
        }

        .social-btn:hover {
          border-color: var(--primary-color);
          color: var(--primary-color);
        }
      `}</style>
    </div>
  );
};

export default Contact;