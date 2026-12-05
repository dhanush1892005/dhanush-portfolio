// All content comes from Dhanush's resume. Never add facts, metrics, dates or links he did not give.

export const profile = {
  name: "Siva Sai Dhanush Bandi",
  logo: "Dhanush.dev",
  role: "Aspiring Software Engineer | Full-Stack Developer | AI/ML Enthusiast",
  tagline: "Building intelligent solutions and transforming ideas into real-world applications.",
  intro:
    "I'm an Information Technology undergraduate passionate about software engineering, full-stack development, artificial intelligence, and machine learning. I enjoy solving problems, exploring emerging technologies, and building practical applications that make a difference.",
  availability: "Open to Software Engineering Opportunities",
  email: "sivasaidhanush18@gmail.com",
  phone: "+91-9014318189",
  phoneHref: "tel:+919014318189",
  github: "https://github.com/dhanush1892005",
  linkedin: "https://www.linkedin.com/in/sivasaidhanush/",
  // Served from public/ so they load on any host, not only on Lovable.
portraitUrl: `${import.meta.env.BASE_URL}dhanush-portrait.webp`,
resumeUrl: "/Siva-Sai-Dhanush-Bandi-Resume.pdf",
} as const;

export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "certifications", label: "Certifications" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
] as const;

export const aboutParagraphs = [
  "I'm Siva Sai Dhanush Bandi, an Information Technology undergraduate with a strong foundation in Python, Artificial Intelligence, Machine Learning, Data Structures and Algorithms, and Full-Stack Development.",
  "I enjoy developing practical software solutions and applying programming and machine learning concepts to real-world problems.",
  "Currently, I am working as a Frontend Intern at Brightifier, where I develop responsive React.js interfaces and work with REST APIs.",
  "My interests include building intelligent applications, exploring RAG-based systems, developing AI agents, and creating scalable web applications.",
  "My goal is to become a skilled Software Engineer and contribute to innovative technology solutions.",
];

export const aboutHighlights = [
  "Full-Stack Development",
  "Artificial Intelligence & Machine Learning",
  "Problem Solving",
  "Building Real-World Applications",
] as const;

export const experiences = [
  {
    title: "Frontend Intern",
    organization: "Brightifier",
    location: "Hyderabad, India (Remote)",
    duration: "May 2026 – Present",
    points: [
      "Developed responsive React.js interfaces for a FinTech application by integrating 15+ RESTful APIs.",
      "Built a React.js-based online education platform supporting 500+ learners with course enrollment and progress tracking.",
      "Improved frontend performance and cross-browser compatibility, reducing page load time by approximately 30%.",
    ],
    tags: ["React.js", "JavaScript", "REST APIs", "Frontend Development"],
  },
  {
    title: "AI-ML Virtual Intern",
    organization: "AICTE – EduSkills (National Internship Portal)",
    location: null,
    duration: "June 2025 – December 2025",
    points: [
      "Learned core AI/ML concepts through structured virtual training.",
      "Worked with basic ML workflows and data-driven problem solving.",
      "Applied Python-based tools to understand real-world AI/ML use cases.",
    ],
    tags: ["Python", "Artificial Intelligence", "Machine Learning"],
  },
];

export const skillGroups = [
  { title: "Programming Languages", skills: ["Python", "SQL", "JavaScript"] },
  { title: "Frontend Development", skills: ["HTML", "CSS", "React.js"] },
  { title: "Backend Development", skills: ["Node.js", "Express.js", "REST APIs"] },
  {
    title: "AI & Machine Learning",
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "RAG",
      "Embeddings",
      "Vector Search",
      "Qdrant",
      "AI Agents",
    ],
  },
  { title: "Databases", skills: ["MongoDB", "MySQL"] },
  { title: "Tools & Platforms", skills: ["Git", "GitHub", "Postman", "VS Code"] },
];

export type Project = {
  title: string;
  category: string;
  year: string;
  status: string | null;
  description: string;
  features: string[];
  stack: string[];
  /** Set these once Dhanush shares the real links; null keeps the button inactive. */
  demoUrl: string | null;
  sourceUrl: string | null;
};

export const projects: Project[] = [
  {
    title: "Truck Connect",
    category: "Full-Stack Web Development",
    year: "2026",
    status: null,
    description:
      "Truck Connect is a full-stack logistics platform that directly connects customers with truck owners, allowing customers to post transportation loads and truck owners to accept requests without intermediary commissions.",
    features: [
      "Direct customer-to-truck-owner connectivity.",
      "Real-time GPS tracking.",
      "Document verification.",
      "JWT authentication.",
      "Role-based access control for Customers, Drivers, and Admins.",
      "Reduced manual coordination by approximately 60%.",
    ],
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
    demoUrl: null,
    sourceUrl: null,
  },
  {
    title: "SmartPark AI – Smart Parking Demand Predictor",
    category: "Artificial Intelligence & Machine Learning",
    year: "2026",
    status: null,
    description:
      "SmartPark AI is an intelligent parking demand prediction system that uses machine learning to predict parking occupancy and demand based on time, weather, holidays, and nearby events.",
    features: [
      "Parking occupancy prediction.",
      "Parking availability estimation.",
      "Demand-level prediction.",
      "Random Forest machine learning model.",
      "Flask-based web interface.",
    ],
    stack: ["Python", "Scikit-learn", "Random Forest", "Flask", "Machine Learning"],
    demoUrl: null,
    sourceUrl: null,
  },
  {
    title: "AI Business Support Agent",
    category: "Generative AI / RAG / AI Agents",
    year: "2026",
    status: "In Progress",
    description:
      "An AI-powered business support and automation platform designed to deliver context-aware responses using Large Language Models, Retrieval-Augmented Generation, and AI agents.",
    features: [
      "LLM-powered business support.",
      "Prompt engineering.",
      "Retrieval-Augmented Generation (RAG).",
      "Embeddings and Qdrant vector search.",
      "Python backend services.",
      "REST API integration.",
      "Automated query processing.",
    ],
    stack: ["Python", "LLMs", "RAG", "Embeddings", "Qdrant", "AI Agents", "REST APIs"],
    demoUrl: null,
    sourceUrl: null,
  },
];

export const certifications = [
  { issuer: "Microsoft Certified", title: "Fabric Analytics Engineer Associate" },
  { issuer: "Salesforce Certified", title: "Agentforce Specialist" },
  { issuer: "Snowflake", title: "Data Warehouse" },
  { issuer: "Snowflake", title: "Collaboration & Marketplace" },
  { issuer: "AWS", title: "Foundation of Prompt Engineering" },
  { issuer: "CODSOFT", title: "Web Development" },
];

export const education = [
  {
    degree: "Bachelor of Technology – Information Technology",
    institution: "Usha Rama College of Engineering and Technology",
    location: "Pottipadu, Andhra Pradesh",
    duration: "2023 – 2027",
    result: "CGPA: 7.81",
  },
  {
    degree: "Intermediate – MPC",
    institution: "Sri Chaitanya Junior College",
    location: "Vijayawada, Andhra Pradesh",
    duration: "2021 – 2023",
    result: "Percentage: 84.3%",
  },
  {
    degree: "SSC",
    institution: "Viswavani EM High School",
    location: "Vijayawada, Andhra Pradesh",
    duration: "2021",
    result: "Marks: 581/600",
  },
];
