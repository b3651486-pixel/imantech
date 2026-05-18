// LocalStorage utility for data persistence
import { coursesData, teachersData, reviewsData, defaultAdmin } from './data.js';

const STORAGE_KEYS = {
  USERS: 'imantech_users',
  COURSES: 'imantech_courses',
  STUDENTS: 'imantech_students',
  ENROLLMENTS: 'imantech_enrollments',
  CURRENT_USER: 'imantech_current_user',
  INITIALIZED: 'imantech_initialized',
  GROUPS: 'imantech_groups',
  LESSONS: 'imantech_lessons'
};

// Initialize storage with default data
export const initializeStorage = () => {
  const isInitialized = localStorage.getItem(STORAGE_KEYS.INITIALIZED);
  
  if (!isInitialized) {
    // Set default courses
    localStorage.setItem(STORAGE_KEYS.COURSES, JSON.stringify(coursesData));
    
    // Set default admin user
    const adminUser = {
      ...defaultAdmin,
      id: 'admin_' + Date.now(),
      createdAt: new Date().toISOString()
    };
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify([adminUser]));
    
    // Initialize empty arrays
    localStorage.setItem(STORAGE_KEYS.STUDENTS, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.ENROLLMENTS, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.GROUPS, JSON.stringify([]));
    localStorage.setItem(STORAGE_KEYS.LESSONS, JSON.stringify([]));
    
    // Mark as initialized
    localStorage.setItem(STORAGE_KEYS.INITIALIZED, 'true');
  }
};

// Generic storage functions
export const getFromStorage = (key) => {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error reading from storage:', error);
    return null;
  }
};

export const setToStorage = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error('Error writing to storage:', error);
    return false;
  }
};

// User management
export const getUsers = () => getFromStorage(STORAGE_KEYS.USERS) || [];
export const setUsers = (users) => setToStorage(STORAGE_KEYS.USERS, users);

export const addUser = (user) => {
  const users = getUsers();
  const newUser = {
    ...user,
    id: 'user_' + Date.now(),
    role: user.role || 'student',
    createdAt: new Date().toISOString()
  };
  users.push(newUser);
  setUsers(users);
  return newUser;
};

export const updateUser = (userId, updates) => {
  const users = getUsers();
  const index = users.findIndex(u => u.id === userId);
  if (index !== -1) {
    users[index] = { ...users[index], ...updates };
    setUsers(users);
    return users[index];
  }
  return null;
};

export const deleteUser = (userId) => {
  const users = getUsers();
  const filtered = users.filter(u => u.id !== userId);
  setUsers(filtered);
  return true;
};

export const findUserByEmail = (email) => {
  const users = getUsers();
  return users.find(u => u.email === email);
};

export const findUserById = (id) => {
  const users = getUsers();
  return users.find(u => u.id === id);
};

// Course management
export const getCourses = () => getFromStorage(STORAGE_KEYS.COURSES) || [];
export const setCourses = (courses) => setToStorage(STORAGE_KEYS.COURSES, courses);

export const addCourse = (course) => {
  const courses = getCourses();
  const newCourse = {
    ...course,
    id: 'course_' + Date.now(),
    students: 0,
    rating: 0,
    createdAt: new Date().toISOString()
  };
  courses.push(newCourse);
  setCourses(courses);
  return newCourse;
};

export const updateCourse = (courseId, updates) => {
  const courses = getCourses();
  const index = courses.findIndex(c => c.id === courseId);
  if (index !== -1) {
    courses[index] = { ...courses[index], ...updates };
    setCourses(courses);
    return courses[index];
  }
  return null;
};

export const deleteCourse = (courseId) => {
  const courses = getCourses();
  const filtered = courses.filter(c => c.id !== courseId);
  setCourses(filtered);
  return true;
};

export const findCourseById = (id) => {
  const courses = getCourses();
  return courses.find(c => c.id === id);
};

