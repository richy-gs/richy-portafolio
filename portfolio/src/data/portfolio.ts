export const personalInfo = {
  name: 'Jesus Guerrero',
  title: 'Robotics Engineer | Full-Stack Developer',
  photo: '/images/profile/jesus-guerrero.jpg',
  phone: '+52 899 467 8277',
  email: 'jesusgr2405@gmail.com',
  location: 'Monterrey, NL, Mexico',
  shortBio:
    'Robotics Engineer and Full-Stack Developer passionate about building intelligent systems. Currently a student at Tecnológico de Monterrey pursuing a degree in Robotics and Digital Systems Engineering.',
  linkedin: 'https://www.linkedin.com/in/jesus-guerreros/',
  github: 'https://github.com/richy-gs',
  portfolio: 'https://richy-portafolio.vercel.app/',
};

export const education = [
  {
    id: 1,
    school: 'Tecnológico de Monterrey (ITESM)',
    degree: 'Bachelor of Science in Robotics and Digital Systems Engineering',
    gpa: '95/100',
    location: 'Monterrey, Mexico',
    startDate: 'Aug. 2022',
    endDate: 'June 2026',
  },
];

export const experiences = [
  {
    id: 1,
    company: 'Carnegie Mellon University',
    position: 'Robotics Institute Summer Scholar',
    department: 'SHRED Lab',
    supervisor: 'Dr. Melisa Orta Martínez',
    duration: 'June - August 2025',
    location: 'Pittsburgh, PA, USA',
    description:
      'Designed and developed full-stack monitoring system for underwater vehicles with real-time telemetry streaming and autonomous control systems.',
    highlights: [
      'Architected full-stack monitoring system for a underwater vehicle (submarine), including processed and streamed live sensor telemetry data using C++, enabling remote vehicle diagnostics and control.',
      'Developed C++ control system mapping Xbox gamepad inputs to submarine motor commands using kinematics for 6-DOF motion (surge, heave, yaw).',
    ],
    technologies: ['C++', 'ROS2', 'Embedded Systems', 'Sensor Integration', 'Firmware Development'],
    links: {
      lab: 'https://shredlabcmu.github.io/',
      supervisor: 'https://www.ri.cmu.edu/ri-faculty/melisa-orta-martinez/',
      repo1: 'https://github.com/richy-gs/aquabotics_platformIO',
      repo2: 'https://github.com/richy-gs/aquabotics_ws',
    },
  },
  {
    id: 2,
    company: 'Vanttec',
    position: 'Drone Light Show Leader',
    department: 'Drone Systems',
    startDate: 'August 2025',
    endDate: 'Present',
    location: 'Monterrey, NL, México',
    description:
      'Lead drone light show team managing hardware, firmware, and field operations for 36-drone autonomous light displays.',
    highlights: [
      'Lead a team of 10 members coordinating hardware assembly, firmware deployment, and field testing for 36 drones.',
      'Designed show deployment workflow orchestrating sequential drone initialization, calibration, and execution.',
      'Operate as ground station master coordinating real-time show sequencing and multi-drone orchestration.',
    ],
    technologies: ['Drone Systems', 'Firmware', 'Team Leadership', 'Hardware Integration'],
    links: {
      website: 'https://vanttec.com/',
      github: 'https://github.com/vanttec',
    },
  },
];

