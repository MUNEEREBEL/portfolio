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
  name: 'Khadar Khan Pathan',
  role: 'Embedded Hardware & IoT Engineer',
  shortHeadline:
    'An Embedded Hardware Engineer passionate about building smart IoT systems.',
  shortSubline:
    'I design PCBs, program microcontrollers, and build reliable hardware products.',
  phone: '+91 9492962005',
  whatsappUrl: 'https://wa.me/919492962005',
  email: 'khadarkhanpathan03@gmail.com',
  resumePath: './khadar.pdf',
  resumeDownloadName: 'Khadar_Khan_Pathan_Resume.pdf',
  linkedinUrl: 'https://www.linkedin.com/in/khadar-khan-a51156306',
};

export const ABOUT_PARAGRAPHS = [
  "I'm Khadar Khan Pathan, an Electronics and Communication Engineering student with hands-on experience in microcontroller-based product development, PCB design, and IoT systems.",
  'I enjoy bridging hardware and software—working with C, Python, MATLAB, and communication protocols like I2C, UART, TCP/IP, UDP, and MQTT to build reliable electronic solutions.',
  'From developing vision-based Smart Parking systems to winning the Hardware Hustle Hackathon with Wish Tag—a gesture-to-text IoT communication badge using Arduino UNO and MPU6050—I love turning practical ideas into working prototypes.',
  'Through participating in Smart India Hackathon and presenting at technical expos, I have developed strong problem-solving, analytical thinking, and collaborative execution under tight deadlines.',
];

export const ABOUT_CLOSING =
  'Building reliable electronic solutions from PCB layout to embedded firmware.';

export const CORE_STACK = [
  'C',
  'Python',
  'Arduino UNO',
  'Microcontrollers',
  'IoT',
  'PCB Design',
  'EasyEDA',
  'MATLAB',
  'I2C',
  'UART',
  'TCP/IP',
  'UDP',
  'MQTT',
  'VS Code',
  'Google Colab',
  'Prompt Engineering',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'smart-parking',
    title: 'Smart Parking System',
    subtitle: 'Vision-Based Vacant Slot Detection & Guidance',
    stack: ['Python', 'Computer Vision', 'Overhead Cameras', 'Embedded Display'],
    summary:
      'A vision-based smart parking system using overhead cameras to detect vacant parking slots in real time and guide drivers through an entrance display.',
    highlights: [
      'Detects occupied and vacant parking slots from overhead camera feeds to reduce search time.',
      'Guides incoming drivers directly to available spots via a clear entrance display.',
      'Exhibited at college technical Project Expos as a functional prototype.',
    ],
  },
  {
    id: 'wish-tag',
    title: 'Wish Tag',
    subtitle: 'IoT-Based Motion Communication Badge',
    stack: ['Arduino UNO', 'MPU6050', 'OLED Display', 'Haptic Feedback', 'MQTT', 'C'],
    summary:
      'A motion-based IoT communication badge built with Arduino UNO and an MPU6050 sensor to convert hand gestures into readable text.',
    highlights: [
      'Captures motion gestures via MPU6050 and translates them into text messages in real time.',
      'Integrates an OLED display and haptic feedback for immediate user confirmation, along with MQTT-based messaging.',
      'Won the Hardware Hustle Hackathon for innovative embedded hardware execution.',
    ],
  },
];

export const BACKGROUND_ITEMS: BackgroundItem[] = [
  {
    id: 'hardware-hustle',
    role: 'Winner — Hardware Hustle Hackathon',
    organization: 'Hackathon Achievement',
    period: 'Award',
    highlights: [
      'Recognized for developing Wish Tag, a motion-based communication badge using Arduino UNO and MPU6050.',
    ],
    stack: ['Arduino UNO', 'MPU6050', 'OLED', 'MQTT'],
  },
  {
    id: 'ppt-winner',
    role: 'Winner — Technical PPT Presentation',
    organization: 'Inter-Department Technical Competition',
    period: '1st Prize',
    highlights: [
      'Secured first prize for an AI-based Smart Assistant concept focused on communication coaching and intelligent scheduling.',
    ],
    stack: ['AI Concepts', 'Prompt Engineering', 'Presentation'],
  },
  {
    id: 'sih-expo',
    role: 'Smart India Hackathon & Project Expo',
    organization: 'Extracurriculars & Prototyping',
    period: 'Participant',
    highlights: [
      'Built prototypes for government problem statements under tight deadlines at Smart India Hackathon.',
      'Presented Smart Parking prototypes at college technical exhibitions.',
    ],
    stack: ['Rapid Prototyping', 'Embedded Systems', 'Teamwork'],
  },
  {
    id: 'kkr-ksr',
    role: 'B.Tech in Electronics and Communication Engineering',
    organization: 'KKR & KSR Institute of Technology and Sciences, Vinjanampadu',
    period: '2023 – 2027',
    highlights: [
      'CGPA: 8.3/10 · Focused on embedded hardware, PCB design, and communication protocols.',
    ],
    stack: ['C', 'MATLAB', 'EasyEDA', 'IoT'],
  },
];

export const INTERVIEW_QAS: InterviewQA[] = [
  {
    id: 'hire',
    number: '01',
    question: 'Why should we hire you?',
    answer: [
      'I bring hands-on experience in microcontroller-based product development, PCB design with EasyEDA, and communication protocols like I2C, UART, and MQTT.',
      'Whether it is winning the Hardware Hustle Hackathon or building Smart India Hackathon prototypes under tight deadlines, I take ownership and deliver working hardware-software solutions.',
    ],
  },
  {
    id: 'strengths',
    number: '02',
    question: 'What are your greatest strengths?',
    answer: [
      'Embedded Prototyping: Turning sensor and microcontroller ideas into working physical devices.',
      'Analytical Problem-Solving: Debugging both hardware circuits and C/Python firmware systematically.',
      'Communication & Teamwork: Proven through hackathon wins and inter-department technical presentations.',
    ],
  },
  {
    id: 'projects-love',
    number: '03',
    question: 'What kind of projects do you enjoy building?',
    answer: [
      'Embedded hardware and IoT products where sensors, microcontrollers, wireless protocols, and user-facing displays work together to solve everyday problems—like Wish Tag and Smart Parking.',
    ],
  },
  {
    id: 'goals',
    number: '04',
    question: 'What are your career goals?',
    answer: [
      'To start my career as an Embedded Hardware Engineer contributing to reliable electronic products, deepening my PCB and firmware expertise, and building impactful IoT systems.',
    ],
  },
];
