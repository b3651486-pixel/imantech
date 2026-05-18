
import { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { Icon } from '../components/Icons';
import {
  isAuthenticated,
  isAdmin,
  getCurrentUser,
  getCourses,
  addCourse,
  updateCourse,
  deleteCourse,
  getUsers,
  deleteUser,
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
  getEnrollments,
  getTeachers,
  addTeacher,
  updateTeacher,
  deleteTeacher,
  getGroups,
  addGroup,
  updateGroup,
  deleteGroup,
  getLessons,
  addLesson,
  updateLesson,
  deleteLesson
} from '../utils/storage';

import { formatPrice, formatDate } from '../utils/data';

const Admin = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const [courses, setCourses] = useState([]);
  const [users, setUsers] = useState([]);
  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [groups, setGroups] = useState([]);
  const [lessons, setLessons] = useState([]);
  const [enrollments, setEnrollments] = useState([]);

  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [editingItem, setEditingItem] = useState(null);

  const [formData, setFormData] = useState({});

  if (!isAuthenticated() || !isAdmin()) {
    return <Navigate to="/login" />;
  }

  const user = getCurrentUser();

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setCourses(getCourses());
    setUsers(getUsers());
    setStudents(getStudents());
    setTeachers(getTeachers());
    setGroups(getGroups());
    setLessons(getLessons());
    setEnrollments(getEnrollments());
  };

  const stats = {
    totalCourses: courses.length,
    totalStudents: students.length,
    totalUsers: users.length,
    totalGroups: groups.length
  };

  const openModal = (type, item = null) => {
    setModalType(type);
    setEditingItem(item);
    setFormData(item || {});
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingItem(null);
    setFormData({});
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleCourseSubmit = (e) => {
    e.preventDefault();

    const courseData = {
      ...formData,
      price: parseInt(formData.price),
      students: parseInt(formData.students) || 0,
      rating: parseFloat(formData.rating) || 0
    };

    if (editingItem) {
      updateCourse(editingItem.id, courseData);
    } else {
      addCourse(courseData);
    }

    loadData();
    closeModal();
  };

  const handleStudentSubmit = (e) => {
    e.preventDefault();

    if (editingItem) {
      updateStudent(editingItem.id, formData);
    } else {
      addStudent(formData);
    }

    loadData();
    closeModal();
  };

  const handleTeacherSubmit = (e) => {
    e.preventDefault();

    if (editingItem) {
      updateTeacher(editingItem.id, formData);
    } else {
      addTeacher(formData);
    }

    loadData();
    closeModal();
  };

  const handleGroupSubmit = (e) => {
    e.preventDefault();

    const groupData = {
      ...formData,
      studentIds: formData.studentIds || [],
      lessonIds: formData.lessonIds || []
    };

    if (editingItem) {
      updateGroup(editingItem.id, groupData);
    } else {
      addGroup(groupData);
    }

    loadData();
    closeModal();
  };

  const handleLessonSubmit = (e) => {
    e.preventDefault();

    if (editingItem) {
      updateLesson(editingItem.id, formData);
    } else {
      addLesson(formData);
    }

    loadData();
    closeModal();
  };

  const handleDelete = (type, id) => {
    if (!window.confirm("O'chirilsinmi?")) return;

    if (type === 'course') {
      deleteCourse(id);
    }

    if (type === 'student') {
      deleteStudent(id);
    }

    if (type === 'teacher') {
      deleteTeacher(id);
    }

    if (type === 'user') {
      deleteUser(id);
    }

    if (type === 'group') {
      deleteGroup(id);
    }

    if (type === 'lesson') {
      deleteLesson(id);
    }

    loadData();
  };

  const renderDashboard = () => (
    <div className="stats-grid">
      <div className="stat-card">
        <h3>Kurslar</h3>
        <p>{stats.totalCourses}</p>
      </div>

      <div className="stat-card">
        <h3>Talabalar</h3>
        <p>{stats.totalStudents}</p>
      </div>

      <div className="stat-card">
        <h3>Foydalanuvchilar</h3>
        <p>{stats.totalUsers}</p>
      </div>

      <div className="stat-card">
        <h3>Gruppalar</h3>
        <p>{stats.totalGroups}</p>
      </div>
    </div>
  );

  const renderCourses = () => (
    <div>
      <div className="section-header">
        <h2>Kurslar</h2>

        <button onClick={() => openModal('course')}>
          Kurs qo'shish
        </button>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Narx</th>
            <th>Daraja</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {courses.map(course => (
            <tr key={course.id}>
              <td>{course.title}</td>
              <td>{formatPrice(course.price)}</td>
              <td>{course.level}</td>

              <td>
                <button onClick={() => openModal('course', course)}>
                  Edit
                </button>

                <button onClick={() => handleDelete('course', course.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderStudents = () => (
    <div>
      <div className="section-header">
        <h2>Talabalar</h2>

        <button onClick={() => openModal('student')}>
          Talaba qo'shish
        </button>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Ism</th>
            <th>Email</th>
            <th>Telefon</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.phone}</td>

              <td>
                <button onClick={() => openModal('student', student)}>
                  Edit
                </button>

                <button onClick={() => handleDelete('student', student.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderTeachers = () => (
    <div>
      <div className="section-header">
        <h2>O'qituvchilar</h2>

        <button onClick={() => openModal('teacher')}>
          O'qituvchi qo'shish
        </button>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Ism</th>
            <th>Lavozim</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {teachers.map(teacher => (
            <tr key={teacher.id}>
              <td>{teacher.name}</td>
              <td>{teacher.position}</td>

              <td>
                <button onClick={() => openModal('teacher', teacher)}>
                  Edit
                </button>

                <button onClick={() => handleDelete('teacher', teacher.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderGroups = () => (
    <div>
      <div className="section-header">
        <h2>Gruppalar</h2>

        <button onClick={() => openModal('group')}>
          Gruppa qo'shish
        </button>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Nomi</th>
            <th>Daraja</th>
            <th>Talabalar</th>
            <th>Darslar</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {groups.map(group => (
            <tr key={group.id}>
              <td>{group.name}</td>
              <td>{group.level}</td>
              <td>{group.studentIds?.length || 0}</td>
              <td>{group.lessonIds?.length || 0}</td>

              <td>
                <button onClick={() => openModal('group', group)}>
                  Edit
                </button>

                <button onClick={() => handleDelete('group', group.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderLessons = () => (
    <div>
      <div className="section-header">
        <h2>Darslar</h2>

        <button onClick={() => openModal('lesson')}>
          Dars qo'shish
        </button>
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Nomi</th>
            <th>Tavsif</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {lessons.map(lesson => (
            <tr key={lesson.id}>
              <td>{lesson.title}</td>
              <td>{lesson.description}</td>

              <td>
                <button onClick={() => openModal('lesson', lesson)}>
                  Edit
                </button>

                <button onClick={() => handleDelete('lesson', lesson.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderUsers = () => (
    <div>
      <h2>Users</h2>

      <table className="data-table">
        <thead>
          <tr>
            <th>Ism</th>
            <th>Email</th>
            <th>Role</th>
          </tr>
        </thead>

        <tbody>
          {users.map(item => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  const renderModal = () => {
     if (!showModal) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">

        {modalType === 'course' && (
          <form onSubmit={handleCourseSubmit}>
            <h2>Kurs</h2>

            <input
              type="text"
              name="title"
              placeholder="Kurs nomi"
              value={formData.title || ''}
              onChange={handleInputChange}
            />

            <input
              type="number"
              name="price"
              placeholder="Narxi"
              value={formData.price || ''}
              onChange={handleInputChange}
            />

            <select
              name="level"
              value={formData.level || 'Beginner'}
              onChange={handleInputChange}
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <button type="submit">
              Save
            </button>

            <button type="button" onClick={closeModal}>
              Cancel
            </button>
          </form>
        )}

        {modalType === 'student' && (
          <form onSubmit={handleStudentSubmit}>
            <h2>Talaba</h2>

            <input
              type="text"
              name="name"
              placeholder="Ism"
              value={formData.name || ''}
              onChange={handleInputChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email || ''}
              onChange={handleInputChange}
            />

            <input
              type="text"
              name="phone"
              placeholder="Telefon"
              value={formData.phone || ''}
              onChange={handleInputChange}
            />

            <button type="submit">
              Save
            </button>

            <button type="button" onClick={closeModal}>
              Cancel
            </button>
          </form>
        )}

        {modalType === 'teacher' && (
          <form onSubmit={handleTeacherSubmit}>
            <h2>O'qituvchi</h2>

            <input
              type="text"
              name="name"
              placeholder="Ism"
              value={formData.name || ''}
              onChange={handleInputChange}
            />

            <input
              type="text"
              name="position"
              placeholder="Lavozim"
              value={formData.position || ''}
              onChange={handleInputChange}
            />

            <button type="submit">
              Save
            </button>

            <button type="button" onClick={closeModal}>
              Cancel
            </button>
          </form>
        )}

        {modalType === 'group' && (
          <form onSubmit={handleGroupSubmit}>
            <h2>Gruppa</h2>

            <input
              type="text"
              name="name"
              placeholder="Gruppa nomi"
              value={formData.name || ''}
              onChange={handleInputChange}
            />

            <select
              name="level"
              value={formData.level || 'Beginner'}
              onChange={handleInputChange}
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <h3>Talabalar</h3>

            {students.map(student => (
              <label key={student.id}>
                <input
                  type="checkbox"
                  checked={(formData.studentIds || []).includes(student.id)}
                  onChange={(e) => {
                    let arr = formData.studentIds || [];

                    if (e.target.checked) {
                      arr = [...arr, student.id];
                    } else {
                      arr = arr.filter(id => id !== student.id);
                    }

                    setFormData({
                      ...formData,
                      studentIds: arr
                    });
                  }}
                />

                {student.name}
              </label>
            ))}

            <h3>Darslar</h3>

            {lessons.map(lesson => (
              <label key={lesson.id}>
                <input
                  type="checkbox"
                  checked={(formData.lessonIds || []).includes(lesson.id)}
                  onChange={(e) => {
                    let arr = formData.lessonIds || [];

                    if (e.target.checked) {
                      arr = [...arr, lesson.id];
                    } else {
                      arr = arr.filter(id => id !== lesson.id);
                    }

                    setFormData({
                      ...formData,
                      lessonIds: arr
                    });
                  }}
                />

                {lesson.title}
              </label>
            ))}

            <button type="submit">
              Save
            </button>

            <button type="button" onClick={closeModal}>
              Cancel
            </button>
          </form>
        )}

        {modalType === 'lesson' && (
          <form onSubmit={handleLessonSubmit}>
            <h2>Dars</h2>

            <input
              type="text"
              name="title"
              placeholder="Dars nomi"
              value={formData.title || ''}
              onChange={handleInputChange}
            />

            <textarea
              name="description"
              placeholder="Tavsif"
              value={formData.description || ''}
              onChange={handleInputChange}
            />

            <button type="submit">
              Save
            </button>

            <button type="button" onClick={closeModal}>
              Cancel
            </button>
          </form>
        )}

      </div>
    </div>
  );
  };

  return (
    <div className="admin-page">

      <div className="sidebar">
        <button onClick={() => setActiveTab('dashboard')}>
          Dashboard
        </button>

        <button onClick={() => setActiveTab('courses')}>
          Kurslar
        </button>

        <button onClick={() => setActiveTab('students')}>
          Talabalar
        </button>

        <button onClick={() => setActiveTab('teachers')}>
          O'qituvchilar
        </button>

        <button onClick={() => setActiveTab('groups')}>
          Gruppalar
        </button>

        <button onClick={() => setActiveTab('lessons')}>
          Darslar
        </button>

        <button onClick={() => setActiveTab('users')}>
          Users
        </button>
      </div>

      <div className="content">
        {activeTab === 'dashboard' && renderDashboard()}
        {activeTab === 'courses' && renderCourses()}
        {activeTab === 'students' && renderStudents()}
        {activeTab === 'teachers' && renderTeachers()}
        {activeTab === 'groups' && renderGroups()}
        {activeTab === 'lessons' && renderLessons()}
        {activeTab === 'users' && renderUsers()}
      </div>

      {renderModal()}
    </div>
  );
};






export default Admin;
