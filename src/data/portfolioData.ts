import { ProjectItem, SkillItem, JourneyMilestone, AboutTrait } from '../types/portfolio';

import heroDeskImg from '../assets/images/hero_developer_desk_1790647935314.jpg';
import aboutSceneryImg from '../assets/images/about_developer_scenery_1790647950595.jpg';
import aiVideoGenImg from '../assets/images/ai_video_generator_1790647962385.jpg';
import game2DImg from '../assets/images/game_project_thumb_1790647974208.jpg';
import smartHomeImg from '../assets/images/smarthome_project_thumb_1790647984805.jpg';
import studyAssistantImg from '../assets/images/study_assistant_thumb_1790647999469.jpg';
import cubeSolverImg from '../assets/images/cube_solver_thumb_1790648013590.jpg';
import mobileAppImg from '../assets/images/mobile_app_thumb_1790648025498.jpg';
import techQuizImg from '../assets/images/tech_quiz_thumb_1790648038210.jpg';

// Local high fidelity assets generated for the portfolio
export const ASSETS = {
  heroDesk: heroDeskImg,
  aboutScenery: aboutSceneryImg,
  aiVideoGen: aiVideoGenImg,
  game2D: game2DImg,
  smartHome: smartHomeImg,
  studyAssistant: studyAssistantImg,
  cubeSolver: cubeSolverImg,
  mobileApp: mobileAppImg,
  techQuiz: techQuizImg,
};

export const PERSONAL_INFO = {
  name: 'Suresh Sunar',
  greeting: "Hello, I'm",
  role: 'Student Developer & AI Creator',
  heroBio: 'I build web apps, AI tools, games and automation projects. Turning ideas into real solutions.',
  status: 'Currently building something interesting...',
  location: 'Kathmandu, Nepal',
  education: 'Class 11 Student (IT / Computer Science)',
  email: 'sureshsunar353@gmail.com',
  githubUrl: 'https://github.com/sureshsunar353-ux',
  githubUsername: 'github.com/sureshsunar353-ux',
  linkedinUrl: 'https://linkedin.com/in/sureshsunar',
  linkedinUsername: 'linkedin.com/in/sureshsunar',
  aboutBio: "I'm a student developer passionate about technology, artificial intelligence and creative software projects. I enjoy turning ideas into useful applications, games and interactive experiences. I'm always learning, exploring new tools and building things that can make a difference.",
};

