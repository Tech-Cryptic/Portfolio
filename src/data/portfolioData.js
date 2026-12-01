// ============================================================
//  portfolioData.js — Gabriel Oluwaseun's Portfolio Data
// ============================================================

export const personal = {
  name: "Gabriel",
  fullName: "Gabriel Oluwaseun",
  title: "Full-Stack Software Engineer",
  headline: "I build web interfaces and backend applications with React, TypeScript, Python, and Go.",
  bio: "Software engineer focused on building practical web products - from responsive frontends to backend APIs and deployment-ready applications.",
  phone: "08132922551",
  email: "gabrielolayemi86@gmail.com",
  location: "Nigeria (Available Globally / Remote)",
  status: "Available for Software Engineering Roles & Full-Stack Projects",
  resume: "/Awoyemi_Gabriel_CV.pdf",
  socials: {
    github: "https://github.com/Tech-Cryptic",
    linkedin: "https://www.linkedin.com/in/gabriel-awoyemi-862a23349",
  },
};

export const services = [
  {
    id: 1,
    title: "Frontend Development",
    description: "Responsive, accessible interfaces built with React, TypeScript, and Tailwind CSS.",
  },
  {
    id: 2,
    title: "Backend Development",
    description: "API and application backend development with Python and Node.js, focused on clean, maintainable systems.",
  },
  {
    id: 3,
    title: "Full-Stack Product Delivery",
    description: "End-to-end feature delivery across UI, API, data, and deployment for web applications.",
  },
  {
    id: 4,
    title: "Deployment & Maintenance",
    description: "Deploying and maintaining web applications with practical production workflows and hosting platforms.",
  },
];

export const skillCategories = [
  {
    category: "Frontend",
    description: "User interface development and styling.",
    skills: [
      { name: "React", tags: ["Components", "Hooks", "SPA architecture"] },
      { name: "TypeScript", tags: ["Typed UI", "Maintainable code"] },
      { name: "Tailwind CSS", tags: ["Responsive styling", "Design systems"] },
    ],
  },
  {
    category: "Backend",
    description: "Server-side application development.",
    skills: [
      { name: "Python", tags: ["APIs", "Backend services"] },
      { name: "Node.js", tags: ["REST APIs", "App backends"] },
      { name: "Go", tags: ["Backend services", "Learning & exploration"] },
    ],
  },
  {
    category: "Tools & Delivery",
    description: "Shipping and maintaining products.",
    skills: [
      { name: "Git & GitHub", tags: ["Version control", "Collaboration"] },
      { name: "Deployment", tags: ["Render", "Production builds"] },
    ],
  },
];

export const projects = [
  {
    id: 'gabbys-gadget',
    title: "Gabby's Gadget",
    category: 'E-commerce',
    tagline: 'Tech gadget e-commerce web application',
    description: 'A full-stack e-commerce application for browsing and shopping tech gadgets, with a React/TypeScript frontend and backend service structure.',
    image: '/projects/gabbys-gadget.png',
    liveUrl: 'https://gabbys-gadget.onrender.com/',
    githubUrl: 'https://github.com/Tech-Cryptic/E-commerce',
    tags: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Node.js'],
    caseStudy: {
      problem: 'Create an online storefront experience where customers can discover tech products and move through a modern shopping flow.',
      solution: 'Built a TypeScript-based React application with a component-driven UI, styling system, and backend folder structure for commerce features.',
      architecture: [
        'React + TypeScript frontend with Vite build tooling',
        'Tailwind CSS for responsive UI styling',
        'Backend/service structure included in the repository for product and app logic',
        'Deployed as a live Render web application',
      ],
      outcomes: 'Delivered a live deployed storefront prototype with public source code and a working production URL.',
    },
  },
  {
    id: 'kokoon-platform',
    title: 'Kokoon Platform',
    category: 'Team Experiences',
    tagline: 'Platform for team bonding experiences',
    description: 'A web platform for immersive team experiences, featuring authentication flows and a frontend/backend application structure.',
    image: '/projects/kokoon-platform.png',
    liveUrl: 'https://kokoon-platform.onrender.com/auth',
    githubUrl: 'https://github.com/Tech-Cryptic/kokoon',
    tags: ['React', 'JavaScript', 'Vite', 'Tailwind CSS', 'Node.js'],
    caseStudy: {
      problem: 'Teams need a simple digital entry point to access curated bonding experiences and platform features.',
      solution: 'Implemented a React frontend with authentication entry, backend integration points, and deployment configuration for cloud hosting.',
      architecture: [
        'React frontend built with Vite and Tailwind CSS',
        'Backend directory for application/API responsibilities',
        'Environment and deployment configuration with Render/Docker artifacts',
        'Public auth entry used as the live demo route',
      ],
      outcomes: 'Shipped a deployed platform entry with source code available for review; live route currently lands on authentication.',
    },
  },
  {
    id: 'faceattend',
    title: 'FaceAttend',
    category: 'Attendance System',
    tagline: 'Biometric attendance platform with offline evidence',
    description: 'A biometric attendance system with face enrollment, signed QR session flows, offline evidence capture, and admin/lecturer workflows.',
    image: '/projects/faceattend.png',
    liveUrl: 'https://faceattend-bc91.onrender.com/login',
    githubUrl: 'https://github.com/Tech-Cryptic/attendance-system',
    tags: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'PWA'],
    caseStudy: {
      problem: 'Manual attendance is slow and unreliable; institutions need verifiable attendance with support for real-world connectivity and exemption cases.',
      solution: 'Built a full-stack attendance platform with on-device face enrollment, signed QR check-ins, offline evidence syncing, and role-based dashboards.',
      architecture: [
        'React/PWA frontend with IndexedDB offline evidence queue',
        'Python backend with FastAPI-style service structure and PostgreSQL',
        'Signed session/checkpoint/check-out QR flows with idempotent sync',
        'Role-based workflows for admin, lecturer, and student users',
      ],
      outcomes: 'Delivered a deployed attendance product with documented features, tests/checks, and live demo route; public login route is used for access.',
    },
  },
];
