import { Link } from 'react-router-dom';
import { Icon } from '../components/Icons';
import { coursesData, teachersData, reviewsData, statsData, featuresData } from '../utils/data';
import { formatPrice, getCourseTitleByLanguage, getCourseDescriptionByLanguage, getCourseDurationByLanguage, getCourseLevelByLanguage } from '../utils/data';
import { useApp } from '../context/AppContext';
import { t } from '../utils/translations';

const Home = () => {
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
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-gradient"></div>
          <div className="hero-grid"></div>
        </div>
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">
              <Icon name="Award" size={16} />
              <span>{t('heroBadge', language)}</span>
            </div>
            <h1 className="hero-title">
              {t('heroTitle', language)}
            </h1>
            <p className="hero-description">
              {t('heroSubtitle', language)}
            </p>
            <div className="hero-actions">
              <Link to="/courses" className="btn btn-primary btn-lg">
                {t('heroButton', language)}
                <Icon name="ArrowRight" size={20} />
              </Link>
              <Link to="/about" className="btn btn-outline btn-lg">
                {t('moreInfo', language)}
              </Link>
            </div>
            <div className="hero-stats">
              {statsData.map((stat, index) => (
                <div key={index} className="hero-stat">
                  <span className="hero-stat-value">{stat.value}</span>
                  <span className="hero-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-image-wrapper">
              <div className="hero-image-glow"></div>
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=500&fit=crop" 
                alt="IT Education" 
                className="hero-image"
              />
              <div className="hero-floating-card card-1">
                <Icon name="Code" size={24} />
                <span>{t('courseCount', language)}</span>
              </div>
              <div className="hero-floating-card card-2">
                <Icon name="Users" size={24} />
                <span>{t('studentCount', language)}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">{t('whyUs', language)}</span>
            <h2 className="section-title">{t('featuresTitle', language)}</h2>
            <p className="section-description">
              {t('whyDescription', language)}
            </p>
          </div>
          <div className="features-grid">
            {featuresData.map((feature) => (
              <div key={feature.id} className="feature-card">
                <div className="feature-icon">
                  <Icon name={getFeatureIcon(feature.icon)} size={32} />
                </div>
                <h3 className="feature-title">
                  {language === 'ru' ? feature.titleRu || feature.title : language === 'en' ? feature.titleEn || feature.title : feature.title}
                </h3>
                <p className="feature-description">
                  {language === 'ru' ? feature.descriptionRu || feature.description : language === 'en' ? feature.descriptionEn || feature.description : feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Courses Section */}
      <section className="courses-section section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">{t('coursesBadge', language)}</span>
            <h2 className="section-title">{t('popularCourses', language)}</h2>
            <p className="section-description">
              {t('popularCoursesDesc', language)}
            </p>
          </div>
          <div className="courses-grid">
            {coursesData.slice(0, 6).map((course) => (
              <Link to={`/courses/${course.id}`} key={course.id} className="course-card">
                <div className="course-image-wrapper">
                  <img src={course.image} alt={getCourseTitleByLanguage(course, language)} className="course-image" />
                  <span className="course-badge">{getCourseLevelByLanguage(course, language)}</span>
                </div>
                <div className="course-content">
                  <h3 className="course-title">{getCourseTitleByLanguage(course, language)}</h3>
                  <p className="course-description">{getCourseDescriptionByLanguage(course, language)}</p>
                  <div className="course-meta">
                    <span className="course-duration">
                      <Icon name="Clock" size={14} />
                      {getCourseDurationByLanguage(course, language)}
                    </span>
                    <span className="course-students">
                      <Icon name="Users" size={14} />
                      {course.students}
                    </span>
                  </div>
                  <div className="course-footer">
                    <span className="course-price">{formatPrice(course.price)}</span>
                    <span className="course-rating">
                      <Icon name="Star" size={14} filled />
                      {course.rating}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="section-action">
            <Link to="/courses" className="btn btn-outline btn-lg">
              {t('allCourses', language)}
              <Icon name="ArrowRight" size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Teachers Section */}
      <section className="teachers-section section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">{t('teachersBadge', language)}</span>
            <h2 className="section-title">{t('teachersTitle', language)}</h2>
            <p className="section-description">
              {t('teachersDesc', language)}
            </p>
          </div>
          <div className="teachers-grid">
            {teachersData.map((teacher) => (
              <div key={teacher.id} className="teacher-card">
                <div className="teacher-image-wrapper">
                  <img src={teacher.image} alt={teacher.name} className="teacher-image" />
                </div>
                <div className="teacher-content">
                  <h3 className="teacher-name">{teacher.name}</h3>
                  <p className="teacher-position">
                    {language === 'ru' ? teacher.positionRu || teacher.position : language === 'en' ? teacher.positionEn || teacher.position : teacher.position}
                  </p>
                  <div className="teacher-meta">
                    <span>
                      <Icon name="Award" size={14} />
                      {language === 'ru' ? teacher.experienceRu || teacher.experience : language === 'en' ? teacher.experienceEn || teacher.experience : teacher.experience}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="reviews-section section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">{t('reviewsBadge', language)}</span>
            <h2 className="section-title">{t('reviewsTitle', language)}</h2>
            <p className="section-description">
              {t('reviewsDesc', language)}
            </p>
          </div>
          <div className="reviews-grid">
            {reviewsData.map((review) => (
              <div key={review.id} className="review-card">
                <div className="review-header">
                  <img src={review.avatar} alt={review.studentName} className="review-avatar" />
                  <div className="review-info">
                    <h4 className="review-name">{review.studentName}</h4>
                    <p className="review-course">
                      {language === 'ru' ? review.courseRu || review.course : language === 'en' ? review.courseEn || review.course : review.course}
                    </p>
                  </div>
                </div>
                <div className="review-rating">
                  {[...Array(5)].map((_, i) => (
                    <Icon key={i} name="Star" size={16} filled={i < review.rating} />
                  ))}
                </div>
                <p className="review-comment">
                  "{language === 'ru' ? review.commentRu || review.comment : language === 'en' ? review.commentEn || review.comment : review.comment}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2 className="cta-title">{t('ctaTitle', language)}</h2>
            <p className="cta-description">
              {t('ctaDescription', language)}
            </p>
            <div className="cta-actions">
              <Link to="/register" className="btn btn-primary btn-lg">
                {t('register', language)}
                <Icon name="ArrowRight" size={20} />
              </Link>
              <Link to="/contact" className="btn btn-outline btn-lg">
                {t('askQuestion', language)}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style jsx>{`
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

        .section-title {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        @media (max-width: 768px) {
          .section-title {
            font-size: 1.75rem;
          }
        }

        .section-description {
          font-size: 1.125rem;
          color: var(--text-secondary);
          max-width: 600px;
          margin: 0 auto;
        }

        .section-action {
          text-align: center;
          margin-top: 3rem;
        }

        .text-gradient {
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        /* Hero Section */
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 70px;
          overflow: hidden;
        }

        .hero-bg {
          position: absolute;
          inset: 0;
          z-index: 0;
        }

        .hero-gradient {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse at 30% 50%, rgba(99, 102, 241, 0.15) 0%, transparent 50%),
                      radial-gradient(ellipse at 70% 50%, rgba(14, 165, 233, 0.1) 0%, transparent 50%);
        }

        .hero-grid {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(99, 102, 241, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99, 102, 241, 0.03) 1px, transparent 1px);
          background-size: 60px 60px;
        }

        .hero .container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          position: relative;
          z-index: 1;
        }

        @media (max-width: 1024px) {
          .hero .container {
            grid-template-columns: 1fr;
            text-align: center;
          }
        }

        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.5rem 1rem;
          background: rgba(99, 102, 241, 0.1);
          border: 1px solid rgba(99, 102, 241, 0.2);
          border-radius: var(--radius-full);
          font-size: 0.875rem;
          color: var(--primary-color);
          margin-bottom: 1.5rem;
        }

        .hero-title {
          font-size: 3.5rem;
          line-height: 1.1;
          margin-bottom: 1.5rem;
        }

        @media (max-width: 1024px) {
          .hero-title {
            font-size: 2.5rem;
          }
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2rem;
          }
        }

        .hero-description {
          font-size: 1.25rem;
          color: var(--text-secondary);
          margin-bottom: 2rem;
          line-height: 1.7;
        }

        .hero-actions {
          display: flex;
          gap: 1rem;
          margin-bottom: 3rem;
        }

        @media (max-width: 768px) {
          .hero-actions {
            flex-direction: column;
          }
        }

        .hero-stats {
          display: flex;
          gap: 3rem;
        }

        @media (max-width: 768px) {
          .hero-stats {
            justify-content: center;
            flex-wrap: wrap;
            gap: 1.5rem;
          }
        }

        .hero-stat {
          text-align: center;
        }

        .hero-stat-value {
          display: block;
          font-size: 2rem;
          font-weight: 700;
          color: var(--primary-color);
        }

        .hero-stat-label {
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .hero-visual {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        @media (max-width: 1024px) {
          .hero-visual {
            order: -1;
          }
        }

        .hero-image-wrapper {
          position: relative;
        }

        .hero-image-glow {
          position: absolute;
          inset: -20%;
          background: radial-gradient(circle, rgba(99, 102, 241, 0.3) 0%, transparent 70%);
          filter: blur(40px);
        }

        .hero-image {
          position: relative;
          width: 100%;
          max-width: 500px;
          border-radius: var(--radius-xl);
          border: 1px solid var(--border-color);
        }

        .hero-floating-card {
          position: absolute;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-lg);
          font-size: 0.875rem;
          font-weight: 500;
          animation: float 3s ease-in-out infinite;
        }

        .hero-floating-card.card-1 {
          top: 20%;
          left: -10%;
          animation-delay: 0s;
        }

        .hero-floating-card.card-2 {
          bottom: 20%;
          right: -10%;
          animation-delay: 1.5s;
        }

        @media (max-width: 768px) {
          .hero-floating-card {
            display: none;
          }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        /* Features Section */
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
          transition: var(--transition);
        }

        .feature-card:hover {
          border-color: var(--primary-color);
          transform: translateY(-4px);
          box-shadow: 0 0 30px rgba(99, 102, 241, 0.1);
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
          margin-bottom: 1.5rem;
        }

        .feature-title {
          font-size: 1.25rem;
          margin-bottom: 0.75rem;
        }

        .feature-description {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin: 0;
        }

        /* Courses Section */
        .courses-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        @media (max-width: 1024px) {
          .courses-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .courses-grid {
            grid-template-columns: 1fr;
          }
        }

        .course-card {
          display: block;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          overflow: hidden;
          transition: var(--transition);
          text-decoration: none;
        }

        .course-card:hover {
          border-color: var(--border-light);
          transform: translateY(-8px);
          box-shadow: var(--shadow-xl);
        }

        .course-image-wrapper {
          position: relative;
          height: 180px;
          overflow: hidden;
        }

        .course-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: var(--transition);
        }

        .course-card:hover .course-image {
          transform: scale(1.05);
        }

        .course-badge {
          position: absolute;
          top: 1rem;
          right: 1rem;
          padding: 0.25rem 0.75rem;
          background: var(--bg-primary);
          color: var(--primary-color);
          font-size: 0.75rem;
          font-weight: 600;
          border-radius: var(--radius-full);
        }

        .course-content {
          padding: 1.5rem;
        }

        .course-title {
          font-size: 1.125rem;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .course-description {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .course-meta {
          display: flex;
          gap: 1rem;
          margin-bottom: 1rem;
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .course-meta span {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }

        .course-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 1rem;
          border-top: 1px solid var(--border-color);
        }

        .course-price {
          font-size: 1rem;
          font-weight: 700;
          color: var(--primary-color);
        }

        .course-rating {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          font-size: 0.875rem;
          font-weight: 600;
          color: var(--accent-color);
        }

        /* Teachers Section */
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
          transition: var(--transition);
        }

        .teacher-card:hover {
          border-color: var(--border-light);
          transform: translateY(-4px);
        }

        .teacher-image-wrapper {
          width: 120px;
          height: 120px;
          margin: 0 auto 1.5rem;
          border-radius: 50%;
          overflow: hidden;
          border: 3px solid var(--primary-color);
        }

        .teacher-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .teacher-name {
          font-size: 1.125rem;
          margin-bottom: 0.25rem;
        }

        .teacher-position {
          font-size: 0.875rem;
          color: var(--text-secondary);
          margin-bottom: 0.75rem;
        }

        .teacher-meta {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .teacher-meta span {
          display: inline-flex;
          align-items: center;
          gap: 0.25rem;
        }

        /* Reviews Section */
        .reviews-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }

        @media (max-width: 1024px) {
          .reviews-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (max-width: 768px) {
          .reviews-grid {
            grid-template-columns: 1fr;
          }
        }

        .review-card {
          padding: 2rem;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
        }

        .review-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1rem;
        }

        .review-avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          object-fit: cover;
        }

        .review-name {
          font-size: 1rem;
          margin-bottom: 0.25rem;
        }

        .review-course {
          font-size: 0.75rem;
          color: var(--text-muted);
          margin: 0;
        }

        .review-rating {
          display: flex;
          gap: 0.25rem;
          margin-bottom: 1rem;
          color: var(--accent-color);
        }

        .review-comment {
          font-size: 0.875rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin: 0;
          font-style: italic;
        }

        /* CTA Section */
        .cta-section {
          padding: 5rem 0;
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          position: relative;
          overflow: hidden;
        }

        .cta-section::before {
          content: '';
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
        }

        .cta-content {
          text-align: center;
          position: relative;
          z-index: 1;
        }

        .cta-title {
          font-size: 2.5rem;
          margin-bottom: 1rem;
          color: white;
        }

        @media (max-width: 768px) {
          .cta-title {
            font-size: 2rem;
          }
        }

        .cta-description {
          font-size: 1.125rem;
          color: rgba(255, 255, 255, 0.9);
          max-width: 600px;
          margin: 0 auto 2rem;
        }

        .cta-actions {
          display: flex;
          justify-content: center;
          gap: 1rem;
        }

        @media (max-width: 768px) {
          .cta-actions {
            flex-direction: column;
            align-items: center;
          }
        }

        .cta-actions .btn-outline {
          color: white;
          border-color: white;
        }

        .cta-actions .btn-outline:hover {
          background: white;
          color: var(--primary-color);
        }
      `}</style>
    </div>
  );
};

export default Home;