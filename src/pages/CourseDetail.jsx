import { useParams, useNavigate, Link } from 'react-router-dom';
import { useState } from 'react';
import { Icon } from '../components/Icons';
import { findCourseById, enrollStudent, getCurrentUser, isAuthenticated } from '../utils/storage';
import { formatPrice, getCourseTitleByLanguage, getCourseDescriptionByLanguage, getCourseDurationByLanguage, getCourseLevelByLanguage } from '../utils/data';
import { useApp } from '../context/AppContext';
import { t } from '../utils/translations';

const CourseDetail = () => {
  const { id } = useParams();
  const { language } = useApp();
  const navigate = useNavigate();
  const course = findCourseById(id);
  const user = getCurrentUser();
  const isAuth = isAuthenticated();
  
  const [enrolled, setEnrolled] = useState(false);
  const [enrolling, setEnrolling] = useState(false);

  if (!course) {
    return (
      <div className="not-found">
        <div className="container">
          <h1>{language === 'uz' ? 'Kurs topilmadi' : language === 'ru' ? 'Курс не найден' : 'Course not found'}</h1>
          <p>{language === 'uz' ? "Ushbu kurs mavjud emas yoki o'chirilgan" : language === 'ru' ? 'Этот курс не существует или был удален' : 'This course does not exist or has been deleted'}</p>
          <Link to="/courses" className="btn btn-primary">
            {language === 'uz' ? 'Kurslarga qaytish' : language === 'ru' ? 'Вернуться к курсам' : 'Back to Courses'}
          </Link>
        </div>
      </div>
    );
  }

  const handleEnroll = async () => {
    if (!isAuth) {
      navigate('/login');
      return;
    }

    setEnrolling(true);
    
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const result = enrollStudent(user.id, course.id);
    
    if (result.success) {
      setEnrolled(true);
    }

    setEnrolling(false);
  };

  return (
    <div className="course-detail-page">
      {/* Hero Section */}
      <div className="course-hero">
        <div className="course-hero-bg">
          <img src={course.image} alt={course.title} />
          <div className="overlay"></div>
        </div>
        <div className="container">
          <div className="course-hero-content">
            <span className="course-level-badge">{getCourseLevelByLanguage(course, language)}</span>
            <h1>{getCourseTitleByLanguage(course, language)}</h1>
            <p>{getCourseDescriptionByLanguage(course, language)}</p>
            <div className="course-meta-info">
              <span>
                <Icon name="Clock" size={18} />
                {getCourseDurationByLanguage(course, language)}
              </span>
              <span>
                <Icon name="Users" size={18} />
                {course.students} {language === 'uz' ? "o'quvchi" : language === 'ru' ? 'студент' : 'student'}
              </span>
              <span>
                <Icon name="Star" size={18} filled />
                {course.rating} rating
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="course-content-section">
        <div className="container">
          <div className="course-layout">
            <div className="course-main">
              {/* Overview */}
              <div className="course-section">
                <h2>{language === 'uz' ? 'Kurs haqida' : language === 'ru' ? 'О курсе' : 'About Course'}</h2>
                <p>
                  {language === 'uz' ? `Ushbu kursda siz ${getCourseTitleByLanguage(course, language)} bo'yicha nazariy va amaliy bilimlarga ega bo'lasiz. Kurs davomida real loyihalar ustida ishlaysiz va professional darajadagi ko'nikmalarni o'zlashtirasiz. Bitirgandan so'ng sertifikat olasiz va ishga joylashishda yordam olasan.` : language === 'ru' ? `На этом курсе вы получите теоретические и практические знания по ${getCourseTitleByLanguage(course, language)}. Во время курса вы работаете над реальными проектами и овладеваете профессиональными навыками. После завершения вы получите сертификат и помощь в трудоустройстве.` : `In this course, you will gain theoretical and practical knowledge in ${getCourseTitleByLanguage(course, language)}. During the course, you will work on real projects and master professional skills. Upon completion, you will receive a certificate and job placement assistance.`}
                </p>
              </div>

              {/* What you'll learn */}
              <div className="course-section">
                <h2>Nimalarni o'rganasiz?</h2>
                <ul className="learning-list">
                  <li>
                    <Icon name="Check" size={18} />
                    <span>Zamonaviy texnologiyalar va usullar</span>
                  </li>
                  <li>
                    <Icon name="Check" size={18} />
                    <span>Amaliy loyihalar ustida ishlash</span>
                  </li>
                  <li>
                    <Icon name="Check" size={18} />
                    <span>Professional ko'nikmalar</span>
                  </li>
                  <li>
                    <Icon name="Check" size={18} />
                    <span>Portfolio uchun loyihalar</span>
                  </li>
                  <li>
                    <Icon name="Check" size={18} />
                    <span>Ishga joylashish ko'nikmalari</span>
                  </li>
                  <li>
                    <Icon name="Check" size={18} />
                    <span>Sertifikat olish imkoniyati</span>
                  </li>
                </ul>
              </div>

              {/* Program */}
              <div className="course-section">
                <h2>Kurs dasturi</h2>
                <div className="program-list">
                  <div className="program-item">
                    <span className="program-number">01</span>
                    <div className="program-content">
                      <h4>Kirish va asoslar</h4>
                      <p>Kursga kirish, asosiy tushunchalar va terminologiya</p>
                    </div>
                  </div>
                  <div className="program-item">
                    <span className="program-number">02</span>
                    <div className="program-content">
                      <h4>Asosiy texnologiyalar</h4>
                      <p>Kerakli texnologiyalar va ularni o'rnatish</p>
                    </div>
                  </div>
                  <div className="program-item">
                    <span className="program-number">03</span>
                    <div className="program-content">
                      <h4>Amaliy mashg'ulotlar</h4>
                      <p>Real loyihalar ustida ishlash</p>
                    </div>
                  </div>
                  <div className="program-item">
                    <span className="program-number">04</span>
                    <div className="program-content">
                      <h4>Final loyiha</h4>
                      <p>O'z loyihangizni yaratish va himoya qilish</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="course-sidebar">
              <div className="course-card-sticky">
                <div className="price-section">
                  <span className="price-label">Kurs narxi</span>
                  <span className="price-value">{formatPrice(course.price)}</span>
                </div>

                {enrolled ? (
                  <div className="enrolled-message">
                    <Icon name="Check" size={24} />
                    <p>Siz ushbu kursga yozildingiz!</p>
                    <Link to="/student" className="btn btn-primary btn-block">
                      Kabinetingizga o'tish
                    </Link>
                  </div>
                ) : (
                  <button
                    className="btn btn-primary btn-block btn-lg"
                    onClick={handleEnroll}
                    disabled={enrolling}
                  >
                    {enrolling ? 'Yozilmoqda...' : 'Kursga yozilish'}
                  </button>
                )}

                <div className="course-features">
                  <div className="feature-item">
                    <Icon name="Clock" size={18} />
                    <span>{getCourseDurationByLanguage(course, language)}</span>
                  </div>
                  <div className="feature-item">
                    <Icon name="Book" size={18} />
                    <span>4 ta modul</span>
                  </div>
                  <div className="feature-item">
                    <Icon name="Award" size={18} />
                    <span>Sertifikat</span>
                  </div>
                  <div className="feature-item">
                    <Icon name="Users" size={18} />
                    <span>Guruhli darslar</span>
                  </div>
                </div>

                <p className="course-note">
                  * Kursga yozilish uchun ro'yxatdan o'tish kerak
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .not-found {
          padding: 6rem 0;
          text-align: center;
        }

        .not-found h1 {
          margin-bottom: 1rem;
        }

        .not-found p {
          margin-bottom: 2rem;
        }

        .course-hero {
          position: relative;
          padding: 8rem 0 6rem;
        }

        .course-hero-bg {
          position: absolute;
          inset: 0;
          overflow: hidden;
        }

        .course-hero-bg img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: blur(8px) brightness(0.3);
        }

        .course-hero-bg .overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, transparent, var(--bg-primary));
        }

        .course-hero-content {
          position: relative;
          z-index: 1;
          max-width: 800px;
        }

        .course-level-badge {
          display: inline-block;
          padding: 0.5rem 1rem;
          background: var(--primary-color);
          color: white;
          font-size: 0.75rem;
          font-weight: 600;
          border-radius: var(--radius-full);
          margin-bottom: 1rem;
        }

        .course-hero-content h1 {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        @media (max-width: 768px) {
          .course-hero-content h1 {
            font-size: 2rem;
          }
        }

        .course-hero-content > p {
          font-size: 1.25rem;
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }

        .course-meta-info {
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
        }

        .course-meta-info span {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--text-secondary);
        }

        .course-content-section {
          padding: 3rem 0 5rem;
        }

        .course-layout {
          display: grid;
          grid-template-columns: 1fr 380px;
          gap: 3rem;
        }

        @media (max-width: 1024px) {
          .course-layout {
            grid-template-columns: 1fr;
          }
        }

        .course-section {
          margin-bottom: 3rem;
        }

        .course-section h2 {
          font-size: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .course-section p {
          line-height: 1.8;
        }

        .learning-list {
          list-style: none;
        }

        .learning-list li {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem 0;
          border-bottom: 1px solid var(--border-color);
        }

        .learning-list li svg {
          color: var(--success-color);
          flex-shrink: 0;
        }

        .program-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .program-item {
          display: flex;
          gap: 1.5rem;
          padding: 1.5rem;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
        }

        .program-number {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--primary-color);
          flex-shrink: 0;
        }

        .program-content h4 {
          font-size: 1rem;
          margin-bottom: 0.25rem;
        }

        .program-content p {
          font-size: 0.875rem;
          color: var(--text-muted);
          margin: 0;
        }

        .course-sidebar {
          position: relative;
        }

        .course-card-sticky {
          position: sticky;
          top: 90px;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 2rem;
        }

        .price-section {
          text-align: center;
          margin-bottom: 1.5rem;
          padding-bottom: 1.5rem;
          border-bottom: 1px solid var(--border-color);
        }

        .price-label {
          display: block;
          font-size: 0.75rem;
          color: var(--text-muted);
          text-transform: uppercase;
          letter-spacing: 0.05em;
          margin-bottom: 0.5rem;
        }

        .price-value {
          font-size: 2rem;
          font-weight: 700;
          color: var(--primary-color);
        }

        .enrolled-message {
          text-align: center;
          padding: 2rem 0;
        }

        .enrolled-message svg {
          color: var(--success-color);
          margin-bottom: 1rem;
        }

        .enrolled-message p {
          margin-bottom: 1.5rem;
          color: var(--success-color);
        }

        .course-features {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
          margin-top: 1.5rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--border-color);
        }

        .feature-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          color: var(--text-secondary);
        }

        .feature-item svg {
          color: var(--primary-color);
        }

        .course-note {
          font-size: 0.75rem;
          color: var(--text-muted);
          text-align: center;
          margin-top: 1rem;
          margin-bottom: 0;
        }
      `}</style>
    </div>
  );
};

export default CourseDetail;