export const projects = [
  {
    id: 1,
    title: 'Split-It',
    description:
      'Expense-splitting web app that calculates optimal debt settlements using smart algorithms. Includes receipt OCR for automatic expense extraction.',
    category: 'Web Development',
    award: '2nd Place, HackMTY 2025',
    awardDate: 'October 2025',
    image: '/images/projects/split-it.png',
    tags: ['React', 'Gemini API', 'TypeScript', 'OCR'],
    highlights: [
      'Built expense-splitting web app that calculates optimal debt settlements.',
      'Implemented receipt OCR using Gemini API to automatically extract and populate expense details from photos.',
      'Developed React frontend with real-time group management, expense tracking, and one-click payment settlement.',
      "Collaborated in a 3 person team during a 36 hours hackathon at Latin America's largest student-run hackathon.",
    ],
    technologies: ['React', 'TypeScript', 'Gemini API', 'OCR', 'JavaScript'],
    links: {
      github: 'https://github.com/dnrm/split-it',
      live: 'https://split-it.tech/',
    },
  },
  {
    id: 2,
    title: 'Sostek Sustainability Chatbot',
    description:
      'Web-based AI chatbot helping students integrate sustainability principles into academic projects using fine-tuned GPT model.',
    category: 'AI/Web Development',
    image: '/images/projects/sostek.png',
    duration: 'March - June 2025',
    tags: ['Python', 'Flask', 'OpenAI API', 'JavaScript'],
    highlights: [
      'Developed web-based chatbot helping students integrate sustainability principles into academic projects.',
      'Fine-tuned GPT model with custom training data to deliver domain-specific responses on sustainability topics.',
      'Built Flask REST API backend serving AI-generated responses with context-aware conversation handling.',
      'Designed responsive frontend interface using vanilla JavaScript, HTML, and CSS.',
    ],
    technologies: ['Python', 'Flask', 'OpenAI API', 'JavaScript', 'HTML', 'CSS'],
    links: {
      live: 'https://sostek.tec.mx/en',
    },
  },
  {
    id: 3,
    title: 'SWE-Training Platform',
    description:
      'LeetCode-style competitive programming platform built for RoBorregos robotics team with full-stack profile management and problem tracking.',
    category: 'Web Development',
    duration: 'June 2025',
    image: '/images/projects/swe-training.png',
    tags: ['TypeScript', 'Next.js', 'tRPC', 'Prisma'],
    highlights: [
      'Contributed to LeetCode-style competitive programming platform built for RoBorregos robotics team.',
      'Implemented full-stack profile management system with tRPC API routes for CRUD operations on user data.',
      'Designed responsive profile pop-up component with LeetCode integration and authentication controls.',
      'Ensured end-to-end type safety between React frontend and Prisma ORM through tRPC mutations and queries.',
    ],
    technologies: ['TypeScript', 'Next.js', 'tRPC', 'Prisma', 'React'],
    links: {
      github: 'https://github.com/RoBorregos/swe-training',
    },
  },
  {
    id: 4,
    title: 'IoT Smart Warehouse System',
    description:
      'IoT inventory management system tracking components across team lockers with real-time ESP32 firmware and WebSocket communication.',
    category: 'IoT/Web Development',
    duration: 'April - May 2025',
    image: '/images/projects/iot-warehouse.png',
    tags: ['C/C++', 'ESP32', 'WebSocket', 'React', 'Prisma'],
    highlights: [
      'Developed IoT inventory management system tracking components across team lockers (Arduinos, sensors, tools).',
      'Programmed ESP32 firmware in C/C++ for real-time locker control with open/close actuation commands.',
      'Implemented WebSocket communication layer enabling bidirectional data exchange between microcontrollers and web server.',
    ],
    technologies: ['C/C++', 'ESP32', 'WebSocket', 'React', 'Prisma', 'Arduino'],
    links: {},
  },
];

export const skills = {
  programmingLanguages: ['C/C++', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'MATLAB', 'LaTeX'],
  webFrameworks: ['React', 'Next.js', 'Flask', 'tRPC', 'Prisma'],
  aiAndAPIs: ['OpenAI GPT', 'Gemini API', 'LLM Fine-tuning', 'OCR'],
  devTools: ['Git', 'GitHub', 'Docker', 'Linux', 'VS Code', 'Command Line'],
  languages: ['Spanish (Native)', 'English (B2+)'],
};

export const awards = [
  {
    id: 1,
    title: 'Mexican Robotics Tournament 2025',
    category: '@Home Category',
    achievement: '2nd Place',
    date: 'Spring 2025',
  },
  {
    id: 2,
    title: 'ICPC Mexico National Finals',
    category: 'Competitive Programming Championship',
    achievement: 'Qualified',
    date: 'Fall 2024',
  },
  {
    id: 3,
    title: 'RoboCup 2022 International Competition',
    category: 'Rescue Maze Category',
    achievement: 'National Qualifier',
    date: 'Summer 2022',
  },
];

export type PersonalInfo = typeof personalInfo;
export type Education = (typeof education)[number];
export type Experience = (typeof experiences)[number];
export type Project = (typeof projects)[number];
export type Award = (typeof awards)[number];
export type SkillCategories = typeof skills;
