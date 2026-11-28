export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  highlights: string[];
  stack: string[];
  linkUrl?: string;
  linkLabel?: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  stack: string[];
  summary: string;
  highlights: string[];
  primaryUrl: string;
  primaryLabel: string;
  linkType: 'github' | 'playstore';
}

export interface InterviewQA {
  id: string;
  number: string;
  question: string;
  answer: string[];
}

export const PROFILE = {
  name: 'Muneer Shaik',
  role: 'Software Developer · Full Stack Development',
  shortHeadline:
    'A Full Stack Developer passionate about turning ideas into impactful digital products.',
  shortSubline:
    'I think in ideas, build with code, and experiment with AI.',
  phone: '+91 8328330168',
  whatsappUrl: 'https://wa.me/918328330168',
  email: 'shaikmuneer0777@gmail.com',
  resumePath: './muneer_updated_resume.pdf',
  githubUrl: 'https://github.com/MUNEEREBEL/',
  linkedinUrl: 'https://www.linkedin.com/in/shaikmuneer7',
  courseraUrl: 'https://www.coursera.org/learner/muneer',
};

export const ABOUT_PARAGRAPHS = [
  "I'm Muneer Shaik, a passionate Full Stack Developer who loves turning ideas into real-world products. I enjoy building applications that go beyond just looking good — products that solve actual problems, deliver meaningful experiences, and make everyday tasks easier.",
  'I believe great software comes from combining creativity, problem-solving, and the right technology. From designing intuitive user interfaces to developing scalable backend systems, I enjoy exploring every layer of the development process and bringing complete ideas to life.',
  "I'm also enthusiastic about leveraging Artificial Intelligence as a development companion. I integrate AI into my workflow to streamline development, automate repetitive tasks, improve efficiency, and explore smarter ways to solve complex problems. For me, AI isn't a replacement for engineering fundamentals; it's a powerful tool that helps me build better and move faster.",
  "Over time, I've worked on multiple projects across different domains, exploring full-stack development, AI-powered solutions, real-time applications, and product engineering. I particularly enjoy taking an idea from its earliest stage, understanding the problem, choosing the right tech stack, and transforming it into a functional product.",
  "I'm constantly experimenting with new technologies, learning through hands-on development, and challenging myself to build things that have a purpose.",
];

export const ABOUT_CLOSING =
  "I don't just enjoy writing code. I enjoy building things that people can actually use.";

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'waydrop',
    role: 'Full Stack App Developer (Android)',
    organization: 'WayDrop Private Tech Limited',
    period: '2025 – 2026',
    highlights: [
      'Built and shipped the WayDrop Android application end-to-end using Flutter, Supabase, and PostgreSQL.',
      'Engineered real-time ride matching, parcel delivery workflows, authentication, GPS tracking, and location-based services.',
      'Integrated backend APIs and live database subscriptions to support smooth, scalable mobile experiences.',
    ],
    stack: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'Android', 'GPS', 'REST APIs'],
    linkUrl:
      'https://play.google.com/store/apps/details?id=com.waydrop.app&pcampaignid=web_share',
    linkLabel: 'View on Google Play',
  },
  {
    id: 'handshake-ai',
    role: 'Software & AI Benchmarking Contributor (Contract)',
    organization: 'Handshake AI',
    period: '2026',
    highlights: [
      'Designed coding, debugging, and algorithmic tasks in isolated Python and Docker environments.',
      'Managed evaluation repositories, version control, and automated quality checks via Git and GitHub.',
    ],
    stack: ['Python', 'Docker', 'Git', 'GitHub'],
  },
  {
    id: 'tableau-intern',
    role: 'Data Analytics Intern',
    organization: 'Tableau Data Analytics Internship',
    period: '2024',
    highlights: [
      'Analyzed manufacturing datasets and built interactive Tableau dashboards to turn raw operational data into clear insights.',
    ],
    stack: ['Tableau', 'SQL', 'Data Visualization'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'waydrop-app',
    title: 'WayDrop',
    subtitle: 'Full Stack Android Ride-Hailing & Parcel Delivery App',
    image: './images/waydrop.png',
    stack: ['Flutter', 'Dart', 'Supabase', 'PostgreSQL', 'Android', 'REST APIs'],
    summary:
      'A live production Android platform for ride-hailing and parcel delivery, built from the ground up with real-time location tracking and backend APIs.',
    highlights: [
      'Developed the full-stack Android experience as a Full Stack App Developer, handling both mobile UI and backend data workflows.',
      'Implemented real-time GPS tracking, ride matching, parcel delivery status updates, and user authentication.',
      'Published on Google Play Store for real-world users.',
    ],
    primaryUrl:
      'https://play.google.com/store/apps/details?id=com.waydrop.app&pcampaignid=web_share',
    primaryLabel: 'Play Store',
    linkType: 'playstore',
  },
  {
    id: 'projectx',
    title: 'Project X',
    subtitle: 'Privacy-First AI Document Intelligence',
    image: './images/projectx.png',
    stack: ['Flutter', 'Dart', 'Gemini Vision', 'SQLite', 'Kotlin'],
    summary:
      'A privacy-first personal document vault powered by Gemini Vision that extracts, organizes, and retrieves key details from everyday identity and civic documents.',
    highlights: [
      'Uses Gemini Vision to automatically read and structure information from scanned documents right on your device.',
      'Smart name disambiguation and family document linking keep related records organized effortlessly.',
      'Native Kotlin floating overlay for quick cross-app autofill and offline document expiry reminders.',
    ],
    primaryUrl: 'https://github.com/MUNEEREBEL/projectx',
    primaryLabel: 'GitHub',
    linkType: 'github',
  },
  {
    id: 'salaar',
    title: 'SALAAR',
    subtitle: 'Connecting Citizens & Government for a Healthier Environment',
    image: './images/salaar.png',
    stack: ['Flutter', 'Supabase', 'PostgreSQL', 'Geoapify'],
    summary:
      'A civic platform designed to bridge the gap between citizens and government authorities—making it simple to report public infrastructure or environmental issues and get them resolved faster.',
    highlights: [
      'Built with Flutter on the frontend and Supabase + PostgreSQL on the backend for reliable, structured issue tracking.',
      'Uses Geoapify location services so citizens can pinpoint exact problem areas like waste, road damage, or water issues in seconds.',
      'Streamlines communication between residents and municipal teams so local problems get resolved easily and help maintain a healthier environment.',
    ],
    primaryUrl: 'https://github.com/MUNEEREBEL/Salaar',
    primaryLabel: 'GitHub',
    linkType: 'github',
  },
];

