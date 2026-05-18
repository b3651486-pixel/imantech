    // Mock data for the IT Educational Center
export const coursesData = [
  {
    id: 1,
    title: "Web Dasturlash",
    titleRu: "Веб-программирование",
    titleEn: "Web Development",
    description: "HTML, CSS, JavaScript, React, Node.js texnologiyalari bilan zamonaviy veb-saytlar yaratishni o'rganing. 6 oylik kurs + 3 oy amaliyot.",
    descriptionRu: "Изучите создание современных веб-сайтов с помощью HTML, CSS, JavaScript, React, Node.js. 6-месячный курс + 3 месяца практики.",
    descriptionEn: "Learn to create modern websites with HTML, CSS, JavaScript, React, Node.js. 6-month course + 3 months internship.",
    duration: "6 oy + 3 oy amaliyot",
    durationRu: "6 месяцев + 3 месяца практики",
    durationEn: "6 months + 3 months internship",
    price: 650000,
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop",
    level: "Boshlang'ich",
    levelRu: "Начальный",
    levelEn: "Beginner",
    students: 150,
    rating: 4.8,
    category: "frontend"
  },
  {
    id: 2,
    title: "To'liq Web Dasturlash",
    titleRu: "Полное Веб-программирование",
    titleEn: "Full Stack Web Development",
    description: "Frontend va Backend texnologiyalarini to'liq o'rganing. 9 oylik kurs + 3 oy amaliyot. React, Node.js, PostgreSQL, Docker.",
    descriptionRu: "Полное изучение Frontend и Backend технологий. 9-месячный курс + 3 месяца практики. React, Node.js, PostgreSQL, Docker.",
    descriptionEn: "Complete Frontend and Backend technologies learning. 9-month course + 3 months internship. React, Node.js, PostgreSQL, Docker.",
    duration: "9 oy + 3 oy amaliyot",
    durationRu: "9 месяцев + 3 месяца практики",
    durationEn: "9 months + 3 months internship",
    price: 1000000,
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop",
    level: "O'rta",
    levelRu: "Средний",
    levelEn: "Intermediate",
    students: 120,
    rating: 4.9,
    category: "fullstack"
  }
];

export const teachersData = [
  {
    id: 1,
    name: "Azizbek Rahimov",
    position: "Senior Frontend Developer",
    positionRu: "Старший разработчик Frontend",
    positionEn: "Senior Frontend Developer",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    experience: "8 yil",
    experienceRu: "8 лет",
    experienceEn: "8 years",
    courses: ["Web Dasturlash", "React Advanced"]
  },
  {
    id: 2,
    name: "Malika Karimova",
    position: "UX/UI Designer",
    positionRu: "Дизайнер UX/UI",
    positionEn: "UX/UI Designer",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop&crop=face",
    experience: "5 yil",
    experienceRu: "5 лет",
    experienceEn: "5 years",
    courses: ["Grafik Dizayn", "Figma Mastery"]
  },
  {
    id: 3,
    name: "Javohir Aliyev",
    position: "Python Developer",
    positionRu: "Разработчик Python",
    positionEn: "Python Developer",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop&crop=face",
    experience: "6 yil",
    experienceRu: "6 лет",
    experienceEn: "6 years",
    courses: ["Python Dasturlash", "Data Science"]
  },
  {
    id: 4,
    name: "Dilnoza Saidova",
    position: "Digital Marketing Specialist",
    positionRu: "Специалист по цифровому маркетингу",
    positionEn: "Digital Marketing Specialist",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop&crop=face",
    experience: "4 yil",
    experienceRu: "4 года",
    experienceEn: "4 years",
    courses: ["SMM", "Targeted Advertising"]
  }
];

export const reviewsData = [
  {
    id: 1,
    studentName: "Sardor Abdullayev",
    course: "Web Dasturlash",
    courseRu: "Веб-программирование",
    courseEn: "Web Development",
    rating: 5,
    comment: "ImanTech'da o'qish juda yoqimli tajriba bo'ldi. O'qituvchilar professional va har bir mavzuni chuqur tushuntirishadi. Hozirda o'z loyihalarim ustida ishlamoqdaman.",
    commentRu: "Обучение в ImanTech было приятным опытом. Преподаватели профессиональны и глубоко объясняют каждый предмет. Сейчас я работаю над своими проектами.",
    commentEn: "Studying at ImanTech was a pleasant experience. The instructors are professional and explain every topic in depth. Currently, I'm working on my own projects.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 2,
    studentName: "Nargiza Tursunova",
    course: "Grafik Dizayn",
    courseRu: "Графический дизайн",
    courseEn: "Graphic Design",
    rating: 5,
    comment: "Dizayn kursini tamomlab, hozirda freelance sifatida ishlayapman. Olgan bilimlarim amaliyotda juda qo'l keldi. Tavsiya qilaman!",
    commentRu: "После завершения курса дизайна я теперь работаю фрилансером. Полученные знания очень пригодились мне в практике. Рекомендую!",
    commentEn: "After completing the design course, I now work as a freelancer. The knowledge I gained has been very useful in practice. I recommend it!",
    avatar: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=100&h=100&fit=crop&crop=face"
  },
  {
    id: 3,
    studentName: "Bobur Malikov",
    course: "Python Dasturlash",
    courseRu: "Программирование на Python",
    courseEn: "Python Programming",
    rating: 4,
    comment: "Python kursini boshlaganimda hech qanday tajribam yo'q edi. Hozir esa o'z backend loyihalarimni yaratmoqdaman. Rahmat ImanTech!",
    commentRu: "Когда я начал курс Python, у меня не было никакого опыта. Теперь я создаю свои серверные проекты. Спасибо ImanTech!",
    commentEn: "When I started the Python course, I had no experience. Now I'm creating my own backend projects. Thank you ImanTech!",
    avatar: "https://images.unsplash.com/photo-1552066344-2464c1c37e51?w=100&h=100&fit=crop&crop=face"
  }
];

