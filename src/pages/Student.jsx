import { useState, useEffect } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { Icon } from '../components/Icons';
import { 
  isAuthenticated, getCurrentUser, 
  getStudentEnrollments, findCourseById
} from '../utils/storage';
import { formatPrice, formatDate } from '../utils/data';

const Student = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [enrollments, setEnrollments] = useState([]);
  const [enrolledCourses, setEnrolledCourses] = useState([]);

  // Check authentication
  if (!isAuthenticated()) {
    return <Navigate to="/login" />;
  }

  const user = getCurrentUser();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const userEnrollments = getStudentEnrollments(user.id);
    setEnrollments(userEnrollments);
    
    const courses = userEnrollments.map(enrollment => findCourseById(enrollment.courseId)).filter(Boolean);
    setEnrolledCourses(courses);
  };

  const renderDashboard = () => (
    <div className="dashboard-content">
      <h2>Xush kelibsiz, {user.name}!</h2>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon courses">
            <Icon name="Book" size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{enrolledCourses.length}</span>
            <span className="stat-label">Kurslarim</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon students">
            <Icon name="Clock" size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{enrolledCourses.length > 0 ? 'Faol' : '-'}</span>
            <span className="stat-label">Holat</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon users">
            <Icon name="Award" size={24} />
          </div>
          <div className="stat-info">
            <span className="stat-value">{enrolledCourses.length}</span>
            <span className="stat-label">Sertifikatlar</span>
          </div>
        </div>
      </div>

      {enrolledCourses.length > 0 ? (
        <div className="my-courses-section">
          <h3>Mening kurslarim</h3>
          <div className="courses-grid">
            {enrolledCourses.map(course => (
              <Link to={`/courses/${course.id}`} key={course.id} className="course-card">
                <div className="course-image-wrapper">
                  <img src={course.image} alt={course.title} className="course-image" />
                  <span className="course-badge">Faol</span>
                </div>
                <div className="course-content">
                  <h3 className="course-title">{course.title}</h3>
                  <p className="course-description">{course.description}</p>
                  <div className="course-progress">
                    <div className="progress-bar">
                      <div className="progress-fill" style={{ width: '25%' }}></div>
                    </div>
                    <span className="progress-text">25% tugallandi</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ) : (
        <div className="empty-state">
          <Icon name="Book" size={48} />
          <h3>Hali kursga yozilmagansiz</h3>
          <p>Kurslarga yozilish uchun kurslar sahifasiga o'ting</p>
          <Link to="/courses" className="btn btn-primary">
            Kurslarni ko'rish
          </Link>
        </div>
      )}
    </div>
  );

  const renderProfile = () => (
    <div className="profile-content">
      <h2>Mening profilim</h2>
      
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar">
            <Icon name="User" size={48} />
          </div>
          <div className="profile-info">
            <h3>{user.name}</h3>
            <span className="badge badge-primary">{user.role}</span>
          </div>
        </div>

        <div className="profile-details">
          <div className="detail-row">
            <span className="detail-label">Ism</span>
            <span className="detail-value">{user.name}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Email</span>
            <span className="detail-value">{user.email}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Telefon</span>
            <span className="detail-value">{user.phone || '-'}</span>
          </div>
          <div className="detail-row">
            <span className="detail-label">Ro'yxatdan o'tgan</span>
            <span className="detail-value">{formatDate(user.createdAt)}</span>
          </div>
        </div>
      </div>

      <div className="enrolled-courses-section">
        <h3>Yozilgan kurslarim</h3>
        {enrollments.length > 0 ? (
          <table className="data-table">
            <thead>
              <tr>
                <th>Kurs nomi</th>
                <th>Yozilgan sana</th>
                <th>Holat</th>
              </tr>
            </thead>
            <tbody>
              {enrollments.map(enrollment => {
                const course = findCourseById(enrollment.courseId);
                return (
                  <tr key={enrollment.id}>
                    <td>{course ? course.title : "Noma'lum kurs"}</td>
                    <td>{formatDate(enrollment.enrolledAt)}</td>
                    <td>
                      <span className="badge badge-success">Faol</span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <div className="empty-message">
            <p>Hali hech qanday kursga yozilmagansiz</p>
            <Link to="/courses" className="btn btn-secondary">
              Kurslarni ko'rish
            </Link>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="student-page">
      <div className="student-sidebar">
        <div className="sidebar-header">
          <Icon name="GraduationCap" size={28} />
          <span><strong>Iman</strong>Tech</span>
        </div>

        <nav className="sidebar-nav">
          <button 
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <Icon name="Dashboard" size={20} />
            Dashboard
          </button>
          <button 
            className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveTab('profile')}
          >
            <Icon name="User" size={20} />
            Profil
          </button>
        </nav>

        <div className="sidebar-footer">
          <Link to="/" className="btn btn-secondary btn-sm">
            <Icon name="Home" size={16} />
            Bosh sahifa
          </Link>
        </div>
      </div>

      <div className="student-main">
        <header className="student-header">
          <h1>
            {activeTab === 'dashboard' && 'Mening kabinetim'}
            {activeTab === 'profile' && 'Profil'}
          </h1>
        </header>

        <div className="student-content">
          {activeTab === 'dashboard' && renderDashboard()}
          {activeTab === 'profile' && renderProfile()}
        </div>
      </div>

      <style jsx>{`
        .student-page {
          display: flex;
          min-height: 100vh;
        }

        .student-sidebar {
          width: 260px;
          background: var(--bg-secondary);
          border-right: 1px solid var(--border-color);
          display: flex;
          flex-direction: column;
          position: fixed;
          top: 0;
          left: 0;
          bottom: 0;
        }

        .sidebar-header {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 1.5rem;
          border-bottom: 1px solid var(--border-color);
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .sidebar-header svg {
          color: var(--primary-color);
        }

        .sidebar-header strong {
          color: var(--primary-color);
        }

        .sidebar-nav {
          flex: 1;
          padding: 1rem;
        }

        .nav-item {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          width: 100%;
          padding: 0.875rem 1rem;
          background: none;
          border: none;
          border-radius: var(--radius-md);
          color: var(--text-secondary);
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: var(--transition);
          text-align: left;
        }

        .nav-item:hover {
          background: var(--bg-tertiary);
          color: var(--text-primary);
        }

        .nav-item.active {
          background: rgba(99, 102, 241, 0.1);
          color: var(--primary-color);
        }

        .sidebar-footer {
          padding: 1rem;
          border-top: 1px solid var(--border-color);
        }

        .student-main {
          flex: 1;
          margin-left: 260px;
          background: var(--bg-primary);
        }

        .student-header {
          padding: 1.5rem 2rem;
          border-bottom: 1px solid var(--border-color);
          background: var(--bg-card);
        }

        .student-header h1 {
          font-size: 1.5rem;
        }

        .student-content {
          padding: 2rem;
        }

        .dashboard-content h2,
        .profile-content h2 {
          font-size: 1.25rem;
          margin-bottom: 1.5rem;
        }

        .stats-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
          margin-bottom: 2rem;
        }

        @media (max-width: 900px) {
          .stats-grid {
            grid-template-columns: 1fr;
          }
        }

        .stat-card {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 1.5rem;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
        }

        .stat-icon {
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: var(--radius-md);
        }

        .stat-icon.courses { background: rgba(99, 102, 241, 0.1); color: var(--primary-color); }
        .stat-icon.students { background: rgba(16, 185, 129, 0.1); color: var(--success-color); }
        .stat-icon.users { background: rgba(245, 158, 11, 0.1); color: var(--accent-color); }

        .stat-info {
          display: flex;
          flex-direction: column;
        }

        .stat-value {
          font-size: 1.75rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .stat-label {
          font-size: 0.875rem;
          color: var(--text-muted);
        }

        .my-courses-section h3 {
          font-size: 1rem;
          margin-bottom: 1rem;
        }

        .courses-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1.5rem;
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
          transform: translateY(-4px);
          box-shadow: var(--shadow-lg);
        }

        .course-image-wrapper {
          position: relative;
          height: 140px;
          overflow: hidden;
        }

        .course-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .course-badge {
          position: absolute;
          top: 0.5rem;
          right: 0.5rem;
          padding: 0.25rem 0.5rem;
          background: var(--success-color);
          color: white;
          font-size: 0.65rem;
          font-weight: 600;
          border-radius: var(--radius-full);
        }

        .course-content {
          padding: 1rem;
        }

        .course-title {
          font-size: 1rem;
          color: var(--text-primary);
          margin-bottom: 0.5rem;
        }

        .course-description {
          font-size: 0.75rem;
          color: var(--text-secondary);
          margin-bottom: 1rem;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }

        .course-progress {
          margin-top: 0.5rem;
        }

        .progress-bar {
          height: 6px;
          background: var(--bg-tertiary);
          border-radius: var(--radius-full);
          overflow: hidden;
          margin-bottom: 0.5rem;
        }

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--primary-color), var(--secondary-color));
          border-radius: var(--radius-full);
          transition: width 0.3s ease;
        }

        .progress-text {
          font-size: 0.75rem;
          color: var(--text-muted);
        }

        .empty-state {
          text-align: center;
          padding: 4rem 2rem;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
        }

        .empty-state svg {
          color: var(--text-muted);
          margin-bottom: 1rem;
        }

        .empty-state h3 {
          margin-bottom: 0.5rem;
        }

        .empty-state p {
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
        }

        /* Profile */
        .profile-card {
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          overflow: hidden;
          margin-bottom: 2rem;
        }

        .profile-header {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1.5rem;
          background: var(--bg-tertiary);
          border-bottom: 1px solid var(--border-color);
        }

        .profile-avatar {
          width: 80px;
          height: 80px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(99, 102, 241, 0.1);
          border-radius: 50%;
          color: var(--primary-color);
        }

        .profile-info h3 {
          font-size: 1.25rem;
          margin-bottom: 0.25rem;
        }

        .profile-details {
          padding: 1.5rem;
        }

        .detail-row {
          display: flex;
          justify-content: space-between;
          padding: 1rem 0;
          border-bottom: 1px solid var(--border-color);
        }

        .detail-row:last-child {
          border-bottom: none;
        }

        .detail-label {
          font-size: 0.875rem;
          color: var(--text-muted);
        }

        .detail-value {
          font-size: 0.875rem;
          color: var(--text-primary);
          font-weight: 500;
        }

        .enrolled-courses-section h3 {
          font-size: 1rem;
          margin-bottom: 1rem;
        }

        .data-table {
          width: 100%;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
          overflow: hidden;
        }

        .data-table thead {
          background: var(--bg-tertiary);
        }

        .data-table th {
          padding: 1rem;
          text-align: left;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.05em;
          color: var(--text-muted);
        }

        .data-table td {
          padding: 1rem;
          font-size: 0.875rem;
          border-top: 1px solid var(--border-color);
        }

        .empty-message {
          text-align: center;
          padding: 2rem;
          background: var(--bg-card);
          border: 1px solid var(--border-color);
          border-radius: var(--radius-lg);
        }

        .empty-message p {
          margin-bottom: 1rem;
          color: var(--text-secondary);
        }
      `}</style>
    </div>
  );
};

export default Student;