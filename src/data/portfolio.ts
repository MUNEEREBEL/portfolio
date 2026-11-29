export interface BackgroundItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  image?: string;
  stack: string[];
  summary: string;
  highlights: string[];
  primaryUrl?: string;
  primaryLabel?: string;
}

export interface InterviewQA {
  id: string;
  number: string;
  question: string;
  answer: string[];
}

export const PROFILE = {
  name: 'Abdul Samad Shaik',
  role: 'Software Developer · Full Stack MERN Development',
  shortHeadline:
    'A Full Stack Developer passionate about building real-time web applications.',
  shortSubline:
    'I think in solutions, build with the MERN stack, and ship products people use.',
  phone: '+91 9398736463',
  whatsappUrl: 'https://wa.me/919398736463',
  email: 'shaikabdulsamad832@gmail.com',
  resumePath: './samad.pdf',
  resumeDownloadName: 'Abdul_Samad_Shaik_Resume.pdf',
  linkedinUrl: 'https://www.linkedin.com/in/shaik-abdul-samad-b07554427',
};

export const ABOUT_PARAGRAPHS = [
  "I'm Abdul Samad Shaik, an Electronics and Communication Engineering student and Full Stack Web Developer with hands-on experience building end-to-end MERN stack applications, REST APIs, and embedded systems.",
  'I enjoy taking complex real-world workflows—from cab booking and OTP-verified real-time ride tracking to full-featured e-commerce platforms with admin inventory dashboards—and turning them into clean, responsive web applications.',
  'Across my projects and certifications in Full Stack Development (Smart Bridge), Data Analytics (Deloitte), and IoT (NPTEL), I focus on writing reliable code, designing intuitive user interfaces, and learning fast through hands-on building.',
  'Outside of code, I actively play Cricket and Volleyball, which has shaped how I collaborate, communicate, and take ownership in team environments.',
];

export const ABOUT_CLOSING =
  'Strong problem-solving, clean full-stack execution, and a fast-learning mindset.';

export const CORE_STACK = [
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'Python',
  'C',
  'HTML',
  'JWT Authentication',
  'OTP Verification',
  'REST APIs',
  'Embedded Systems',
  'Git',
  'VS Code',
  'MATLAB',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aura-drive',
    title: 'Aura Drive',
    subtitle: 'Full Stack MERN Cab Booking Platform',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'OTP Verification', 'Interactive Maps'],
    summary:
      'A full-stack cab booking platform built with React.js, Node.js, Express.js, and MongoDB supporting complete rider and driver workflows.',
    highlights: [
      'Implemented booking management, OTP-based ride verification, real-time ride tracking, interactive maps, driver management, and online payment flows.',
      'Designed a responsive user interface supporting vehicle selection, pickup and drop locations, and live booking operations.',
    ],
    primaryUrl: 'https://aura-drive-woad.vercel.app',
    primaryLabel: 'Live App',
  },
  {
    id: 'shopsphere',
    title: 'ShopSphere',
    subtitle: 'Full Stack E-Commerce Website',
    stack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT Authentication', 'REST APIs'],
    summary:
      'A MERN-based e-commerce application with user authentication, product browsing, shopping cart, wishlist, and order management.',
    highlights: [
      'Built an admin dashboard for product and inventory management using React.js, Node.js, Express.js, and MongoDB.',
      'Integrated JWT authentication for secure user and administrator access across all routes.',
    ],
  },
];

export const BACKGROUND_ITEMS: BackgroundItem[] = [
  {
    id: 'smart-bridge',
    role: 'Full Stack Web Development (MERN)',
    organization: 'Smart Bridge Certification',
    period: 'Certification',
    highlights: [
      'Developed end-to-end web applications using MongoDB, Express.js, React.js, and Node.js.',
      'Built REST APIs, authentication flows, and responsive frontend interfaces.',
    ],
    stack: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
  },
  {
    id: 'deloitte',
    role: 'Data Analytics Virtual Job Simulation',
    organization: 'Deloitte',
    period: 'Certification',
    highlights: [
      'Completed practical tasks in data analysis, data visualization, and business reporting.',
    ],
    stack: ['Data Analytics', 'Visualization', 'Reporting'],
  },
  {
    id: 'nptel-iot',
    role: 'Introduction to Internet of Things',
    organization: 'NPTEL',
    period: 'Certification',
    highlights: [
      'Studied sensors, actuators, IoT architecture, networking, cloud and fog computing, and smart systems.',
    ],
    stack: ['IoT', 'Embedded Systems', 'Networking'],
  },
  {
    id: 'vignans-lara',
    role: 'B.Tech in Electronics and Communication Engineering',
    organization: "Vignan's Lara Institute of Technology and Science, Guntur",
    period: '2023 – 2027',
    highlights: [
      'Combining core embedded systems, digital circuits, and communication protocols with modern full-stack software engineering.',
    ],
    stack: ['Python', 'C', 'Embedded Systems', 'MATLAB'],
  },
];

export const INTERVIEW_QAS: InterviewQA[] = [
  {
    id: 'hire',
    number: '01',
    question: 'Why should we hire you?',
    answer: [
      'I bring hands-on full-stack MERN experience, strong problem-solving skills, and the ability to learn new technologies quickly.',
      'I have built complete applications involving real-time ride tracking, OTP verification, JWT authentication, and admin dashboards—and I take full ownership of turning requirements into working products.',
    ],
  },
  {
    id: 'strengths',
    number: '02',
    question: 'What are your greatest strengths?',
    answer: [
      'Full-Stack Execution: Building both responsive React interfaces and Node.js / Express.js / MongoDB backends.',
      'Team Collaboration & Leadership: Developed through active participation in team sports like Cricket and Volleyball alongside collaborative engineering projects.',
      'Adaptability: Comfortable bridging hardware/ECE fundamentals with modern web software.',
    ],
  },
  {
    id: 'projects-love',
    number: '03',
    question: 'What kind of projects do you enjoy building?',
    answer: [
      'Real-time applications and full-stack platforms where maps, authentication, live tracking, and clean user experiences come together—like Aura Drive and ShopSphere.',
    ],
  },
  {
    id: 'goals',
    number: '04',
    question: 'What are your career goals?',
    answer: [
      'To grow as a strong Software / Full Stack Engineer contributing to production-scale systems, deepening my system design skills, and building reliable products that make everyday tasks simpler.',
    ],
  },
];
