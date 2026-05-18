import { Link } from 'react-router-dom';
import { Icon } from '../components/Icons';
import { teachersData, statsData, featuresData } from '../utils/data';
import { useApp } from '../context/AppContext';
import { t } from '../utils/translations';

const About = () => {
  const { language } = useApp();
  const getFeatureIcon = (iconName) => {
    const iconMap = {
      practice: 'Practice',
      professionals: 'Professionals',
      modern: 'Modern',
      certificate: 'Certificate',
      job: 'Job',
      support: 'Support'
    };
    return iconMap[iconName] || 'Check';
  };

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <h1>{t('aboutTitle', language)}</h1>
          <p>{t('aboutSubtitle', language)}</p>
        </div>
      </section>

      {/* Mission Section */}
      <section className="about-section">
        <div className="container">
          <div className="about-grid">
            <div className="about-content">
              <span className="section-badge">{t('ourMission', language)}</span>
              <h2>{t('teachFutureSkills', language)}</h2>
              <p>
                {t('aboutDescription1', language)}
              </p>
              <p>
                {t('aboutDescription2', language)}
              </p>
              <Link to="/courses" className="btn btn-primary">
                {t('coursesTitle', language)}
                <Icon name="ArrowRight" size={20} />
              </Link>
            </div>
            <div className="about-image">
              <img 
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=500&fit=crop" 
                alt="ImanTech office" 
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {statsData.map((stat, index) => (
              <div key={index} className="stat-item">
                <span className="stat-value">{stat.value}</span>
                <span className="stat-label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Nega biz?</span>
            <h2>Bizning afzalliklarimiz</h2>
          </div>
          <div className="features-grid">
            {featuresData.map((feature) => (
              <div key={feature.id} className="feature-card">
                <div className="feature-icon">
                  <Icon name={getFeatureIcon(feature.icon)} size={32} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Jamoa</span>
            <h2>Bizning o'qituvchilar</h2>
            <p>Tajribali mutaxassislardan ta'lim oling</p>
          </div>
          <div className="teachers-grid">
            {teachersData.map((teacher) => (
              <div key={teacher.id} className="teacher-card">
                <div className="teacher-image-wrapper">
                  <img src={teacher.image} alt={teacher.name} />
                </div>
                <h3>{teacher.name}</h3>
                <p className="teacher-position">{teacher.position}</p>
                <span className="teacher-experience">
                  <Icon name="Award" size={14} />
                  {teacher.experience} tajriba
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Biz bilan birga o'qing!</h2>
            <p>Kurslarga yoziling va IT dunyosiga qadam qo'ying</p>
            <Link to="/register" className="btn btn-primary btn-lg">
              Ro'yxatdan o'tish
              <Icon name="ArrowRight" size={20} />
            </Link>
          </div>
        </div>
      </section>

      <style jsx>{`
        .about-page {
          padding-top: 70px;
        }

        .about-hero {
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          padding: 5rem 0;
          text-align: center;
        }

        .about-hero h1 {
          font-size: 3rem;
          color: white;
          margin-bottom: 0.5rem;
        }

        @media (max-width: 768px) {
          .about-hero h1 {
            font-size: 2rem;
          }
        }

        .about-hero p {
          color: rgba(255, 255, 255, 0.9);
          font-size: 1.25rem;
          margin: 0;
        }

        .section {
          padding: 5rem 0;
        }

        .section-header {
          text-align: center;
          margin-bottom: 3rem;
        }

        .section-badge {
          display: inline-block;
          padding: 0.5rem 1rem;
          background: rgba(99, 102, 241, 0.1);
          color: var(--primary-color);
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          border-radius: var(--radius-full);
          margin-bottom: 1rem;
        }

        .section-header h2 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        @media (max-width: 768px) {
          .section-header h2 {
            font-size: 1.75rem;
          }
        }

        .about-section {
          padding: 5rem 0;
        }

        .about-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }

        @media (max-width: 1024px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
        }

        .about-content h2 {
          font-size: 2rem;
          margin-bottom: 1.5rem;
        }

        .about-content p {
          line-height: 1.8;
          margin-bottom: 1.5rem;
        }

        .about-image img {
          width: 100%;
          border-radius: var(--radius-xl);
          border: 1px solid var(--border-color);
        }

        .stats-section {
          background: var(--bg-card);
          padding: 4rem 0;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
          text-align: center;
        }

        @media (max-width: 1024px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }

        .stat-value {
          display: block;
          font-size: 3rem;
          font-weight: 700;
          color: var(--primary-color);
        }

        .stat-label {
          font-size: 1rem;
          color: var(--text-secondary);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        @media (max-width: 1024px) {
          .features-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .features-grid {
            grid-template-columns: 1fr;
          }
        }

        .feature-card {
          padding: 2rem;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          text-align: center;
          transition: var(--transition);
        }

        .feature-card:hover {
          border-color: var(--primary-color);
          transform: translateY(-4px);
        }

        .feature-icon {
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(99, 102, 241, 0.1);
          border-radius: var(--radius-lg);
          color: var(--primary-color);
          margin: 0 auto 1.5rem;
        }

        .feature-card h3 {
          font-size: 1.125rem;
          margin-bottom: 0.75rem;
        }

        .feature-card p {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin: 0;
        }

        .teachers-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 2rem;
        }

        @media (max-width: 1024px) {
          .teachers-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .teachers-grid {
            grid-template-columns: 1fr;
          }
        }

        .teacher-card {
          text-align: center;
          padding: 2rem;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
        }

        .teacher-image-wrapper {
          width: 120px;
          height: 120px;
          margin: 0 auto 1.5rem;
          border-radius: 50%;
          overflow: hidden;
          border: 3px solid var(--primary-color);
        }

        .teacher-image-wrapper img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .teacher-card h3 {
          font-size: 1.125rem;
          margin-bottom: 0.25rem;
        }

        .teacher-position {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-bottom: 0.75rem;
        }

        .teacher-experience {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .cta-section {
          padding: 5rem 0;
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          text-align: center;
        }

        .cta-content h2 {
          font-size: 2.5rem;
          color: white;
          margin-bottom: 1rem;
        }

        .cta-content p {
          color: rgba(255, 255, 255, 0.9);
          font-size: 1.125rem;
          margin-bottom: 2rem;
        }
      `}</style>
    </div>
  );
};

export default About;