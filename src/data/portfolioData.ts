export interface ProjectLink {
  label: string;
  url: string;
  variant: 'primary' | 'secondary' | 'outline';
}

export interface ProjectItem {
  id: string;
  number: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  poster?: string;
  features: string[];
  technologies: string[];
  links: ProjectLink[];
  featured?: boolean;
}

export interface SkillCategory {
  id: string;
  number: string;
  title: string;
  caption: string;
  skills: string[];
}

export interface CertificateItem {
  id: string;
  title: string;
  organization: string;
  duration: string;
  credentialLabel: string;
  credentialValue: string;
  highlights?: string[];
  image: string;
  pdf: string;
}

export const PROFILE = {
  name: 'DEEPAK S',
  displayName: 'Deepak S',
  roleEyebrow: 'Aspiring Java Full Stack Developer',
  heroLeft: 'JAVA FULL STACK',
  heroRight: 'DEVELOPER',
  secondaryPositioning:
    'Computer Science Engineering Student | Full Stack Developer | AI & Software Development Enthusiast',
  heroIntro:
    'Computer Science Engineering student passionate about building reliable Java, Spring Boot, REST API, MySQL, and AI-powered web applications.',
  location: 'Coimbatore, Tamil Nadu, India',
  email: 'kmsenthildeepak@gmail.com',
  linkedin: 'https://www.linkedin.com/in/deepak2318/',
  github: 'https://github.com/kmsenthildeepak',
  existingPortfolio: 'https://kmsenthildeepak.github.io/deepak-portfolio-website/',
  resumePdf: '/documents/resume.pdf',
  photos: {
    outdoor: '/images/deepak-outdoor.jpg',
    suit: '/images/deepak-suit.jpg',
  },
};

export const ABOUT_CONTENT = {
  heading: 'ABOUT ME',
  paragraphs: [
    'I am Deepak S, a Computer Science and Engineering student passionate about developing practical software solutions and modern web applications.',
    'My primary interest is Java Full Stack Development, including Java, Spring Boot, REST APIs, MySQL and frontend technologies.',
    'I also explore Python, Artificial Intelligence, Machine Learning and application development through practical projects.',
  ],
  highlights: [
    { value: '2024–2028', label: 'B.E. Computer Science & Engineering' },
    { value: '7.60', label: 'Current CGPA at KPR Institute' },
    { value: '02', label: 'Completed Industry Internships' },
  ],
};

export const EXPERIENCE_ITEMS = [
  {
    id: 'edufyi',
    organization: 'EDUFYI TECH SOLUTIONS',
    role: 'Data Science Intern',
    duration: '1 July 2026 – 1 September 2026',
    badge: 'Primary Internship',
    description:
      'Successfully completed a Data Science internship with practical exposure to software and data science projects. Developed and deployed an AI Resume Screening System to compare candidate resumes against job descriptions.',
    tags: ['Python', 'NLP', 'TF-IDF', 'Cosine Similarity', 'FastAPI', 'Streamlit'],
  },
  {
    id: 'appin',
    organization: 'Appin Technology, Coimbatore',
    role: 'Java Full Stack Development Intern',
    duration: '04 June 2026 – 04 July 2026',
    badge: 'Full Stack Training',
    description:
      'Completed hands-on Java Full Stack Development internship training, building a Student Management System with REST APIs, database integration, and responsive web interfaces.',
    tags: ['Java', 'Spring Boot', 'MySQL', 'REST APIs', 'Frontend'],
  },
];

