// ============================================================
//  portfolioData.js — Gabriel Oluwaseun's Portfolio Data
// ============================================================

export const personal = {
  name: "Gabriel",
  fullName: "Gabriel Oluwaseun",
  title: "Full-Stack Software Engineer",
  headline: "I build web interfaces with React and Tailwind CSS, and backend applications with Python and Go.",
  bio: "Software engineer working across frontend interfaces and backend applications.",
  phone: "08132922551",
  email: "gabriel.oluwaseun.dev@gmail.com",
  location: "Nigeria (Available Globally / Remote)",
  status: "Available for Software Engineering Roles & Full-Stack Projects",
  socials: {
    github: "https://github.com",
    linkedin: "https://linkedin.com",
    twitter: "https://twitter.com",
  },
};

export const services = [
  {
    id: 1,
    title: "Full-Stack Web Development",
    description: "End-to-end web application development using React, Python, Node.js, and Golang with modern responsive design.",
  },
  {
    id: 2,
    title: "Python & Backend Systems",
    description: "Building scalable backend services, RESTful APIs, automation scripts, and data processing workflows using Python.",
  },
  {
    id: 3,
    title: "Golang Microservices",
    description: "High-concurrency microservices, fast network APIs, and efficient backend engines engineered with Go.",
  },
  {
    id: 4,
    title: "Database Engineering",
    description: "Relational database design, query optimization, and ORM integration with PostgreSQL and MySQL.",
  },
  {
    id: 5,
    title: "Modern UI/UX Implementation",
    description: "Clean, accessible user interfaces built with React, Tailwind CSS, and responsive component libraries.",
  },
  {
    id: 6,
    title: "API Architecture & Cloud Integration",
    description: "Designing REST/GraphQL APIs, third-party service integrations, webhooks, and cloud deployment pipelines.",
  },
];

export const skillCategories = [
  {
    category: "Frontend",
    description: "User interface development and styling.",
    skills: [
      { name: "React", tags: ["Components", "Hooks"] },
      { name: "Tailwind CSS", tags: ["Responsive styling", "Utility classes"] },
    ],
  },
  {
    category: "Backend",
    description: "Server-side application development.",
    skills: [
      { name: "Python", tags: ["Backend applications", "Automation"] },
      { name: "Go", tags: ["Backend applications", "HTTP services"] },
    ],
  },
];

export const projects = [
  {
    id: 'gabbys-gadget',
    title: "Gabby's Gadget",
    category: 'E-commerce',
    tagline: 'Gabbys Gadget Tech Store',
    image: '/projects/gabbys-gadget.png',
    liveUrl: 'https://gabbys-gadget.onrender.com/',
  },
  {
    id: 'kokoon-platform',
    title: 'Kokoon Platform',
    category: 'Team Experiences',
    tagline: 'Immersive team bonding experiences',
    image: '/projects/kokoon-platform.png',
    liveUrl: 'https://kokoon-platform.onrender.com/auth',
  },
  {
    id: 'faceattend',
    title: 'FaceAttend',
    category: 'Attendance',
    tagline: 'Course attendance platform',
    image: '/projects/faceattend.png',
    liveUrl: 'https://faceattend-bc91.onrender.com/login',
  },
];