// Enrollment management
export const getEnrollments = () => getFromStorage(STORAGE_KEYS.ENROLLMENTS) || [];
export const setEnrollments = (enrollments) => setToStorage(STORAGE_KEYS.ENROLLMENTS, enrollments);

export const enrollStudent = (studentId, courseId) => {
  const enrollments = getEnrollments();
  
  // Check if already enrolled
  const exists = enrollments.find(e => e.studentId === studentId && e.courseId === courseId);
  if (exists) {
    return { success: false, message: 'Talaba allaqachon ushbu kursga yozilgan' };
  }
  
  const newEnrollment = {
    id: 'enroll_' + Date.now(),
    studentId,
    courseId,
    enrolledAt: new Date().toISOString(),
    status: 'active',
    progress: 0
  };
  
  enrollments.push(newEnrollment);
  setEnrollments(enrollments);
  return { success: true, enrollment: newEnrollment };
};

export const getStudentEnrollments = (studentId) => {
  const enrollments = getEnrollments();
  return enrollments.filter(e => e.studentId === studentId);
};

export const getCourseStudents = (courseId) => {
  const enrollments = getEnrollments();
  return enrollments.filter(e => e.courseId === courseId);
};

export const unenrollStudent = (enrollmentId) => {
  const enrollments = getEnrollments();
  const filtered = enrollments.filter(e => e.id !== enrollmentId);
  setEnrollments(filtered);
  return true;
};

// Current user session
export const getCurrentUser = () => getFromStorage(STORAGE_KEYS.CURRENT_USER);
export const setCurrentUser = (user) => setToStorage(STORAGE_KEYS.CURRENT_USER, user);
export const clearCurrentUser = () => localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);

export const isAuthenticated = () => {
  const user = getCurrentUser();
  return user !== null;
};

export const isAdmin = () => {
  const user = getCurrentUser();
  return user && user.role === 'admin';
};

// Students list (for admin)
export const getStudents = () => getFromStorage(STORAGE_KEYS.STUDENTS) || [];
export const setStudents = (students) => setToStorage(STORAGE_KEYS.STUDENTS, students);

export const addStudent = (student) => {
  const students = getStudents();
  const newStudent = {
    ...student,
    id: 'student_' + Date.now(),
    enrolledAt: new Date().toISOString()
  };
  students.push(newStudent);
  setStudents(students);
  return newStudent;
};

export const updateStudent = (studentId, updates) => {
  const students = getStudents();
  const index = students.findIndex(s => s.id === studentId);
  if (index !== -1) {
    students[index] = { ...students[index], ...updates };
    setStudents(students);
    return students[index];
  }
  return null;
};

export const deleteStudent = (studentId) => {
  const students = getStudents();
  const filtered = students.filter(s => s.id !== studentId);
  setStudents(filtered);
  return true;
};

// Teachers management
const TEACHERS_KEY = 'imantech_teachers';

export const getTeachers = () => getFromStorage(TEACHERS_KEY) || [];
export const setTeachers = (teachers) => setToStorage(TEACHERS_KEY, teachers);

export const addTeacher = (teacher) => {
  const teachers = getTeachers();
  const newTeacher = {
    ...teacher,
    id: 'teacher_' + Date.now(),
    createdAt: new Date().toISOString()
  };
  teachers.push(newTeacher);
  setTeachers(teachers);
  return newTeacher;
};

export const updateTeacher = (teacherId, updates) => {
  const teachers = getTeachers();
  const index = teachers.findIndex(t => t.id === teacherId);
  if (index !== -1) {
    teachers[index] = { ...teachers[index], ...updates };
    setTeachers(teachers);
    return teachers[index];
  }
  return null;
};

export const deleteTeacher = (teacherId) => {
  const teachers = getTeachers();
  const filtered = teachers.filter(t => t.id !== teacherId);
  setTeachers(filtered);
  return true;
};

// Groups management
export const getGroups = () => getFromStorage(STORAGE_KEYS.GROUPS) || [];
export const setGroups = (groups) => setToStorage(STORAGE_KEYS.GROUPS, groups);