export const EDUCATION_INFO = {
  institution: 'KPR Institute of Engineering and Technology',
  degree: 'Bachelor of Engineering',
  department: 'Computer Science and Engineering',
  duration: '2024–2028',
  cgpa: '7.60',
  location: 'Coimbatore, Tamil Nadu, India',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ai-resume-screening',
    number: '01',
    category: 'AI & Full Stack Flagship',
    title: 'AI RESUME SCREENING SYSTEM',
    subtitle: 'NLP Candidate Matching & Screening Platform',
    description:
      'An AI-assisted resume screening and candidate matching application that compares candidate resumes against job descriptions using NLP, TF-IDF and Cosine Similarity.',
    poster: '/projects/ai-resume-poster.jpg',
    featured: true,
    features: [
      'Resume parsing',
      'Job description analysis',
      'Candidate matching and ranking',
      'Skill extraction',
      'Screening dashboard',
      'Candidate review',
      'CSV export',
    ],
    technologies: [
      'Python',
      'Streamlit',
      'React',
      'TypeScript',
      'FastAPI',
      'NLP',
      'TF-IDF',
      'Cosine Similarity',
    ],
    links: [
      {
        label: 'Live Website',
        url: 'https://ai-resume-screening-system-nu.vercel.app/',
        variant: 'primary',
      },
      {
        label: 'Live Application',
        url: 'https://ai-resume-screening-systems.streamlit.app/',
        variant: 'secondary',
      },
      {
        label: 'GitHub Repository',
        url: 'https://github.com/kmsenthildeepak/AI-Resume-Screening-System',
        variant: 'outline',
      },
    ],
  },
  {
    id: 'farmconnect',
    number: '02',
    category: 'Android & Spring Boot Marketplace',
    title: 'FARMCONNECT',
    subtitle: 'Farmer-to-Customer Direct Marketplace',
    description:
      'A farmer-to-customer marketplace Android application developed with my team to connect farmers directly with customers.',
    poster: '/projects/farmconnect-poster.jpg',
    features: [
      'Customer, Farmer and Admin roles',
      'Product listing and management',
      'Shopping cart and checkout',
      'Order management and tracking',
      'Customer reviews',
      'JWT authentication and authorization',
      'Cloudinary image storage',
      'Spring Boot backend',
    ],
    technologies: [
      'Java',
      'XML',
      'Spring Boot',
      'REST APIs',
      'MySQL',
      'JWT',
      'Cloudinary',
      'Docker',
    ],
    links: [
      {
        label: 'Android Release v1.0.0',
        url: 'https://github.com/kmsenthildeepak/farmconnect-android/releases/tag/v1.0.0',
        variant: 'primary',
      },
      {
        label: 'Android Repository',
        url: 'https://github.com/kmsenthildeepak/farmconnect-android',
        variant: 'secondary',
      },
      {
        label: 'Backend Repository',
        url: 'https://github.com/kmsenthildeepak/farmconnect-backend',
        variant: 'outline',
      },
    ],
  },
  {
    id: 'student-management',
    number: '03',
    category: 'Java Full Stack Web App',
    title: 'STUDENT MANAGEMENT SYSTEM',
    subtitle: 'Academic Records & REST API Platform',
    description:
      'A full-stack application for managing student records through a responsive web interface and REST APIs.',
    poster: '/projects/student-management-poster.jpg',
    features: [
      'Responsive student records management interface',
      'Spring Boot RESTful API architecture',
      'Relational persistence with MySQL',
      'Clean CRUD operations and structured validation',
    ],
    technologies: ['Java', 'Spring Boot', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Bootstrap'],
    links: [
      {
        label: 'GitHub Repository',
        url: 'https://github.com/kmsenthildeepak/student-management-system',
        variant: 'primary',
      },
    ],
  },
  {
    id: 'karmalearn',
    number: '04',
    category: 'Full Stack & AI Platform',
    title: 'KARMALEARN',
    subtitle: 'React • Spring Boot • FastAPI • TiDB',
    description:
      'Full-stack and AI-powered learning platform connecting a React frontend with a Spring Boot backend, FastAPI AI service, and TiDB database.',
    poster: '/projects/karmalearn-poster.jpg',
    features: [],
    technologies: ['React', 'Spring Boot', 'FastAPI', 'TiDB'],
    links: [
      {
        label: 'Live Frontend',
        url: 'https://karma-learn.vercel.app/',
        variant: 'primary',
      },
      {
        label: 'GitHub Repository',
        url: 'https://github.com/kmsenthildeepak/KarmaLearn',
        variant: 'secondary',
      },
      {
        label: 'Backend Service',
        url: 'https://karmalearn-1.onrender.com',
        variant: 'outline',
      },
      {
        label: 'AI Service',
        url: 'https://karmalearn.onrender.com',
        variant: 'outline',
      },
    ],
  },
  {
    id: 'flutter-reminder-app',
    number: '05',
    category: 'Mobile Application',
    title: 'FLUTTER REMINDER APP',
    subtitle: 'Built with Flutter',
    description: 'A mobile reminder application developed using Flutter.',
    poster: '/projects/flutter-reminder-poster.jpg',
    features: [],
    technologies: ['Flutter'],
    links: [],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    number: '01',
    title: 'PROGRAMMING',
    caption: 'Core languages for backend logic, scripting, and interactive web UI.',
    skills: ['Java', 'Python', 'JavaScript'],
  },
  {
    id: 'backend',
    number: '02',
    title: 'BACKEND',
    caption: 'Scalable server-side architectures, REST endpoints, and API services.',
    skills: ['Spring Boot', 'REST APIs', 'JDBC', 'FastAPI'],
  },
  {
    id: 'frontend',
    number: '03',
    title: 'FRONTEND',
    caption: 'Responsive interfaces, modern component architecture, and styling.',
    skills: ['HTML', 'CSS', 'JavaScript', 'React'],
  },
  {
    id: 'database',
    number: '04',
    title: 'DATABASE',
    caption: 'Relational schema design, querying, and transaction integrity.',
    skills: ['MySQL'],
  },
  {
    id: 'ai-ds',
    number: '05',
    title: 'AI AND DATA SCIENCE',
    caption: 'Text similarity modeling, NLP pipelines, and interactive ML apps.',
    skills: ['Machine Learning', 'Natural Language Processing', 'TF-IDF', 'Streamlit'],
  },
  {
    id: 'tools',
    number: '06',
    title: 'TOOLS',
    caption: 'Version control, API verification, mobile tooling, and containers.',
    skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Android Studio', 'Docker'],
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: 'appin-cert',
    title: 'Java Full Stack Development Internship',
    organization: 'Appin Technology, Coimbatore',
    duration: '04 June 2026 – 04 July 2026',
    credentialLabel: 'Certificate ID',
    credentialValue: '6a50ba54c3c3acd36dfebc10',
    image: '/certificates/cert-appin.png',
    pdf: '/documents/cert-appin.pdf',
  },
  {
    id: 'edufyi-cert',
    title: 'Data Science Internship',
    organization: 'EDUFYI TECH SOLUTIONS',
    duration: '01 July 2026 – 01 September 2026',
    credentialLabel: 'Certificate ID',
    credentialValue: 'ETS15502',
    image: '/certificates/cert-edufyi.png',
    pdf: '/documents/cert-edufyi.pdf',
  },
  {
    id: 'nptel-cert',
    title: 'Digital Transformation and Technological Innovation',
    organization: 'NPTEL / IIT Roorkee',
    duration: '12 weeks',
    credentialLabel: 'Achievement',
    credentialValue: '70% • ELITE • 4 Credits',
    highlights: ['Score: 70%', 'Grade: ELITE', 'Duration: 12 weeks', 'Recommended credits: 4'],
    image: '/certificates/cert-nptel.png',
    pdf: '/documents/cert-nptel.pdf',
  },
];