export const statsData = [
  { label: "O'quvchilar", value: "2500+", icon: "users" },
  { label: "Kurslar", value: "15+", icon: "book" },
  { label: "O'qituvchilar", value: "25+", icon: "teacher" },
  { label: "Tugatganlar", value: "1800+", icon: "certificate" }
];

export const featuresData = [
  {
    id: 1,
    title: "Amaliyotga yo'naltirilgan",
    titleRu: "Практико-ориентированность",
    titleEn: "Practice-Oriented",
    description: "Har bir kurs amaliy loyihalar bilan birga olib boriladi",
    descriptionRu: "Каждый курс сопровождается практическими проектами",
    descriptionEn: "Each course is accompanied by practical projects",
    icon: "practice"
  },
  {
    id: 2,
    title: "Professional o'qituvchilar",
    titleRu: "Профессиональные преподаватели",
    titleEn: "Professional Instructors",
    description: "Sohadagi tajribali mutaxassislardan ta'lim oling",
    descriptionRu: "Обучайтесь у опытных специалистов в своей области",
    descriptionEn: "Learn from experienced specialists in their field",
    icon: "professionals"
  },
  {
    id: 3,
    title: "Zamonaviy dasturlar",
    titleRu: "Современные программы",
    titleEn: "Modern Programs",
    description: "Eng so'nggi texnologiyalar va trendlar asosida tuzilgan dasturlar",
    descriptionRu: "Программы, составленные на основе новейших технологий и трендов",
    descriptionEn: "Programs based on the latest technologies and trends",
    icon: "modern"
  },
  {
    id: 4,
    title: "Sertifikat",
    titleRu: "Сертификат",
    titleEn: "Certificate",
    description: "Kursni muvaffaqiyatli tugatgandan so'ng sertifikat oling",
    descriptionRu: "Получите сертификат после успешного завершения курса",
    descriptionEn: "Get a certificate upon successful course completion",
    icon: "certificate"
  },
  {
    id: 5,
    title: "Ishga joylashish",
    titleRu: "Трудоустройство",
    titleEn: "Job Placement",
    description: "Bitiruvchilarni ish bilan ta'minlashda yordam beramiz",
    descriptionRu: "Помогаем выпускникам с трудоустройством",
    descriptionEn: "We help graduates with job placement",
    icon: "job"
  },
  {
    id: 6,
    title: "24/7 Qo'llab-quvvatlash",
    titleRu: "Поддержка 24/7",
    titleEn: "24/7 Support",
    description: "Har qanday savol bilan murojaat qilishingiz mumkin",
    descriptionRu: "Вы можете обратиться с любым вопросом",
    descriptionEn: "You can reach out with any question",
    icon: "support"
  }
];

// Default admin credentials
export const defaultAdmin = {
  email: "admin@imantech.uz",
  password: "admin123",
  name: "Admin",
  role: "admin"
};

// Generate unique IDs
export const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

// Format price
export const formatPrice = (price) => {
  return new Intl.NumberFormat('uz-UZ', {
    style: 'currency',
    currency: 'UZS',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
};

// Format date
export const formatDate = (date) => {
  return new Intl.DateTimeFormat('uz-UZ', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(new Date(date));
};

// Get language-specific course title
export const getCourseTitleByLanguage = (course, language = 'uz') => {
  if (language === 'ru') return course.titleRu || course.title;
  if (language === 'en') return course.titleEn || course.title;
  return course.title;
};

// Get language-specific course description
export const getCourseDescriptionByLanguage = (course, language = 'uz') => {
  if (language === 'ru') return course.descriptionRu || course.description;
  if (language === 'en') return course.descriptionEn || course.description;
  return course.description;
};

// Get language-specific course duration
export const getCourseDurationByLanguage = (course, language = 'uz') => {
  if (language === 'ru') return course.durationRu || course.duration;
  if (language === 'en') return course.durationEn || course.duration;
  return course.duration;
};

// Get language-specific course level
export const getCourseLevelByLanguage = (course, language = 'uz') => {
  if (language === 'ru') return course.levelRu || course.level;
  if (language === 'en') return course.levelEn || course.level;
  return course.level;
};