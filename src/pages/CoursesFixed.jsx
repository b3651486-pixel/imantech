import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Icon } from '../components/Icons';
import { getCourses } from '../utils/storage';
import { formatPrice, getCourseTitleByLanguage, getCourseDescriptionByLanguage, getCourseDurationByLanguage, getCourseLevelByLanguage } from '../utils/data';
import { useApp } from '../context/AppContext';
import { t } from '../utils/translations';

const Courses = () => {
  const { language } = useApp();
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get('category');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'all');
  const [selectedLevel, setSelectedLevel] = useState('all');

  const courses = getCourses();

  const categories = [
    { id: 'all', name: t('allCategories', language) },
    { id: 'frontend', name: t('frontend', language) },
    { id: 'backend', name: t('backend', language) },
    { id: 'mobile', name: t('mobile', language) },
    { id: 'design', name: t('design', language) },
    { id: 'marketing', name: t('marketing', language) },
    { id: 'devops', name: t('devops', language) }
  ];

  const levels = [
    { id: 'all', name: t('allCategories', language) },
    { id: "Boshlang'ich", name: t('beginner', language) },
    { id: "O'rta", name: t('intermediate', language) },
    { id: "Yuqori", name: t('advanced', language) }
  ];

  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const courseTitle = getCourseTitleByLanguage(course, language);
      const courseDescription = getCourseDescriptionByLanguage(course, language);
      const matchesSearch = courseTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           courseDescription.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
      const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;
      return matchesSearch && matchesCategory && matchesLevel;
    });
  }, [courses, searchQuery, selectedCategory, selectedLevel, language]);

  return (
    <div className="courses-page">
      <div className="courses-hero">
        <div className="container">
          <h1>{t('coursesTitle', language)}</h1>
          <p>{t('coursesSubtitle', language)}</p>
        </div>
      </div>

      <div className="courses-content">
        <div className="container">
          {/* Filters */}
          <div className="courses-filters">
            <div className="search-box">
              <Icon name="Search" size={20} />
              <input
                type="text"
                placeholder={t('search', language) + "..."}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="filter-group">
              <label>{t('filterByCategory', language)}:</label>
              <div className="filter-buttons">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    className={`filter-btn ${selectedCategory === cat.id ? 'active' : ''}`}
                    onClick={() => setSelectedCategory(cat.id)}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <label>{t('filterByLevel', language)}:</label>
              <div className="filter-buttons">
                {levels.map(level => (
                  <button
                    key={level.id}
                    className={`filter-btn ${selectedLevel === level.id ? 'active' : ''}`}
                    onClick={() => setSelectedLevel(level.id)}
                  >
                    {level.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Results count */}
          <div className="results-info">
            <p>{filteredCourses.length} {language === 'uz' ? 'ta kurs topildi' : language === 'ru' ? 'найдено курсов' : 'courses found'}</p>
          </div>

          {/* Courses Grid */}
          {filteredCourses.length > 0 ? (
            <div className="courses-grid">
              {filteredCourses.map(course => (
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
                        {course.students} {language === 'uz' ? "o'quvchi" : language === 'ru' ? 'студент' : 'student'}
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
          ) : (
            <div className="no-results">
              <Icon name="Search" size={48} />
              <h3>{t('noCoursesFound', language)}</h3>
              <p>{language === 'uz' ? "Boshqa so'rov bilan qidiring yoki filtrlarni o'zgartiring" : language === 'ru' ? 'Попробуйте другой поиск или измените фильтры' : 'Try a different search or change the filters'}</p>
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        .courses-page {
          padding-top: 70px;
        }

        .courses-hero {
          background: linear-gradient(135deg, var(--primary-color), var(--secondary-color));
          padding: 4rem 0;
          text-align: center;
        }

        .courses-hero h1 {
          font-size: 2.5rem;
          color: white;
          margin-bottom: 0.5rem;
        }

        .courses-hero p {
          color: rgba(255, 255, 255, 0.9);
          font-size: 1.125rem;
          margin: 0;
        }

        .courses-content {
          padding: 3rem 0 5rem;
        }

        .courses-filters {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          padding: 1.5rem;
          margin-bottom: 2rem;
        }

        .search-box {
          position: relative;
          margin-bottom: 1.5rem;
        }

        .search-box svg {
          position: absolute;
          left: 1rem;
          top: 50%;
          transform: translateY(-50%);
          color: var(--text-muted);
        }

        .search-input {
          width: 100%;
          padding: 0.875rem 1rem 0.875rem 3rem;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-md);
          color: var(--text-primary);
          font-size: 0.875rem;
        }

        .search-input:focus {
          outline: none;
          border-color: var(--primary-color);
        }

        .filter-group {
          margin-bottom: 1rem;
        }

        .filter-group:last-child {
          margin-bottom: 0;
        }

        .filter-group label {
          display: block;
          font-size: 0.875rem;
          font-weight: 500;
          color: var(--text-secondary);
          margin-bottom: 0.75rem;
        }

        .filter-buttons {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .filter-btn {
          padding: 0.5rem 1rem;
          background: var(--bg-tertiary);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-full);
          color: var(--text-secondary);
          font-size: 0.75rem;
          font-weight: 500;
          cursor: pointer;
          transition: var(--transition);
        }

        .filter-btn:hover {
          border-color: var(--primary-color);
          color: var(--primary-color);
        }

        .filter-btn.active {
          background: var(--primary-color);
          border-color: var(--primary-color);
          color: white;
        }

        .results-info {
          margin-bottom: 1.5rem;
        }

        .results-info p {
          font-size: 0.875rem;
          color: var(--text-muted);
          margin: 0;
        }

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

        .no-results {
          text-align: center;
          padding: 4rem 2rem;
          color: var(--text-muted);
        }

        .no-results svg {
          margin-bottom: 1rem;
          opacity: 0.5;
        }

        .no-results h3 {
          color: var(--text-secondary);
          margin-bottom: 0.5rem;
        }

        .no-results p {
          font-size: 0.875rem;
        }
      `}</style>
    </div>
  );
};

export default Courses;