export const ABOUT_TRAITS: AboutTrait[] = [
  {
    id: 'fast-learner',
    title: 'Fast Learner',
    icon: 'zap',
    description: 'Quickly absorbing modern frameworks, AI APIs, and developer workflows.'
  },
  {
    id: 'problem-solver',
    title: 'Problem Solver',
    icon: 'puzzle',
    description: 'Deconstructing complex logic into elegant, working algorithms.'
  },
  {
    id: 'team-player',
    title: 'Team Player',
    icon: 'users',
    description: 'Excited to collaborate in hackathons, group projects, and open source.'
  },
  {
    id: 'creative-thinker',
    title: 'Creative Thinker',
    icon: 'sparkles',
    description: 'Combining code, visual design, and game mechanics for delightful UX.'
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'ai-video-generator',
    title: 'AI Video Generator',
    shortDescription: 'Automatically generate videos using AI workflows and publish them to YouTube and other platforms.',
    fullDescription: 'An end-to-end automated media pipeline designed to transform simple text prompts into fully produced short-form videos. It leverages Google AI Studio for scriptwriting, generates imagery and voiceovers, and orchestrates rendering and automated uploading to YouTube and TikTok via n8n automation.',
    tags: ['AI', 'Google AI Studio', 'n8n', 'YouTube'],
    category: 'AI & Automation',
    image: ASSETS.aiVideoGen,
    githubUrl: 'https://github.com/sureshsunar353-ux/ai-video-generator',
    liveDemoUrl: '#',
    hasPlayableDemo: true,
    demoType: 'video_generator',
    features: [
      'Generate scripts using AI',
      'Create videos with AI tools',
      'Auto-publish to YouTube & social media',
      'Fully automated workflow (n8n)'
    ],
    status: 'In Progress',
    techUsed: 'Google AI Studio, n8n',
    platforms: 'YouTube, TikTok, etc.'
  },
  {
    id: 'ai-study-assistant',
    title: 'AI Study Assistant',
    shortDescription: 'An AI-powered study assistant to help students learn and solve doubts.',
    fullDescription: 'Interactive educational web tool designed for high school and college students. Features instant doubt resolution, conceptual breakdowns, formula flashcards, and step-by-step homework guidance tailored to school curricula.',
    tags: ['AI', 'Google AI Studio', 'Web'],
    category: 'AI & Automation',
    image: ASSETS.studyAssistant,
    githubUrl: 'https://github.com/sureshsunar353-ux/ai-study-assistant',
    liveDemoUrl: '#',
    hasPlayableDemo: true,
    demoType: 'assistant',
    features: [
      'Natural conversational doubt solver',
      'Math & Science step-by-step explanations',
      'Exam quiz generator and concept summaries',
      'Clean student-friendly dark interface'
    ],
    status: 'Completed',
    techUsed: 'React, Google AI Studio, Tailwind CSS',
    platforms: 'Web Browser'
  },
  {
    id: '2d-web-game',
    title: '2D Web Game',
    shortDescription: 'A simple and fun 2D game with interesting characters and levels.',
    fullDescription: 'A high-energy 2D retro arcade platformer built with HTML5 Canvas and JavaScript. Features responsive jump physics, dynamic obstacle spawning, coin collection, score multipliers, and sound toggle.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    category: 'Web & Games',
    image: ASSETS.game2D,
    githubUrl: 'https://github.com/sureshsunar353-ux/2d-pixel-runner-game',
    liveDemoUrl: '#',
    hasPlayableDemo: true,
    demoType: 'game',
    features: [
      'Custom canvas physics engine with gravity & jump mechanics',
      'Dynamic collision detection and collectible coins',
      'Score tracker with high-score local persistence',
      'Smooth 60 FPS animation loop'
    ],
    status: 'Completed',
    techUsed: 'HTML5 Canvas, CSS3, JavaScript ES6',
    platforms: 'Web Browser (Desktop & Mobile)'
  },
  {
    id: 'smart-home-automation',
    title: 'Smart Home Automation',
    shortDescription: 'Control lights, fan, gas alert and more using Arduino Uno.',
    fullDescription: 'Hardware and IoT prototype integrating an Arduino Uno microcontroller with relays, MQ-2 gas detection sensor, temperature sensor, and HC-05 Bluetooth module. Allows homeowners to wirelessly monitor safety metrics and toggle appliances via a companion app.',
    tags: ['Arduino', 'Sensors', 'Bluetooth'],
    category: 'Hardware & IoT',
    image: ASSETS.smartHome,
    githubUrl: 'https://github.com/sureshsunar353-ux/arduino-smart-home',
    liveDemoUrl: '#',
    hasPlayableDemo: true,
    demoType: 'video_generator',
    features: [
      'Bluetooth remote toggle for room lights and AC fan',
      'Gas leak detection with buzzer alarm and auto exhaust trigger',
      'Real-time ambient temperature and humidity sensor readout',
      'Manual override tactile switches with safety relay isolation'
    ],
    status: 'Completed',
    techUsed: 'Arduino Uno, C++, HC-05 Bluetooth, MQ-2 Sensor',
    platforms: 'Arduino Hardware & Android App'
  },
  {
    id: '3d-cube-solver',
    title: '3D Cube Solver',
    shortDescription: 'Solve a Rubik\'s cube with 360° view and step-by-step solution.',
    fullDescription: 'An interactive 3D Rubik\'s cube simulator with 360° orbital rotation, scramble generation, and step-by-step Fridrich (CFOP) algorithm guidance for beginners and speedcubers alike.',
    tags: ['AI', 'Computer Vision', 'Web'],
    category: 'Web & Games',
    image: ASSETS.cubeSolver,
    githubUrl: 'https://github.com/sureshsunar353-ux/3d-rubiks-cube-solver',
    liveDemoUrl: 'https://cube-master-3d.ai.studio/',
    hasPlayableDemo: true,
    demoType: 'cube',
    features: [
      'Interactive 3D rotation & face manipulation',
      'Instant scramble generator and move counter',
      'Layer-by-layer step-by-step solver guide',
      'Smooth rotational CSS3D / WebGL animations'
    ],
    status: 'Completed',
    techUsed: 'Three.js / CSS 3D, TypeScript, Algorithms',
    platforms: 'Web Browser'
  },
  {
    id: 'mobile-application',
    title: 'Mobile Application',
    shortDescription: 'An Android app with useful features for daily use.',
    fullDescription: 'A productivity and daily utility application developed for Android smartphones. Includes daily habit tracking, quick notes with tagging, offline data caching with SQLite/Room, and modern Material You aesthetics.',
    tags: ['Android', 'Java/Kotlin'],
    category: 'Mobile',
    image: ASSETS.mobileApp,
    githubUrl: 'https://github.com/sureshsunar353-ux/android-daily-utility',
    liveDemoUrl: '#',
    hasPlayableDemo: true,
    demoType: 'video_generator',
    features: [
      'Clean material dashboard with dark mode support',
      'Offline-first architecture with local SQLite storage',
      'Notification reminders and habit streak counters',
      'Fast responsive navigation using Android Jetpack'
    ],
    status: 'In Progress',
    techUsed: 'Android SDK, Kotlin, Room DB, XML',
    platforms: 'Android 10+'
  },
  {
    id: 'tech-quiz-competition',
    title: 'Tech Quiz Competition',
    shortDescription: 'Preparing for GCES Inter-School Tech Quiz Competition 2026.',
    fullDescription: 'A live interactive trivia platform built specifically for practicing and hosting inter-school tech competitions. Tests knowledge across computer history, networking, AI, programming languages, and hardware architecture.',
    tags: ['Computer Science', 'Web'],
    category: 'Web & Games',
    image: ASSETS.techQuiz,
    githubUrl: 'https://github.com/sureshsunar353-ux/gces-tech-quiz',
    liveDemoUrl: '#',
    hasPlayableDemo: true,
    demoType: 'quiz',
    features: [
      'Timed quiz rounds with live score tracking',
      'Comprehensive database of 100+ Computer Science questions',
      'Instant answer explanation and performance breakdown',
      'GCES Inter-School Competition 2026 syllabus alignment'
    ],
    status: 'Completed',
    techUsed: 'React, TypeScript, Tailwind CSS',
    platforms: 'Web Browser'
  }
];

