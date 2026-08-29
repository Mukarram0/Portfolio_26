import {
  FaLightbulb,
  FaPaintBrush,
  FaCode,
  FaReact,
  FaServer,
  FaTools,
  FaNodeJs,
  FaDatabase,
  FaCloud,
  FaRobot,
  FaBootstrap,
  FaHtml5,
  FaCss3Alt,
  FaJs,
} from "react-icons/fa";

import { SiRedux } from "react-icons/si";

import profileImg from '../assets/profile.avif';
import projectImg6 from '../assets/project6.avif';
import weather from '../assets/weather.webp';
import todo from '../assets/todo.webp';
import stayhub from '../assets/stayhub.webp';
import simon from '../assets/simon.webp';
import quora from '../assets/quora.webp';
import pp from '../assets/pp.webp';
import sign from '../assets/sign.webp';


export const assets = {
    profileImg,
    pp,
    sign,
}


export const aboutInfo = [
  {
    icon: FaLightbulb,
    title: 'Problem Solver',
    description:
      'I enjoy breaking down challenging problems and building practical solutions through code.',
    color: 'text-purple',
  },
  {
    icon: FaCode,
    title: 'Clean Code',
    description:
      'I write readable, maintainable, and efficient code using modern development practices.',
    color: 'text-blue',
  },
  {
    icon: FaPaintBrush,
    title: 'User Focused',
    description:
      'I aim to create responsive interfaces that are simple, useful, and pleasant to use.',
    color: 'text-pink',
  },
  {
    icon: FaReact,
    title: 'Continuous Learner',
    description:
      'I continuously improve my skills by exploring modern tools, frameworks, and technologies.',
    color: 'text-purple',
  },
];



export const skills = [
  {
    title: 'Frontend Development',
    icon: FaReact,
    description: 'Building responsive, interactive, and modern web interfaces.',
    tags: [
      'React.js',
      'Redux Toolkit',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Tailwind CSS',
      'Bootstrap',
      'Material UI',
      'Framer Motion',
    ],
  },
  {
    title: 'Backend Development',
    icon: FaServer,
    description: 'Developing secure server-side applications and RESTful APIs.',
    tags: [
      'Node.js',
      'Express.js',
      'REST APIs',
      'Passport.js',
      'Express Sessions',
    ],
  },
  {
    title: 'Databases',
    icon: FaDatabase,
    description: 'Designing and managing databases for reliable web applications.',
    tags: ['MongoDB', 'Mongoose', 'MySQL', 'SQL'],
  },
  {
    title: 'Programming Languages',
    icon: FaCode,
    description: 'Applying strong programming fundamentals to practical software solutions.',
    tags: ['JavaScript', 'Python', 'Java', 'C++', 'C'],
  },
  {
  title: 'Tools & Deployment',
  icon: FaTools,
  description: 'Using essential tools for version control, API testing, and development workflow.',
  tags: ['Git', 'GitHub', 'VS Code', 'npm', 'Hoppscotch'],
},
{
  title: 'Cloud & Services',
  icon: FaCloud,
  description: 'Using cloud platforms and services to deploy and enhance web applications.',
  tags: [
    'Cloudinary',
    'MongoDB Atlas',
    'Render',
    'Vercel',
    'Netlify',
    'Mapbox',
  ],
 },
];



export const projects = [
  {
  title: "StayHub",
  description:
    "A full-stack vacation rental platform where users can browse, search, create, edit, and manage property listings. It includes secure user authentication, image uploads, interactive location maps, and a review and rating system.",
  image: stayhub,
  tech: ["Node.js", "Express.js", "MongoDB", "EJS", "Bootstrap", "Passport.js", "Cloudinary", "Mapbox"],
  icons: [FaNodeJs, FaDatabase, FaBootstrap],
  demo: "https://stayhub-lwos.onrender.com/listing",
  code: "https://github.com/Mukarram0/StayHub",
  },
  {
  title: "Weather App",
  description:
    "A weather application that fetches real-time city forecasts using the OpenWeatherMap API. It displays current, minimum, and maximum temperatures, humidity, weather conditions, and a dynamic image based on the weather.",
  image: weather,
  tech: ["React", "Material UI", "OpenWeatherMap API", "Vite", "JavaScript"],
  icons: [FaReact, FaCloud],
  demo: "https://muk-weather.netlify.app/",
 code: "https://github.com/Mukarram0/weather_app",
  },
  {
  title: "Todo App", 
  description: "A responsive task-management app built with React and Redux Toolkit. Users can add tasks, mark them as complete, and delete them through a clean, state-driven interface.", 
  image: todo,
  tech: ["React","Redux Toolkit", "React Redux", "Vite", "CSS3"],
  icons: [FaReact, SiRedux],
  demo: "https://muk-todo.netlify.app/",
 code: "https://github.com/Mukarram0/newTodo",
  },
  {
  title: "Simon Says",
  description:
    "A browser-based memory game where players repeat an increasingly long sequence of colored buttons. It features randomized patterns, visual feedback, level tracking, score display, and restart functionality after an incorrect move.",
  image: simon,
  tech: ["HTML5", "CSS3", "JavaScript"],
  icons: [FaHtml5, FaCss3Alt, FaJs],
  demo: "https://mukarram0.github.io/Simon_says/",
  code: "https://github.com/Mukarram0/Simon_says",
  },
  {
  title: "Quora simple Clone",
  description:
    "A server-rendered CRUD application for creating, viewing, editing, and deleting posts. Each post receives a unique ID, and the responsive interface is rendered with EJS templates.",
  image: quora,
  tech: ["Node.js", "Express.js", "EJS", "JavaScript", "CSS3"],
  icons: [FaNodeJs, FaJs],
 demo: "https://quora-working.onrender.com/posts",
 code: "https://github.com/Mukarram0/quora_working", 
  },
  {
    title: "AI Image Generator",
    description: "Generate images using AI prompts powered by OpenAI's DALL·E model and Cloudinary.",
    image: projectImg6,
    tech: ["React", "OpenAI API", "Cloudinary", "Tailwind CSS"],
    icons: [FaRobot, FaReact, FaCloud],
    demo: "#",
    code: "#",
  }
];


export const workData = [
  {
    role: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    duration: "2020 - Present",
    description:
      "Leading frontend development for enterprise clients, implementing modern frameworks, and mentoring junior developers.",
    color: "purple"
  },
  {
    role: "Web Developer",
    company: "Digital Solutions LLC",
    duration: "2018 - 2020",
    description:
      "Developed and maintained web applications for various clients, focusing on responsive design and performance optimization.",
    color: "pink"
  },
  {
    role: "Junior Developer",
    company: "StartUp Ventures",
    duration: "2016 - 2018",
    description:
      "Started my career building basic websites and gradually took on more complex projects as I expanded my skill set.",
    color: "blue"
  }
];