export const CORE_STACK = [
  'React',
  'Python',
  'Flutter',
  'Dart',
  'JavaScript',
  'TypeScript',
  'Node.js',
  'PostgreSQL',
  'Supabase',
  'SQLite',
  'Kotlin',
  'C / C++',
  'Docker',
  'REST APIs',
  'AI / Gemini Vision',
  'Git & GitHub',
];

export const INTERVIEW_QAS: InterviewQA[] = [
  {
    id: 'hire',
    number: '01',
    question: 'Why should we hire you?',
    answer: [
      'I bring a combination of practical development experience, curiosity, and a strong willingness to learn. I don’t limit myself to just writing code; I enjoy understanding problems, exploring possible solutions, and turning ideas into functional products.',
      'I’ve worked on projects involving frontend development, backend systems, databases, APIs, and AI-powered solutions. I may not know everything yet, but I know how to learn, build, and figure things out.',
    ],
  },
  {
    id: 'strengths',
    number: '02',
    question: 'What are your greatest strengths?',
    answer: [
      'Problem-solving: Breaking complex problems into smaller, manageable solutions.',
      'Adaptability & Product Thinking: Exploring whatever technology a project requires while focusing on building something genuinely useful.',
      'AI-Assisted Development: Leveraging AI tools to accelerate development and debugging while staying in full control of engineering decisions.',
    ],
  },
  {
    id: 'five-years',
    number: '03',
    question: 'Where do you see yourself in five years?',
    answer: [
      'I see myself as a skilled Software Engineer who can independently design, develop, and scale meaningful products.',
      'I want to deepen my understanding of system design and scalable architecture, mentor other developers, and eventually build something of my own that solves a real-world problem.',
    ],
  },
  {
    id: 'motivates',
    number: '04',
    question: 'What motivates you as a developer?',
    answer: [
      'The satisfaction of turning an idea into something real — starting with a problem, writing the code, fixing unexpected issues, and finally seeing people actually use the product.',
    ],
  },
  {
    id: 'different',
    number: '05',
    question: 'What makes you different from other developers?',
    answer: [
      'I approach development with a product-building mindset. I don’t just implement predefined requirements — I question how something can work better, integrate AI thoughtfully into the workflow, and take ownership from concept to release.',
    ],
  },
  {
    id: 'weakness',
    number: '06',
    question: "What is one weakness you're working on?",
    answer: [
      'Sometimes I get deeply involved in perfecting an idea as I envision it. I’m actively improving prioritization by breaking work into smaller milestones and shipping a solid functional version first before iterating.',
    ],
  },
  {
    id: 'learning',
    number: '07',
    question: 'How do you approach learning a new technology?',
    answer: [
      'I learn by building rather than only consuming tutorials. I start with the fundamentals and documentation, build a small practical use case, and then integrate it into a real project.',
    ],
  },
  {
    id: 'projects-love',
    number: '08',
    question: 'What kind of projects do you enjoy building?',
    answer: [
      'Real-time applications, full-stack platforms, AI-powered tools, and everyday problem solvers where frontend experiences, backend logic, databases, APIs, and intelligent automation come together.',
    ],
  },
];