export const SKILLS_DATA: SkillItem[] = [
  { id: 'html', name: 'HTML', level: 'Intermediate', category: 'Languages', color: '#E34F26', iconType: 'html', percentage: 85 },
  { id: 'css', name: 'CSS', level: 'Intermediate', category: 'Languages', color: '#1572B6', iconType: 'css', percentage: 80 },
  { id: 'js', name: 'JavaScript', level: 'Intermediate', category: 'Languages', color: '#F7DF1E', iconType: 'js', percentage: 75 },
  { id: 'java', name: 'Java', level: 'Learning', category: 'Languages', color: '#ED8B00', iconType: 'java', percentage: 55 },
  { id: 'python', name: 'Python', level: 'Learning', category: 'Languages', color: '#3776AB', iconType: 'python', percentage: 60 },
  { id: 'arduino', name: 'Arduino', level: 'Intermediate', category: 'Hardware & Tools', color: '#00979D', iconType: 'arduino', percentage: 75 },
  { id: 'git', name: 'Git & GitHub', level: 'Intermediate', category: 'Hardware & Tools', color: '#F05032', iconType: 'git', percentage: 78 },
  { id: 'firebase', name: 'Firebase', level: 'Learning', category: 'Frameworks & DB', color: '#FFCA28', iconType: 'firebase', percentage: 50 },
  { id: 'n8n', name: 'n8n', level: 'Learning', category: 'AI & Automation', color: '#EA4B71', iconType: 'n8n', percentage: 60 },
  { id: 'google-ai', name: 'Google AI Studio', level: 'Learning', category: 'AI & Automation', color: '#4285F4', iconType: 'googleai', percentage: 70 },
  { id: 'android', name: 'Android', level: 'Learning', category: 'Hardware & Tools', color: '#3DDC84', iconType: 'android', percentage: 55 },
  { id: 'vscode', name: 'VS Code', level: 'Advanced', category: 'Hardware & Tools', color: '#007ACC', iconType: 'vscode', percentage: 90 },
  { id: 'figma', name: 'Figma', level: 'Learning', category: 'Hardware & Tools', color: '#F24E1E', iconType: 'figma', percentage: 65 },
  { id: 'mysql', name: 'MySQL', level: 'Learning', category: 'Frameworks & DB', color: '#4479A1', iconType: 'mysql', percentage: 50 },
  { id: 'canva', name: 'Canva', level: 'Intermediate', category: 'Hardware & Tools', color: '#00C4CC', iconType: 'canva', percentage: 80 }
];

