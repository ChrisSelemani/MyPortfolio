import { 
  FaHome, 
  FaChartLine, 
  FaMobileAlt, 
  FaShoppingCart,
  FaReact,
  FaPython,
  FaDatabase,
  FaNodeJs
} from 'react-icons/fa';

export const personalInfo = {
  name: "Selemani Bilimonga Christian",
  shortName: "Christian Selemani",
  title: "Full-Stack Developer",
  location: "Emmadsdale, Lusaka, Zambia",
  phone: "+260 770 225 569",
  email: "christiancsb.7@gmail.com",
  github: "https://github.com/chrisSelemani",
  linkedin: "#",
  twitter: "#",
  education: {
    degree: "BSc in Computing",
    university: "Cavendish University Zambia",
    graduation: "August 2026",
    diploma: "Diploma in Electrical Engineering (2016)"
  }
};

export const skills = {
  frontend: [
    { name: "React", icon: FaReact, level: "Advanced" },
    { name: "React Native", icon: FaReact, level: "Intermediate" },
    { name: "React Vite", icon: FaReact, level: "Advanced" },
    { name: "React View", icon: FaReact, level: "Intermediate" },
    { name: "Tailwind CSS", icon: null, level: "Advanced" },
    { name: "JavaScript (JS)", icon: null, level: "Advanced" },
    { name: "HTML5", icon: null, level: "Advanced" },
    { name: "CSS3", icon: null, level: "Advanced" }
  ],
  backend: [
    { name: "Python", icon: FaPython, level: "Intermediate" },
    { name: "JavaScript (Node.js)", icon: FaNodeJs, level: "Intermediate" },
    { name: "RESTful APIs", icon: null, level: "Intermediate" }
  ],
  databases: [
    { name: "PostgreSQL", icon: FaDatabase, level: "Intermediate" },
    { name: "MongoDB", icon: FaDatabase, level: "Intermediate" },
    { name: "MongoDB Atlas", icon: FaDatabase, level: "Intermediate" },
    { name: "MySQL", icon: FaDatabase, level: "Intermediate" },
    { name: "SQL", icon: FaDatabase, level: "Intermediate" }
  ],
  dataAI: [
    { name: "AI Concepts", level: "Beginner" },
    { name: "Data Analysis", level: "Intermediate" },
    { name: "Microsoft Excel", level: "Advanced" }
  ],
  tools: [
    { name: "Git & GitHub" },
    { name: "Problem Solving" },
    { name: "Attention to Detail" },
    { name: "Time Management" },
    { name: "Team Collaboration" }
  ]
};

export const projects = [
  {
    id: 1,
    title: "Boarding House Search Platform",
    description: "Full-stack web app for students to find boarding houses near campus. Features search, filters, and user reviews.",
    icon: FaHome,
    tech: ["React", "Tailwind", "Python", "MongoDB Atlas"],
    demoLink: "#",
    githubLink: "#"
  },
  {
    id: 2,
    title: "Social Media Engagement Dashboard",
    description: "Analytics dashboard with AI-powered trend detection and real-time engagement metrics.",
    icon: FaChartLine,
    tech: ["React Vite", "Tailwind", "PostgreSQL", "AI"],
    demoLink: "#",
    githubLink: "#"
  },
  {
    id: 3,
    title: "Cross-Platform Mobile App",
    description: "React Native mobile app with real-time data synchronization and offline support.",
    icon: FaMobileAlt,
    tech: ["React Native", "React View", "MongoDB"],
    demoLink: "#",
    githubLink: "#"
  },
  {
    id: 4,
    title: "E-Commerce Backend API",
    description: "RESTful API with JWT authentication, user management, and product catalog.",
    icon: FaShoppingCart,
    tech: ["Python", "PostgreSQL", "JWT"],
    demoLink: "#",
    githubLink: "#"
  }
];

export const typingSkills = [
  "React",
  "React Native",
  "Tailwind CSS",
  "Python",
  "PostgreSQL",
  "MongoDB Atlas",
  "JavaScript",
  "AI"
];