export const addGroup = (group) => {
  const groups = getGroups();
  const newGroup = {
    ...group,
    id: 'group_' + Date.now(),
    studentIds: group.studentIds || [],
    lessonIds: group.lessonIds || [],
    level: group.level || 'beginner',
    createdAt: new Date().toISOString()
  };
  groups.push(newGroup);
  setGroups(groups);
  return newGroup;
};

export const updateGroup = (groupId, updates) => {
  const groups = getGroups();
  const index = groups.findIndex(g => g.id === groupId);
  if (index !== -1) {
    groups[index] = { ...groups[index], ...updates };
    setGroups(groups);
    return groups[index];
  }
  return null;
};

export const deleteGroup = (groupId) => {
  const groups = getGroups();
  const filtered = groups.filter(g => g.id !== groupId);
  setGroups(filtered);
  return true;
};

export const findGroupById = (id) => {
  const groups = getGroups();
  return groups.find(g => g.id === id);
};

export const addStudentToGroup = (groupId, studentId) => {
  const groups = getGroups();
  const index = groups.findIndex(g => g.id === groupId);
  if (index !== -1) {
    if (!groups[index].studentIds.includes(studentId)) {
      groups[index].studentIds.push(studentId);
      setGroups(groups);
      return true;
    }
  }
  return false;
};

export const removeStudentFromGroup = (groupId, studentId) => {
  const groups = getGroups();
  const index = groups.findIndex(g => g.id === groupId);
  if (index !== -1) {
    groups[index].studentIds = groups[index].studentIds.filter(id => id !== studentId);
    setGroups(groups);
    return true;
  }
  return false;
};

export const getGroupStudents = (groupId) => {
  const group = findGroupById(groupId);
  if (!group) return [];
  const students = getStudents();
  return students.filter(s => group.studentIds.includes(s.id));
};

// Lessons management
export const getLessons = () => getFromStorage(STORAGE_KEYS.LESSONS) || [];
export const setLessons = (lessons) => setToStorage(STORAGE_KEYS.LESSONS, lessons);

export const addLesson = (lesson) => {
  const lessons = getLessons();
  const newLesson = {
    ...lesson,
    id: 'lesson_' + Date.now(),
    createdAt: new Date().toISOString()
  };
  lessons.push(newLesson);
  setLessons(lessons);
  return newLesson;
};

export const updateLesson = (lessonId, updates) => {
  const lessons = getLessons();
  const index = lessons.findIndex(l => l.id === lessonId);
  if (index !== -1) {
    lessons[index] = { ...lessons[index], ...updates };
    setLessons(lessons);
    return lessons[index];
  }
  return null;
};

export const deleteLesson = (lessonId) => {
  const lessons = getLessons();
  const filtered = lessons.filter(l => l.id !== lessonId);
  setLessons(filtered);
  return true;
};

export const findLessonById = (id) => {
  const lessons = getLessons();
  return lessons.find(l => l.id === id);
};

export const addLessonToGroup = (groupId, lessonId) => {
  const groups = getGroups();
  const index = groups.findIndex(g => g.id === groupId);
  if (index !== -1) {
    if (!groups[index].lessonIds.includes(lessonId)) {
      groups[index].lessonIds.push(lessonId);
      setGroups(groups);
      return true;
    }
  }
  return false;
};

export const removeLessonFromGroup = (groupId, lessonId) => {
  const groups = getGroups();
  const index = groups.findIndex(g => g.id === groupId);
  if (index !== -1) {
    groups[index].lessonIds = groups[index].lessonIds.filter(id => id !== lessonId);
    setGroups(groups);
    return true;
  }
  return false;
};

export const getGroupLessons = (groupId) => {
  const group = findGroupById(groupId);
  if (!group) return [];
  const lessons = getLessons();
  return lessons.filter(l => group.lessonIds.includes(l.id));
};