export const TIMELINE_DATA: JourneyMilestone[] = [
  {
    year: '2024',
    title: 'Foundations',
    items: [
      'Started Computer Engineering / IT studies',
      'Discovered passion for software, coding, and problem solving',
      'Explored computer architecture and fundamentals'
    ]
  },
  {
    year: '2025',
    title: 'Web & Core Languages',
    items: [
      'Learned HTML / CSS / JavaScript',
      'Built responsive web interfaces and mini interactive games',
      'Explored version control with Git & GitHub'
    ]
  },
  {
    year: '2026',
    title: 'Active Expansion',
    highlight: true,
    items: [
      'Class 11 Computer Science',
      'Arduino Smart Home Project',
      'AI Projects & Google AI Studio integrations',
      'Game Development & Canvas experiments',
      'Web Development with React & modern tooling',
      'Preparing for GCES Inter-School Tech Quiz Competition'
    ]
  }
];

export const TECH_QUIZ_QUESTIONS = [
  {
    id: 1,
    question: "What does HTML stand for in web development?",
    options: [
      "Hyper Text Markup Language",
      "High Tech Modern Language",
      "Hyperlink and Text Management Language",
      "Home Tool Markup Language"
    ],
    correctAnswer: 0,
    explanation: "HTML stands for HyperText Markup Language, the standard markup language used to structure web documents."
  },
  {
    id: 2,
    question: "Which microcontroller board is commonly programmed in C/C++ with pins for digital/analog I/O?",
    options: [
      "Raspberry Pi 4",
      "Arduino Uno",
      "NVIDIA Jetson Nano",
      "Intel NUC"
    ],
    correctAnswer: 1,
    explanation: "The Arduino Uno is an open-source microcontroller board based on the ATmega328P, popular for electronics and IoT projects."
  },
  {
    id: 3,
    question: "In JavaScript, which keyword declares a block-scoped variable that cannot be re-assigned?",
    options: [
      "var",
      "let",
      "const",
      "static"
    ],
    correctAnswer: 2,
    explanation: "The 'const' keyword defines a block-scoped identifier that cannot be reassigned through ordinary reassignment."
  },
  {
    id: 4,
    question: "Which Google AI developer tool provides immediate prototyping with Gemini models and prompt testing?",
    options: [
      "Google AI Studio",
      "Google Photos",
      "Android Studio",
      "Chrome DevTools"
    ],
    correctAnswer: 0,
    explanation: "Google AI Studio is the fast, web-based prototyping environment for experimenting with Gemini models and obtaining API keys."
  },
  {
    id: 5,
    question: "What is n8n primarily used for in modern tech stacks?",
    options: [
      "Relational Database Management",
      "Workflow Automation & Node-based Integration",
      "3D Graphics Rendering",
      "Mobile Operating System Kernel"
    ],
    correctAnswer: 1,
    explanation: "n8n is a node-based workflow automation tool that enables developers to connect APIs, services, and AI pipelines together without heavy glue code."
  }
];
