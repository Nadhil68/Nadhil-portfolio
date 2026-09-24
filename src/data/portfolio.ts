export interface Project {
  id: string;
  number: string;
  title: string;
  tagline: string;
  subtitle?: string;
  period: string;
  role: string;
  stack: string[];
  description: string;
  keyContributions: string[];
  techDetails: {
    frontend?: string;
    backend?: string;
    database?: string;
    aiOrSpecial?: string;
  };
  imagePath: string;
  accentColor: string;
  githubUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  skillsDocumented: string[];
  responsibilities: {
    title: string;
    desc: string;
  }[];
}

export interface SkillNode {
  name: string;
  category: 'core' | 'frontend' | 'backend' | 'database' | 'tool';
  relevance: string;
}

export interface EducationItem {
  institution: string;
  location: string;
  degree: string;
  period: string;
  status: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    name: 'NADHIL R',
    headline: 'COMPUTER SCIENCE ENGINEER & FULL-STACK DEVELOPER',
    roleTag: 'COMPUTER SCIENCE ENGINEERING',
    specialtyTag: 'FULL-STACK DEVELOPMENT',
    location: 'BASED IN INDIA',
    phone: '+91 7812844176',
    email: 'nadhilnadhil68@gmail.com',
    linkedin: 'https://www.linkedin.com/in/nadhilnadhil68',
    github: 'https://github.com/Nadhil68',
    shortBio:
      'Computer Science Engineering student at M. Kumarasamy College of Engineering passionate about Python, SQL, web development, and modern full-stack architectures. Focused on creating responsive, efficient, and user-centric digital applications.',
  },
  
  skills: [
    { name: 'Python', category: 'core', relevance: 'Backend Logic & AI Processing' },
    { name: 'SQL', category: 'database', relevance: 'Data Modeling & Querying' },
    { name: 'JavaScript', category: 'core', relevance: 'Interactive Web Systems' },
    { name: 'TypeScript', category: 'core', relevance: 'Type-Safe Software Design' },
    { name: 'React', category: 'frontend', relevance: 'Component Architectures & UI' },
    { name: 'Node.js', category: 'backend', relevance: 'Asynchronous Server Runtimes' },
    { name: 'Express.js', category: 'backend', relevance: 'RESTful API Engineering' },
    { name: 'MySQL', category: 'database', relevance: 'Relational Database Management' },
    { name: 'PHP', category: 'backend', relevance: 'Server-Side Web Processing' },
    { name: 'HTML5', category: 'frontend', relevance: 'Semantic Web Structure' },
    { name: 'CSS3', category: 'frontend', relevance: 'Responsive Layouts & Styling' },
    { name: 'Chart.js', category: 'frontend', relevance: 'Dynamic Data Visualizations' },
    { name: 'GitHub', category: 'tool', relevance: 'Version Control & Team Workflows' },
    { name: 'VS Code', category: 'tool', relevance: 'Primary Development Environment' },
    { name: 'MySQL Workbench', category: 'tool', relevance: 'Database Schema Modeling' },
    { name: 'Eclipse', category: 'tool', relevance: 'Software IDE & Debugging' },
    { name: 'Android Studio', category: 'tool', relevance: 'Mobile Development Tooling' },
  ] as SkillNode[],

  experience: {
    role: 'FRONT-END DEVELOPER INTERN',
    company: 'ALLY TECH',
    location: 'Salem',
    period: 'June 15, 2026 — June 30, 2026',
    summary:
      'Worked as a Front-End Developer Intern developing a Responsive Task Management System with structured CRUD workflows, responsive UI design, backend API integrations, and collaborative version control.',
    responsibilities: [
      {
        title: 'Responsive Task Management System',
        desc: 'Engineered a multi-device task management interface utilizing semantic HTML5 and adaptive CSS3 styling for seamless mobile and desktop usability.',
      },
      {
        title: 'Interactive Client-Side Workflows',
        desc: 'Implemented dynamic task lifecycle management in JavaScript, delivering responsive state handling without full page refreshes.',
      },
      {
        title: 'CRUD Operations & Form Validation',
        desc: 'Built client-side data validation routines and complete Create, Read, Update, and Delete actions ensuring data consistency.',
      },
      {
        title: 'Backend API Integration',
        desc: 'Connected front-end user interfaces to backend REST endpoints for asynchronous task synchronization.',
      },
      {
        title: 'Version Control & Quality Testing',
        desc: 'Collaborated via Git and GitHub workflows; performed functional cross-browser testing to guarantee interface reliability.',
      },
    ],
    skillsDocumented: [
      'Responsive Task Management System',
      'HTML5',
      'CSS3',
      'JavaScript',
      'CRUD Operations',
      'Form Validation',
      'Backend API Integration',
      'Git & GitHub',
      'Interface Testing',
    ],
  } as ExperienceItem,

  projects: [
    {
      id: 'foods66',
      number: '01',
      title: 'FOODS66',
      tagline: 'PERSONALIZED FOOD RECOMMENDATION',
      period: 'MAR 2025 — JUL 2025',
      role: 'FULL-STACK DEVELOPER',
      stack: ['Python', 'React', 'TypeScript', 'Node.js', 'Express.js', 'MySQL', 'Gemini AI'],
      description:
        'AI-driven healthy food recommendations focused on personalized user engagement, combining tailored dietary preferences with intelligent algorithmic matching.',
      keyContributions: [
        'Architected a full-stack recommendation pipeline connecting a React + TypeScript frontend to Node.js / Express services.',
        'Integrated Gemini AI with Python analytical routines to generate context-aware nutritional suggestions.',
        'Engineered relational MySQL database schemas for secure dietary profile storage, history logging, and item tagging.',
        'Designed an interactive user experience enabling real-time feedback loops and dietary requirement filtering.',
      ],
      techDetails: {
        frontend: 'React with TypeScript for a responsive, interactive UI',
        backend: 'Node.js & Express.js REST APIs with Python processing scripts',
        database: 'MySQL for relational user profile and meal taxonomy storage',
        aiOrSpecial: 'Gemini AI for intelligent contextual nutrition recommendations',
      },
      imagePath: '/src/assets/images/project_foods66_ai_1790268556612.jpg',
      accentColor: '#10b981', // emerald accent
      githubUrl: 'https://github.com/Nadhil68/Foods66-Online-Foods-Ordering-System-',
    },
    {
      id: 'expense-tracker',
      number: '02',
      title: 'PERSONAL EXPENSE TRACKER',
      tagline: 'FINANCIAL MANAGEMENT WEB APPLICATION',
      period: 'OCT 2024 — JAN 2025',
      role: 'FRONT-END DEVELOPER',
      stack: ['PHP', 'MySQL', 'JavaScript', 'Chart.js'],
      description:
        'Dynamic expense tracking web application designed to automate financial management and improve budgeting accuracy through clear visual telemetry.',
      keyContributions: [
        'Developed interactive analytics and financial visualization dashboards powered by Chart.js.',
        'Designed asynchronous client-side expense entry workflows using vanilla JavaScript.',
        'Integrated with PHP backend modules for secure transaction processing and balance calculations.',
        'Structured relational MySQL databases for efficient expense categorization and historical reporting.',
      ],
      techDetails: {
        frontend: 'Vanilla JavaScript and Chart.js for interactive analytics charts',
        backend: 'PHP server-side scripting for transaction calculation and validation',
        database: 'MySQL for transaction records and category indexing',
      },
      imagePath: '/src/assets/images/project_expense_tracker_1790268573838.jpg',
      accentColor: '#f59e0b', // amber accent
      githubUrl: 'https://github.com/Nadhil68/Expense-Tracker',
    },
    {
      id: 'electrical-shop',
      number: '03',
      title: 'ELECTRICAL SHOP',
      tagline: 'FULL-STACK E-COMMERCE',
      period: '2025',
      role: 'FULL-STACK DEVELOPER',
      stack: [
        'React',
        'Vite',
        'Node.js',
        'Express.js',
        'MongoDB',
        'Mongoose',
        'Tailwind CSS',
        'Framer Motion',
      ],
      description:
        'A full-stack MERN web application for managing an electrical retail business, allowing customers to browse products, manage carts, place orders, and supporting product, customer, order, billing, coupon, and admin operations.',
      keyContributions: [
        'Built full-stack product and catalog management with real-time stock indicators, category filtering, and electrical component search.',
        'Engineered customer authentication, dynamic cart management, and seamless order checkout workflows.',
        'Implemented administrative operations including coupon management, billing generation, inquiry handling, and inventory updates.',
        'Structured scalable MongoDB and Mongoose schemas for products, customers, orders, and transaction ledgers.',
      ],
      techDetails: {
        frontend: 'React with Vite, Tailwind CSS, and Framer Motion for responsive catalog navigation and cart interactions',
        backend: 'Node.js & Express.js REST APIs for inventory, checkout, coupons, and administrative controls',
        database: 'MongoDB with Mongoose for document modeling, customer data, and order history',
      },
      imagePath: '',
      accentColor: '#38bdf8', // electric cyan / blue
      githubUrl: 'https://github.com/Nadhil68/Electrical-Shop',
    },
    {
      id: 'disease-surveillance',
      number: '04',
      title: 'DISEASE SURVEILLANCE SYSTEM',
      subtitle: 'SOCIAL MEDIA MINING',
      tagline: 'DATA ANALYSIS / MACHINE LEARNING',
      period: '2025',
      role: 'DATA & ML ENGINEER',
      stack: [
        'Python',
        'Data Mining',
        'Text Analysis',
        'Social Media Data Processing',
        'Machine Learning',
        'Database Management',
        'Data Visualization',
      ],
      description:
        'A data-driven application designed to monitor and analyze social media content to identify early indications of disease outbreaks, using text mining and data analysis techniques to understand public health trends.',
      keyContributions: [
        'Designed social media monitoring pipelines to ingest and preprocess unstructured public communication feeds.',
        'Developed text mining and NLP tokenization algorithms to extract symptom keywords, frequency shifts, and clusters.',
        'Implemented machine learning models and anomaly detection routines for early outbreak signal identification.',
        'Created interactive data visualization dashboards mapping trend clusters, confidence levels, and analytical metrics (demo data).',
      ],
      techDetails: {
        frontend: 'Data visualization modules for spatial clustering, trend graphs, and early signal metrics',
        backend: 'Python data processing pipeline with text mining and statistical machine learning',
        database: 'Database management layer for high-throughput social post indexing and trend logs',
        aiOrSpecial: 'NLP text preprocessing, keyword clustering, and anomaly detection algorithms',
      },
      imagePath: '',
      accentColor: '#a855f7', // purple / violet analytical
      githubUrl: 'https://github.com/Nadhil68/Disease-Surveillance-System-Using-Social-Media-Mining',
    },
    {
      id: 'secure-camera',
      number: '05',
      title: 'SECURE CAMERA',
      subtitle: 'DIGITAL MEDIA PROTECTION',
      tagline: 'FLASK / MEDIA SECURITY',
      period: '2024 — 2025',
      role: 'BACKEND & SECURITY DEVELOPER',
      stack: ['Flask'],
      description:
        'A digital media protection system using Flask with watermark verification and secure gallery management.',
      keyContributions: [
        'Engineered digital media protection services powered by Flask with cryptographic watermark verification.',
        'Built secure gallery management enabling authenticated media viewing, tamper detection, and access controls.',
        'Integrated invisible and visible watermark validation workflows to authenticate capture origin and prevent unauthorized copying.',
        'Designed lightweight backend endpoints for media upload, verification status auditing, and secure image retrieval.',
      ],
      techDetails: {
        backend: 'Flask microframework powering secure media endpoints and verification routines',
        aiOrSpecial: 'Digital watermark verification and tamper-proof gallery management protocols',
      },
      imagePath: '',
      accentColor: '#06b6d4', // cyan / teal security
      githubUrl: 'https://github.com/Nadhil68/secure-Flask-based-camera',
    },
  ] as Project[],

  achievements: [
    {
      metric: '250+',
      label: 'HACKERRANK PROBLEMS',
      detail: 'Demonstrated algorithmic problem solving, data structures, and Python/SQL challenges.',
    },
    {
      metric: '100+',
      label: 'CODECHEF PROBLEMS',
      detail: 'Consistent competitive programming practice covering algorithmic efficiency and logic.',
    },
    {
      metric: 'ACTIVE',
      label: 'HACKATHONS & CONTESTS',
      detail: 'Active participation in technical events, coding contests, and collaborative hackathons.',
    },
  ],

  education: [
    {
      institution: 'M. KUMARASAMY COLLEGE OF ENGINEERING',
      location: 'Karur, Tamil Nadu',
      degree: 'B.E. COMPUTER SCIENCE AND ENGINEERING',
      period: 'AUG 2023 — PURSUING',
      status: 'Current Degree',
    },
    {
      institution: 'S.E.T VIDHYADEVI HIGHER SECONDARY SCHOOL',
      location: 'Thanjavur, Tamil Nadu',
      degree: 'HIGHER SECONDARY EDUCATION',
      period: 'APR 2022',
      status: 'Completed',
    },
  ] as EducationItem[],
};
