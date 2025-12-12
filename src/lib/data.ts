import { FileText, Github, Linkedin, Mail } from "lucide-react";

export const personalInfo = {
  name: "Renga Praveen", // Using name from old portfolio
  title: "Flutter Developer",
  tagline: "Building seamless mobile experiences with Flutter.",
  description:
    "I'm a passionate mobile app developer with 3.5 years of hands-on experience specializing in building Android applications using Flutter and Dart. I enjoy creating clean UIs, writing scalable code, and solving real-world problems with technology. My journey started with curiosity, evolved with practice, and continues with a strong focus on learning.",
  email: "contact@rengapraveen.com", // Placeholder, need to ask user or assume from context if available? Old portfolio didn't show it in chunks. I'll leave a placeholder.
  socials: [
    {
      name: "GitHub",
      url: "https://github.com/rengapraveen", // Inferring from context or placeholder
      icon: Github,
    },
    {
      name: "LinkedIn",
      url: "https://linkedin.com/in/rengapraveen", // Inferring from context or placeholder
      icon: Linkedin,
    },
    {
      name: "Email",
      url: "mailto:contact@example.com",
      icon: Mail,
    },
    {
      name: "Resume",
      url: "/resume.pdf", // Placeholder for now
      icon: FileText
    }
  ],
};

export const skills = [
  "Flutter",
  "Dart",
  "Android",
  "iOS",
  "BLoC Pattern",
  "Provider",
  "REST APIs",
  "Firebase",
  "Sqflite",
  "Git",
  "Clean Architecture",
  "UI/UX Design",
];

export const experience = [
  {
    company: "Toolagen Technology Services",
    role: "Flutter Developer",
    period: "2022 — Present",
    description: "Developed and maintained scalable Android applications using Flutter and Dart.",
    highlights: [
      "Integrated complex RESTful APIs to support dynamic app features, optimizing data flow and enhancing user responsiveness by 30%.",
      "Implemented BLoC architecture for modular, maintainable state management across large Flutter codebases.",
      "Optimized app performance by reducing build times and minimized unnecessary widget rebuilds (25% improvement).",
      "Led the integration of local data persistence using Sqflite and Shared Preferences.",
      "Collaborated with backend and QA teams to identify and resolve critical issues.",
    ],
  },
];

export const education = [
  {
    institution: "P.S.N.A College of Engineering & Technology",
    degree: "Master of Computer Applications (MCA)",
    period: "2020 — 2022",
  },
  {
    institution: "Vivekananda College",
    degree: "Bachelor of Science (B.Sc.) in Computer Science",
    period: "2017 — 2020",
  },
];

export const projects = [
  {
    title: "GPS Camera",
    description: "A personal Flutter project for capturing images with GPS data.",
    tags: ["Flutter", "Camera", "GPS"],
    link: "https://renga-portfolio.vercel.app/", // Using old portfolio as placeholder link
    image: "/gpscam.webp",
  },
  {
    title: "AI Powered Affirmation Generator",
    description: "Generates positive affirmations using AI integration.",
    tags: ["Flutter", "AI", "API"],
    link: "https://renga-portfolio.vercel.app/",
    image: "/affirmation.webp",
  },
];

export const blogs = [
  {
    title: "Understanding the difference between declarative and imperative UI design in FLUTTER",
    link: "#",
    date: "2024"
  },
  {
    title: "Singleton Guide for New Bees in Flutter",
    link: "#",
    date: "2024"
  },
  {
    title: "Save Time. Avoid Errors. Use Trusted Serialization Tools in Flutter!",
    link: "#",
    date: "2024"
  },
  {
    title: "How to use the shimmer loading effect in Flutter?",
    link: "#",
    date: "2024"
  },
  {
    title: "How to choose the best folder structure for new Flutter projects?",
    link: "#",
    date: "2024"
  }
]
