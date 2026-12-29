import React, { useState, useEffect, useRef, useMemo } from 'react';
import emailjs from '@emailjs/browser';
import { Project3DCanvas } from './Project3DCanvas';
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Mail,
  Github,
  Linkedin,
  Award,
  Home,
  User,
  Briefcase,
  FolderKanban,
  Code2,
  Send,
  Copy,
  Check,
  Search,
  X,
  Upload,
  GraduationCap,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  Sparkles,
  Terminal,
  Database,
  Cpu,
  Layers
} from 'lucide-react';
import { AlertCircle } from 'lucide-react';

// ============================================================================
// VERIFIED PORTFOLIO DATA — MIR MOSARAF HOSSAIN
// ============================================================================

const PROFILE = {
  name: 'Mir Mosaraf Hossain',
  monogram: 'MMH',
  handle: '@MirMosarafHossain',
  email: 'EI4285719@gmail.com',
  github: 'https://github.com/MirMosarafHossain',
  linkedin: 'https://www.linkedin.com/in/mir-mosaraf-hossain-469910293/',
  credly: 'https://www.credly.com/users/emon-islam.154fb483',
  defaultPhoto: `${import.meta.env.BASE_URL}Photograph.webp`,
  fallbackPhoto: `${import.meta.env.BASE_URL}Photograph.webp`,
  objective: 'Turning ideas into interactive digital experiences with modern technologies., full-time jobs, and part-time jobs.',
  rotatingRoles: [
    'Software & AI Developer',
    'Python & C# Developer',
    'Data Analytics & Cloud Enthusiast',
    'BCA Student · Open to Opportunities'
  ]
};

const MARQUEE_SKILLS = [
  { name: 'Python', sub: 'AI, ML & Analytics' },
  { name: 'C#', sub: 'Software Development' },
  { name: 'Java', sub: 'Object-Oriented Programming' },
  { name: 'C', sub: 'Core Systems & DSA' },
  { name: 'JavaScript', sub: 'Interactive Web Logic' },
  { name: 'HTML5', sub: 'Semantic Structure' },
  { name: 'CSS3', sub: 'Responsive Styling' },
  { name: 'Flask', sub: 'Python Web Backend' },
  { name: 'MySQL', sub: 'Relational Databases' },
  { name: 'MongoDB', sub: 'NoSQL Document Store' },
  { name: 'SQL', sub: 'Structured Querying' },
  { name: 'Git & GitHub', sub: 'Version Control' },
  { name: 'Generative AI', sub: 'LLMs & Prompting' },
  { name: 'Machine Learning', sub: 'Predictive Modeling' },
  { name: 'NLP', sub: 'Language Processing' },
  { name: 'Data Analytics', sub: 'Insights & Visualization' },
  { name: 'Cloud Computing', sub: 'GCP & Azure Fundamentals' }
];

const FLIP_INTERESTS = [
  {
    num: '01',
    title: 'Software Development',
    backTitle: 'SOFTWARE DEVELOPMENT',
    desc: 'Building structured, maintainable applications using C#, Python, Java, C, Flask, and relational/NoSQL databases with Git & GitHub workflows.'
  },
  {
    num: '02',
    title: 'AI & Generative AI',
    backTitle: 'AI & GENERATIVE AI',
    desc: 'Developing practical AI solutions with Machine Learning fundamentals, Natural Language Processing (NLP), Generative AI, and LLM workflows.'
  },
  {
    num: '03',
    title: 'Data Analytics & Cloud',
    backTitle: 'DATA ANALYTICS & CLOUD',
    desc: 'Transforming raw datasets into actionable visual insights using Python, SQL, EDA techniques, and Cloud Computing fundamentals.'
  }
];

const PROJECTS = [
  {
    id: 'trial-room',
    category: 'VIRTUAL TRY-ON / AI WEB APP',
    title: 'Trial Room — AI Virtual Try-On Web App',
    desc: 'A cross-platform virtual try-on and AI fit-recommendation web app that extracts garments from any shopping link (Myntra, Flipkart, Amazon, etc.) and generates AI try-on previews with Gemini Vision styling feedback.',
    tags: ['HTML', 'Tailwind CSS', 'Python', 'FastAPI', 'Hugging Face', 'Gemini Vision', 'Supabase'],
    highlights: [
      'Extracts garment images and fabric details automatically from pasted shopping URLs.',
      'Generates virtual try-on previews on the user photo with live Side-by-Side comparison and History.',
      'Powered by Gemini Vision for instant AI styling reviews and fit recommendations.'
    ],
    github: 'https://github.com/MirMosarafHossain/trial-room',
    live: 'https://trial-room-omega.vercel.app/'
  },
  {
    id: 'handsign-ai',
    category: 'COMPUTER VISION / AI WEB APP',
    title: 'HandSign AI — ASL Recognition System',
    desc: 'A real-time American Sign Language (ASL A–Z) recognition system built with MediaPipe Hands, featuring dual-hand landmark tracking, motion-threshold detection, smart sentence formatting, offline text-to-speech (TTS), and a 24x24 confusion matrix error analyzer.',
    tags: ['MediaPipe Hands', 'JavaScript', 'Tailwind CSS', 'Python', 'HTML5'],
    highlights: [
      'Real-time dual-hand landmark tracking with 0.01 motion threshold detection.',
      'Smart sentence manager with auto-formatting and offline text-to-speech (TTS).',
      'Built-in 24x24 confusion matrix CSV uploader for class-wise error analysis.'
    ],
    github: 'https://github.com/MirMosarafHossain/HandSign-AI-ASL-Recognition-System',
    live: 'https://hand-sign-ai-asl-recognition-system.vercel.app'
  },
  {    id: 'credid',
    category: 'FULL-STACK / WEB APP',
    title: 'CredID — Smart Digital Career ID',
    desc: 'Interactive 3D flip Smart Digital Career ID card with a live scannable QR code for resumes, verified certificates, connected profiles, and one-click vCard downloads.',
    tags: ['HTML', 'Tailwind CSS', 'JavaScript', 'QRCode.js'],
    highlights: [
      '3D flip card with full-bleed portrait photo and live QR code.',
      'Connected accounts manager and verified certificates showcase.',
      'One-click vCard (.vcf) contact download and privacy toggles.'
    ],
    github: 'https://github.com/MirMosarafHossain/CredID',
    live: 'https://credid-eight.vercel.app/'
  },
  {
    id: 'phishguard-ai',
    category: 'CYBERSECURITY / WEB APP',
    title: 'PhishGuard AI — Phishing & QR Scam Detector',
    desc: 'A multilingual browser-based security tool that analyzes suspicious messages using explainable keyword and URL-pattern heuristics, and locally decodes QR codes to help identify potential phishing and scam attempts.',
    tags: ['HTML', 'CSS', 'JavaScript', 'Tailwind CSS', 'jsQR'],
    highlights: [
      'Analyzes suspicious SMS, WhatsApp, and email messages with an explainable heuristic risk score.',
      'Supports English, Bengali, and Hindi, with QR image upload and local QR decoding.',
      'Provides risk indicators, scan explanations, sample messages, and recent scan history.'
    ],
    github: 'https://github.com/MirMosarafHossain/PhishGuard-AI',
    live: 'https://phishguard-ai-gilt.vercel.app/'
  },
  // ... existing code ...
github: 'https://github.com/MirMosarafHossain/PhishGuard-AI',
live: 'https://phishguard-ai-gilt.vercel.app/'
},
{
id: 'scamshield-jobs',
category: 'CYBERSECURITY / AI WEB APP',
title: 'ScamShield Jobs — Job Scam & Offer Letter Analyzer',
desc: 'An AI-powered job scam and fake offer-letter verification app featuring Tesseract.js OCR, PII auto-masking, risk-synced Three.js 3D shield visuals, and AI Copilot reply drafts.',
tags: ['HTML', 'Tailwind CSS', 'Three.js', 'Tesseract.js', 'Gemini AI'],
highlights: [
'Hybrid risk scoring combining rule engine, ML probability, domain checks, and repeat-scam memory.',
'Client-side OCR dropzone for PNG/JPG/WEBP/TXT/EML with PII auto-masking.',
'Risk-synced 3D shield animation and AI Copilot reply suggestions.'
],
github: 'https://github.com/MirMosarafHossain/scamshield-jobs',
live: 'https://scamshield-jobs-three.vercel.app/'
},
{
id: 'jarvis-ai',
// ... existing code ...
  {    id: 'jarvis-ai',
    category: 'ARTIFICIAL INTELLIGENCE',
    title: 'JARVIS AI Assistant',
    desc: 'An intelligent personal assistant built with Python, Artificial Intelligence, and Natural Language Processing to automate user queries and daily desktop workflows.',
    tags: ['Python', 'Artificial Intelligence', 'NLP'],
    highlights: [
      'Processes natural language commands using Python and NLP techniques.',
      'Automates everyday assistant interactions and information retrieval.',
      'Modular Python architecture designed for extensible AI capabilities.'
    ],
    github: 'https://github.com/MirMosarafHossain'
  },
  {
    id: 'cert-manager',
    category: 'WEB / SOFTWARE PROJECT',
    title: 'Certificate Manager',
    desc: 'A structured web and software application for organizing, tracking, and verifying digital certificates and credential IDs in one centralized interface.',
    tags: ['HTML', 'CSS', 'JavaScript', 'SQL'],
    highlights: [
      'Clean responsive interface built with HTML, CSS, and JavaScript.',
      'Structured SQL-backed organization for certificate records and IDs.',
      'Designed for fast lookup, filtering, and credential management.'
    ],
    github: 'https://github.com/MirMosarafHossain'
  },
  {
    id: 'eda-viz',
    category: 'DATA ANALYTICS',
    title: 'EDA Visualization',
    desc: 'Exploratory Data Analysis and visualization project focused on uncovering trends, distributions, and statistical patterns from structured datasets.',
    tags: ['Python', 'Data Analytics', 'Machine Learning Fundamentals'],
    highlights: [
      'End-to-end data cleaning, preprocessing, and exploratory statistical analysis.',
      'Visualizes key correlations, outliers, and feature distributions.',
      'Prepares clean feature insights for Machine Learning fundamentals.'
    ],
    github: 'https://github.com/MirMosarafHossain'
  },
  {
    id: 'student-mgmt',
    category: 'SOFTWARE ENGINEERING',
    title: 'Student Management System',
    desc: 'A C# and SQL-powered student record management system supporting structured CRUD operations and clean version-controlled development.',
    tags: ['C#', 'SQL', 'Git'],
    highlights: [
      'Implements structured Create, Read, Update, and Delete student workflows in C#.',
      'Relational SQL data handling for organized academic records.',
      'Maintained with clean Git version control practices.'
    ],
    github: 'https://github.com/MirMosarafHossain'
  }
];

const GLOBE_SKILLS = [
  'C',
  'Java',
  'Python',
  'C#',
  'HTML',
  'CSS',
  'JavaScript',
  'MySQL',
  'MongoDB',
  'SQL',
  'Flask',
  'Git',
  'GitHub',
  'Artificial Intelligence',
  'Machine Learning Fundamentals',
  'Generative AI',
  'NLP',
  'Data Analytics',
  'Cloud Computing Fundamentals'
];

const SKILL_CATEGORIES = [
  {
    id: 'Languages',
    label: 'Languages',
    subtitle: 'Core programming and object-oriented foundations',
    icon: Terminal,
    items: [
      { name: 'Python', tag: 'AI & Backend', desc: 'Primary language for AI, data analytics, NLP, and Flask apps.' },
      { name: 'C#', tag: 'Software Dev', desc: 'Object-oriented application development and structured systems.' },
      { name: 'Java', tag: 'OOP', desc: 'Strongly-typed object-oriented programming and core software design.' },
      { name: 'C', tag: 'Foundations', desc: 'Low-level programming, memory concepts, and data structures.' },
      { name: 'JavaScript', tag: 'Web Logic', desc: 'Interactive frontend behavior and dynamic client-side logic.' }
    ]
  },
  {
    id: 'Web & Frameworks',
    label: 'Web & Frameworks',
    subtitle: 'Frontend interfaces and Python web services',
    icon: Layers,
    items: [
      { name: 'HTML', tag: 'Markup', desc: 'Semantic document structure and accessible web layouts.' },
      { name: 'CSS', tag: 'Styling', desc: 'Responsive layouts, Flexbox/Grid, and modern visual styling.' },
      { name: 'Flask', tag: 'Python Web', desc: 'Lightweight Python web framework for APIs and AI applications.' }
    ]
  },
  {
    id: 'Databases & Tools',
    label: 'Databases & Tools',
    subtitle: 'Relational/NoSQL storage and collaborative version control',
    icon: Database,
    items: [
      { name: 'MySQL', tag: 'Relational DB', desc: 'Structured relational schema design and query management.' },
      { name: 'MongoDB', tag: 'NoSQL', desc: 'Flexible document-oriented database modeling.' },
      { name: 'SQL', tag: 'Querying', desc: 'Data retrieval, filtering, joins, and database operations.' },
      { name: 'Git', tag: 'Version Control', desc: 'Branching, commit history, and local repository management.' },
      { name: 'GitHub', tag: 'Collaboration', desc: 'Remote repository hosting, project tracking, and code sharing.' }
    ]
  },
  {
    id: 'AI, Data & Cloud',
    label: 'AI, Data & Cloud',
    subtitle: 'Intelligent systems, analytics, and cloud fundamentals',
    icon: Cpu,
    items: [
      { name: 'Artificial Intelligence', tag: 'Core AI', desc: 'Foundational AI concepts, reasoning systems, and responsible AI.' },
      { name: 'Machine Learning Fundamentals', tag: 'ML', desc: 'Supervised/unsupervised concepts, regression, and model evaluation.' },
      { name: 'Generative AI', tag: 'LLMs', desc: 'Prompt engineering, transformers, RAG, and GenAI applications.' },
      { name: 'NLP', tag: 'Language AI', desc: 'Text processing, language modeling, and conversational systems.' },
      { name: 'Data Analytics', tag: 'Insights', desc: 'Exploratory data analysis, statistics, and clear data storytelling.' },
      { name: 'Cloud Computing Fundamentals', tag: 'Cloud', desc: 'Cloud infrastructure, compute, networking, and deployment basics.' }
    ]
  }
];

const DEV_APPROACH = [
  {
    num: '01',
    title: 'Structured Architecture',
    desc: 'Writing modular, readable code in C#, Python, and JavaScript with clear separation of concerns.'
  },
  {
    num: '02',
    title: 'Data-Driven Thinking',
    desc: 'Applying statistical analysis, EDA, and ML fundamentals to turn raw data into reliable insights.'
  },
  {
    num: '03',
    title: 'Security & Cloud Awareness',
    desc: 'Incorporating cybersecurity fundamentals, IAM principles, and cloud-ready practices.'
  },
  {
    num: '04',
    title: 'Continuous Learning',
    desc: 'Backed by 90+ verified courses and simulations across Google, IBM, Microsoft, and universities.'
  }
];

// Complete Verified Certificate Archive (All 92 supplied entries — including those without Credential IDs)
const CERTIFICATES = [
  { title: 'Node JS', issuer: 'Unstop', date: 'Dec 2026', id: '', group: 'Open University / Other' },
  { title: 'AI Fluency', issuer: 'The Open University', date: 'Dec 2026', id: 'AIFLUENCY', group: 'Open University / Other' },
  { title: 'AI DevOps Analyst', issuer: 'NASSCOM / Skill India Digital Hub', date: 'Aug 2026', id: '', group: 'NASSCOM / NSDC' },
  { title: 'AI - Data Engineering Analyst', issuer: 'NASSCOM / Skill India Digital Hub', date: 'Aug 2026', id: '', group: 'NASSCOM / NSDC' },
  { title: 'Information Security Analyst', issuer: 'NASSCOM / Skill India Digital Hub', date: 'Aug 2026', id: '', group: 'NASSCOM / NSDC' },
  { title: 'Pradhan Mantri Arogya Mitra', issuer: 'NSDC / Skill India Digital Hub', date: 'Jul 2026', id: '', group: 'NASSCOM / NSDC' },
  { title: 'Google Advanced Data Analytics Professional Certificate', issuer: 'Google', date: 'Jun 2026', id: 'WQR0HI5KWCXB', group: 'Google' },
  { title: 'Google Cybersecurity Professional Certificate V2', issuer: 'Coursera / Google', date: 'Jul 2025', id: '', group: 'Google' },
  { title: 'Google Cybersecurity', issuer: 'Google', date: 'Jul 2025', id: 'F3VU0JT0QCEZ', group: 'Google' },
  { title: 'Google IT Support Specialization', issuer: 'Google', date: 'Jun 2025', id: 'BKKC9QYJ8OYG', group: 'Google' },
  { title: 'IBM Generative AI Engineering', issuer: 'IBM', date: 'Jul 2025', id: '6XNCXHPSRFOS', group: 'IBM' },
  { title: 'Microsoft Azure Data Scientist Associate (DP-100) Exam Prep Specialization', issuer: 'Microsoft', date: 'Jun 2025', id: 'X4NMNK2MIHW0', group: 'Microsoft' },
  { title: 'Design Thinking Specialization', issuer: 'University of Virginia', date: 'Jun 2025', id: 'ZD0VAAY7V3N0', group: 'University of Virginia' },
  { title: 'Introduction to Critical Infrastructure Protection', issuer: 'OPSWAT Academy', date: 'Aug 2026', id: 'un1xk9yPhA', group: 'OPSWAT' },
  { title: 'My OPSWAT Portal Orientation Guide', issuer: 'OPSWAT Academy', date: 'Aug 2026', id: 'GgMuGWowdA', group: 'OPSWAT' },
  { title: 'Tata - ESG Job Simulation', issuer: 'Forage', date: 'Aug 2026', id: '6a85d30146cce12bae80beb4', group: 'Forage' },
  { title: 'Tata - Data Visualisation Job Simulation', issuer: 'Forage', date: 'Aug 2026', id: '6a7a059002955c8d92d85a03', group: 'Forage' },
  { title: 'Tata - Cybersecurity Analyst Job Simulation', issuer: 'Forage', date: 'Aug 2026', id: '6a79fe0d21f7d7071025e5f0', group: 'Forage' },
  { title: 'GE Aerospace - Explore Electrical Engineering Job Simulation', issuer: 'Forage', date: 'Jul 2026', id: '6a6873300dffe53b13623569', group: 'Forage' },
  { title: 'Walmart USA - Advanced Software Engineering Job Simulation', issuer: 'Forage', date: 'Jul 2025', id: 'sygLCx4NXpQ2bjiKJ', group: 'Forage' },
  { title: 'Wells Fargo - Software Engineering Job Simulation', issuer: 'Forage', date: 'Jul 2025', id: 'AcKghC6EebCx2FRjn', group: 'Forage' },
  { title: 'Tata - GenAI Powered Data Analytics Job Simulation', issuer: 'Forage', date: 'Jul 2025', id: 'xpMAEFsFzKniZ7mQj', group: 'Forage' },
  { title: 'Walmart USA - Pharmacy Technician Job Simulation', issuer: 'Forage', date: 'Jul 2025', id: 'LyhR7R4sFNCxQ4i66', group: 'Forage' },
  { title: 'Hewlett Packard Enterprise - Software Engineering Job Simulation', issuer: 'Forage', date: 'Jun 2025', id: 'MGTrmQX9v68u6Eo9q', group: 'Forage' },
  { title: 'AWS - Solutions Architecture Job Simulation', issuer: 'Forage', date: 'Jun 2025', id: 'syvxECu9p9RCKRnJC', group: 'Forage' },
  { title: 'Deloitte Australia - Cyber Job Simulation', issuer: 'Forage', date: 'Jun 2025', id: '3F3yvHW3cHqTZ9Y6f', group: 'Forage' },
  { title: 'Generative AI and LLMs: Architecture and Data Preparation', issuer: 'IBM', date: 'Jul 2025', id: 'EIQLFYVOWL9D', group: 'IBM' },
  { title: 'Fundamentals of AI Agents Using RAG and LangChain', issuer: 'IBM', date: 'Jul 2025', id: 'A3YIGBQC8256', group: 'IBM' },
  { title: 'Generative AI Advance Fine-Tuning for LLMs', issuer: 'IBM', date: 'Jul 2025', id: '3CG771HF9R1P', group: 'IBM' },
  { title: 'Generative AI Engineering and Fine-Tuning Transformers', issuer: 'IBM', date: 'Jul 2025', id: 'OWV4ZI23M2RH', group: 'IBM' },
  { title: 'Generative AI Language Modeling with Transformers', issuer: 'IBM', date: 'Jul 2025', id: '49T9SGMDX9V0', group: 'IBM' },
  { title: 'Gen AI Foundational Models for NLP & Language Understanding', issuer: 'IBM', date: 'Jul 2025', id: '3KF9OFL6WCI9', group: 'IBM' },
  { title: 'Data Scientist Career Guide and Interview Preparation', issuer: 'IBM', date: 'Jul 2025', id: 'HTX2SHF2CH77', group: 'IBM' },
  { title: 'Generative AI: Elevate Your Data Science Career', issuer: 'IBM', date: 'Jul 2025', id: '6FC41PVPCE2D', group: 'IBM' },
  { title: 'Machine Learning with Python', issuer: 'IBM', date: 'Jul 2025', id: '2JEJ6GHEHUBS', group: 'IBM' },
  { title: 'Data Analysis with Python', issuer: 'IBM', date: 'Jul 2025', id: 'ZOZDVHJ4W2WG', group: 'IBM' },
  { title: 'Introduction to Deep Learning & Neural Networks with Keras', issuer: 'IBM', date: 'Jul 2025', id: 'N11EA14FMGH1', group: 'IBM' },
  { title: 'Building Generative AI-Powered Applications with Python', issuer: 'IBM', date: 'Jul 2025', id: 'RT8QQXE76ON8', group: 'IBM' },
  { title: 'Python for Data Science, AI & Development', issuer: 'IBM', date: 'Jul 2025', id: 'LKCN7VSCQMS2', group: 'IBM' },
  { title: 'Generative AI: Prompt Engineering Basics', issuer: 'IBM', date: 'Jul 2025', id: '9T4GN1W7RPGQ', group: 'IBM' },
  { title: 'Generative AI: Introduction and Applications', issuer: 'IBM', date: 'Jul 2025', id: 'FHK33GQW68MT', group: 'IBM' },
  { title: 'Deep Learning with Keras and Tensorflow', issuer: 'IBM', date: 'Jul 2025', id: '', group: 'IBM' },
  { title: 'Project: Generative AI Applications with RAG and LangChain', issuer: 'IBM', date: 'Jul 2025', id: '', group: 'IBM' },
  { title: 'Build & Deploy AI Applications with Python & Flask', issuer: 'IBM', date: 'Jul 2025', id: '', group: 'IBM' },
  { title: 'Introduction to Artificial Intelligence (AI)', issuer: 'IBM', date: 'Jun 2025', id: 'AJGZDTWE29F7', group: 'IBM' },
  { title: 'AI Foundations: How Artificial Intelligence Works', issuer: 'IBM', date: 'Jun 2025', id: '', group: 'IBM' },
  { title: 'Collaborate Effectively for Professional Success', issuer: 'IBM', date: 'May 2025', id: 'VI9Q6182IQV0', group: 'IBM' },
  { title: 'Regression Analysis: Simplify Complex Data Relationships', issuer: 'Google', date: 'Jul 2025', id: 'RB5DE7LWKF2V', group: 'Google' },
  { title: 'Google Advanced Data Analytics', issuer: 'Google', date: 'Jul 2025', id: 'LN4MR3987T5U', group: 'Google' },
  { title: 'Go Beyond the Numbers: Translate Data into Insights', issuer: 'Google', date: 'Jul 2025', id: 'TJCI8235Y391', group: 'Google' },
  { title: 'Google Advanced Data Analytics Capstone', issuer: 'Google', date: 'Jul 2025', id: 'JK01ON15O9D7', group: 'Google' },
  { title: 'The Nuts and Bolts of Machine Learning', issuer: 'Google', date: 'Jul 2025', id: '3L35ZYWF0WAS', group: 'Google' },
  { title: 'The Power of Statistics', issuer: 'Google', date: 'Jul 2025', id: '7F7XWCEZM2QJ', group: 'Google' },
  { title: 'Put It to Work: Prepare for Cybersecurity Jobs', issuer: 'Google', date: 'Jul 2025', id: '7CPUO22OKD0M', group: 'Google' },
  { title: 'Tools of the Trade: Linux and SQL', issuer: 'Google', date: 'Jul 2025', id: 'DPG9IO3JYAAW', group: 'Google' },
  { title: 'Automate Cybersecurity Tasks with Python', issuer: 'Google', date: 'Jul 2025', id: 'AF63N5P71NDH', group: 'Google' },
  { title: 'Assets, Threats, and Vulnerabilities', issuer: 'Google', date: 'Jul 2025', id: 'IOE8UQ55M4FK', group: 'Google' },
  { title: 'Sound the Alarm: Detection and Response', issuer: 'Google', date: 'Jul 2025', id: 'B7UIV2MJRJ95', group: 'Google' },
  { title: 'Connect and Protect: Networks and Network Security', issuer: 'Google', date: 'Jul 2025', id: 'N8JL29D5933M', group: 'Google' },
  { title: 'Play It Safe: Manage Security Risks', issuer: 'Google', date: 'Jul 2025', id: 'C4ERJ015U4BH', group: 'Google' },
  { title: 'Foundations of Cybersecurity', issuer: 'Google', date: 'Jul 2025', id: 'YJMKTDCXM9M6', group: 'Google' },
  { title: 'Get Started with Python', issuer: 'Google', date: 'Jun 2025', id: 'BWYRYNL0R2NQ', group: 'Google' },
  { title: 'IT Security: Defense against the digital dark arts', issuer: 'Google', date: 'Jun 2025', id: 'HOGQBVXM8ERT', group: 'Google' },
  { title: 'System Administration and IT Infrastructure Services', issuer: 'Google', date: 'Jun 2025', id: '849O1PVT5Q6J', group: 'Google' },
  { title: 'Operating Systems and You: Becoming a Power User', issuer: 'Google', date: 'Jun 2025', id: 'MPGZNL2K0ZEY', group: 'Google' },
  { title: 'The Bits and Bytes of Computer Networking', issuer: 'Google', date: 'Jun 2025', id: 'TE42IVK32URQ', group: 'Google' },
  { title: 'Technical Support Fundamentals', issuer: 'Google', date: 'Jun 2025', id: 'P9RIKT6D05BG', group: 'Google' },
  { title: 'Accelerate Your Job Search with AI', issuer: 'Google', date: 'Jun 2025', id: 'V74GQ2L2Q7ZU', group: 'Google' },
  { title: 'Foundations of Data Science', issuer: 'Google', date: 'Jun 2025', id: '', group: 'Google' },
  { title: 'Perform data science with Azure Databricks', issuer: 'Microsoft', date: 'Jun 2025', id: '6C31YZ9SXA84', group: 'Microsoft' },
  { title: 'Build and Operate Machine Learning Solutions with Azure', issuer: 'Microsoft', date: 'Jun 2025', id: '1MD2RJ0ZN6AU', group: 'Microsoft' },
  { title: 'Microsoft Azure Machine Learning for Data Scientists', issuer: 'Microsoft', date: 'Jun 2025', id: '1E748X6UFMIR', group: 'Microsoft' },
  { title: 'Prepare for DP-100: Data Science on Microsoft Azure Exam', issuer: 'Microsoft', date: 'Jun 2025', id: '', group: 'Microsoft' },
  { title: 'Create Machine Learning Models in Microsoft Azure', issuer: 'Microsoft', date: 'Mar 2025', id: '', group: 'Microsoft' },
  { title: 'Deploy Kubernetes Applications on Google Cloud Skill Badge', issuer: 'Google Cloud', date: 'Apr 2025', id: '', group: 'Google Cloud' },
  { title: 'The Basics of Google Cloud Compute Skill Badge', issuer: 'Google Cloud', date: 'Mar 2025', id: '', group: 'Google Cloud' },
  { title: 'Build a Secure Google Cloud Network Skill Badge', issuer: 'Google Cloud', date: 'Apr 2024', id: '', group: 'Google Cloud' },
  { title: 'Implement Load Balancing on Compute Engine Skill Badge', issuer: 'Google Cloud', date: 'Apr 2024', id: '', group: 'Google Cloud' },
  { title: 'Prepare Data for ML APIs on Google Cloud Skill Badge', issuer: 'Google Cloud', date: 'Apr 2024', id: '', group: 'Google Cloud' },
  { title: 'Set Up an App Dev Environment on Google Cloud Skill Badge', issuer: 'Google Cloud', date: 'Apr 2024', id: '', group: 'Google Cloud' },
  { title: 'Google Cloud Computing Foundations Certificate', issuer: 'Google Cloud', date: 'Apr 2024', id: '', group: 'Google Cloud' },
  { title: 'Exploring C', issuer: 'University of Michigan', date: 'Jun 2025', id: 'O5051F06NJ4B', group: 'University of Michigan' },
  { title: 'Data Structures in C', issuer: 'University of Michigan', date: 'Jun 2025', id: 'H0ENPECYPWB7', group: 'University of Michigan' },
  { title: 'Introduction to HTML5', issuer: 'University of Michigan', date: 'Jun 2025', id: '52GY31OKT3RF', group: 'University of Michigan' },
  { title: 'Programming in C', issuer: 'University of Michigan', date: 'Jun 2025', id: '7ODN9VYUVS3A', group: 'University of Michigan' },
  { title: 'Experiencing Design: Deepening Your Design Thinking Practice', issuer: 'University of Virginia', date: 'Jun 2025', id: '9A5JQN6QDJAX', group: 'University of Virginia' },
  { title: 'Design Thinking: Insights to Inspiration', issuer: 'University of Virginia', date: 'Jun 2025', id: 'K8XLS9TRAZS5', group: 'University of Virginia' },
  { title: 'Design Thinking: Discovery Tools', issuer: 'United Latino Students Association / UVA', date: 'May 2025', id: 'MIRHESIONY3C', group: 'University of Virginia' },
  { title: 'Design Thinking: Ideas to Action', issuer: 'United Latino Students Association / UVA', date: 'May 2025', id: '9C79UF7AAC1B', group: 'University of Virginia' },
  { title: 'Design Thinking for Innovation', issuer: 'University of Virginia', date: 'Feb 2025', id: '', group: 'University of Virginia' },
  { title: 'Introducing the High Tech Industry - Record of Achievement', issuer: 'SAP', date: 'Jun 2025', id: '', group: 'Open University / Other' },
  { title: 'Artificial Intelligence Essentials V2', issuer: 'Coursera', date: 'Feb 2025', id: '', group: 'Open University / Other' },
  { title: 'Active Listening: Enhancing Communication Skills', issuer: 'Coursera', date: 'Feb 2025', id: '', group: 'Open University / Other' },
  { title: 'General Chemistry: Concept Development and Application', issuer: 'Rice University', date: 'Completed', id: '', group: 'Open University / Other' }
];

const CERT_FILTERS = [
  'All',
  'Google',
  'IBM',
  'Microsoft',
  'Forage',
  'Google Cloud',
  'University of Michigan',
  'University of Virginia',
  'OPSWAT',
  'NASSCOM / NSDC',
  'Open University / Other'
];

// ============================================================================
// UI UTILITY 1: SCROLL-REVEAL WRAPPER (INTERSECTION OBSERVER)
// ============================================================================
function Reveal({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out will-change-transform ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-7'
      } ${className}`}
    >
      {children}
    </div>
  );
}

// ============================================================================
// UI UTILITY 2: INTERACTIVE 3D TILT CARD WITH SPOTLIGHT GLOW & IDLE FLOAT
// ============================================================================
function TiltCard({
  children,
  maxTilt = 8,
  scale = 1.02,
  floatIdle = false,
  className = '',
  spotlight = true
}) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, sx: 50, sy: 50, hovering: false });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const ry = (px - 0.5) * 2 * maxTilt;
    const rx = (0.5 - py) * 2 * maxTilt;
    setTilt({ rx, ry, sx: px * 100, sy: py * 100, hovering: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, sx: 50, sy: 50, hovering: false });
  };

  return (
    <div
      className={`${floatIdle ? 'animate-float-gentle' : ''} ${className}`}
      style={{ perspective: '1000px' }}
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: tilt.hovering
            ? `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale3d(${scale}, ${scale}, ${scale})`
            : 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
          transformStyle: 'preserve-3d',
          transition: tilt.hovering
            ? 'transform 0.12s ease-out'
            : 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)'
        }}
        className="relative w-full h-full will-change-transform"
      >
        {spotlight && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-px rounded-[inherit] transition-opacity duration-300 z-20"
            style={{
              opacity: tilt.hovering ? 1 : 0,
              background: `radial-gradient(280px circle at ${tilt.sx}% ${tilt.sy}%, rgba(245, 166, 35, 0.22), transparent 65%)`
            }}
          />
        )}
        {children}
      </div>
    </div>
  );
}

// ============================================================================
// UI UTILITY 3: SUBTLE DESKTOP GOLDEN CURSOR HALO (HIDDEN ON TOUCH DEVICES)
// ============================================================================
function CursorHalo() {
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) {
      return;
    }
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    let mx = -100, my = -100;
    let rx = -100, ry = -100;
    let animId;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
    };
    const onOver = (e) => {
      if (e.target.closest('a, button, input, textarea, .flip-scene')) {
        ring.classList.add('cursor-expanded');
      }
    };
    const onOut = (e) => {
      if (e.target.closest('a, button, input, textarea, .flip-scene')) {
        ring.classList.remove('cursor-expanded');
      }
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);
    document.addEventListener('mouseout', onOut);

    const loop = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      animId = requestAnimationFrame(loop);
    };
    loop();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
      document.removeEventListener('mouseout', onOut);
    };
  }, []);

  return (
    <>
      <div ref={ringRef} className="cursor-halo-ring" aria-hidden="true" />
      <div ref={dotRef} className="cursor-halo-dot" aria-hidden="true" />
    </>
  );
}

// ============================================================================
// CANVAS COMPONENT 0: FULL-VIEWPORT ANIMATED 3D GEOMETRIC BACKGROUND
// Renders 12 true 3D wireframe shapes (cubes, torus rings, geodesic spheres,
// octahedrons & pyramids) + 55 glowing golden particles + multi-layer parallax
// ============================================================================
function Animated3DBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    // Geometry builders in unit 3D space
    const buildCube = () => {
      const v = [
        [-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1],
        [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]
      ];
      const e = [
        [0, 1], [1, 2], [2, 3], [3, 0],
        [4, 5], [5, 6], [6, 7], [7, 4],
        [0, 4], [1, 5], [2, 6], [3, 7]
      ];
      return { v, e };
    };

    const buildOctahedron = () => {
      const v = [
        [0, 1.3, 0], [0, -1.3, 0],
        [1, 0, 0], [-1, 0, 0],
        [0, 0, 1], [0, 0, -1]
      ];
      const e = [
        [0, 2], [0, 3], [0, 4], [0, 5],
        [1, 2], [1, 3], [1, 4], [1, 5],
        [2, 4], [4, 3], [3, 5], [5, 2]
      ];
      return { v, e };
    };

    const buildTorus = (R = 1.0, r = 0.34, segU = 16, segV = 8) => {
      const v = [];
      const e = [];
      for (let i = 0; i < segU; i++) {
        const u = (i / segU) * Math.PI * 2;
        for (let j = 0; j < segV; j++) {
          const w = (j / segV) * Math.PI * 2;
          v.push([
            (R + r * Math.cos(w)) * Math.cos(u),
            (R + r * Math.cos(w)) * Math.sin(u),
            r * Math.sin(w)
          ]);
          const idx = i * segV + j;
          const nextU = ((i + 1) % segU) * segV + j;
          const nextV = i * segV + ((j + 1) % segV);
          e.push([idx, nextU], [idx, nextV]);
        }
      }
      return { v, e };
    };

    const buildGeodesic = () => {
      const t = (1 + Math.sqrt(5)) / 2;
      const raw = [
        [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
        [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
        [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1]
      ];
      const v = raw.map(([x, y, z]) => {
        const l = Math.hypot(x, y, z);
        return [x / l, y / l, z / l];
      });
      const e = [];
      for (let i = 0; i < v.length; i++) {
        for (let j = i + 1; j < v.length; j++) {
          const d = Math.hypot(v[i][0] - v[j][0], v[i][1] - v[j][1], v[i][2] - v[j][2]);
          if (d < 1.15) e.push([i, j]);
        }
      }
      return { v, e };
    };

    const geometries = {
      cube: buildCube(),
      octa: buildOctahedron(),
      torus: buildTorus(),
      sphere: buildGeodesic()
    };

    const shapeSpecs = [
      { type: 'torus', x: 0.12, y: 0.18, depth: 0.9, size: 54, color: '245, 166, 35' },
      { type: 'cube', x: 0.86, y: 0.15, depth: 0.7, size: 44, color: '245, 166, 35' },
      { type: 'sphere', x: 0.9, y: 0.48, depth: 1.1, size: 58, color: '255, 184, 77' },
      { type: 'octa', x: 0.08, y: 0.56, depth: 0.8, size: 46, color: '16, 185, 129' },
      { type: 'torus', x: 0.78, y: 0.82, depth: 1.0, size: 52, color: '245, 166, 35' },
      { type: 'cube', x: 0.22, y: 0.85, depth: 0.6, size: 38, color: '245, 166, 35' },
      { type: 'sphere', x: 0.48, y: 0.1, depth: 0.5, size: 36, color: '245, 166, 35' },
      { type: 'octa', x: 0.62, y: 0.34, depth: 0.55, size: 34, color: '245, 166, 35' },
      { type: 'cube', x: 0.34, y: 0.42, depth: 0.45, size: 30, color: '20, 184, 166' },
      { type: 'torus', x: 0.52, y: 0.72, depth: 0.65, size: 42, color: '255, 184, 77' },
      { type: 'octa', x: 0.92, y: 0.78, depth: 0.5, size: 32, color: '245, 166, 35' },
      { type: 'sphere', x: 0.15, y: 0.36, depth: 0.55, size: 34, color: '245, 166, 35' }
    ];

    const shapes = shapeSpecs.map((s, idx) => ({
      ...s,
      geo: geometries[s.type],
      rx: Math.random() * Math.PI * 2,
      ry: Math.random() * Math.PI * 2,
      rz: Math.random() * Math.PI * 2,
      vrx: (Math.random() * 0.004 + 0.002) * (idx % 2 === 0 ? 1 : -1),
      vry: (Math.random() * 0.005 + 0.0025) * (idx % 3 === 0 ? 1 : -1),
      vrz: (Math.random() * 0.003 + 0.001) * (idx % 2 === 0 ? -1 : 1),
      phase: Math.random() * Math.PI * 2,
      driftAmpX: 16 + Math.random() * 20,
      driftAmpY: 18 + Math.random() * 24,
      driftSpeed: 0.00035 + Math.random() * 0.00025
    }));

    const dust = Array.from({ length: 55 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -(Math.random() * 0.00022 + 0.00006),
      r: Math.random() * 1.8 + 0.7,
      depth: Math.random() * 0.8 + 0.2,
      phase: Math.random() * Math.PI * 2
    }));

    let targetMX = 0, targetMY = 0;
    let curMX = 0, curMY = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const onMouseMove = (e) => {
      targetMX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);

    const draw = (time) => {
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Smooth lerp for mouse parallax
      curMX += (targetMX - curMX) * 0.05;
      curMY += (targetMY - curMY) * 0.05;

      // 1. Render glowing floating golden dust particles
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < -0.02) d.x = 1.02;
        if (d.x > 1.02) d.x = -0.02;
        if (d.y < -0.02) d.y = 1.02;

        const px = d.x * w + curMX * d.depth * 26;
        const py = d.y * h + curMY * d.depth * 26;
        const pulse = 0.35 + 0.35 * Math.sin(time * 0.0015 + d.phase);

        const grad = ctx.createRadialGradient(px, py, 0, px, py, d.r * 4.5);
        grad.addColorStop(0, `rgba(255, 184, 77, ${pulse * 0.75})`);
        grad.addColorStop(1, 'rgba(245, 166, 35, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(px, py, d.r * 4.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // 2. Render 12 continuously rotating & floating 3D wireframe shapes
      for (let i = 0; i < shapes.length; i++) {
        const s = shapes[i];
        s.rx += s.vrx;
        s.ry += s.vry;
        s.rz += s.vrz;

        const cx =
          s.x * w +
          Math.sin(time * s.driftSpeed + s.phase) * s.driftAmpX +
          curMX * s.depth * 36;
        const cy =
          s.y * h +
          Math.cos(time * s.driftSpeed * 0.85 + s.phase) * s.driftAmpY +
          curMY * s.depth * 36;

        const cosX = Math.cos(s.rx), sinX = Math.sin(s.rx);
        const cosY = Math.cos(s.ry), sinY = Math.sin(s.ry);
        const cosZ = Math.cos(s.rz), sinZ = Math.sin(s.rz);

        const projected = s.geo.v.map(([vx, vy, vz]) => {
          // Rotate X
          const y1 = vy * cosX - vz * sinX;
          const z1 = vy * sinX + vz * cosX;
          // Rotate Y
          const x2 = vx * cosY + z1 * sinY;
          const z2 = -vx * sinY + z1 * cosY;
          // Rotate Z
          const x3 = x2 * cosZ - y1 * sinZ;
          const y3 = x2 * sinZ + y1 * cosZ;

          const persp = 3.2 / (3.2 - z2 * 0.55);
          return [cx + x3 * s.size * persp, cy + y3 * s.size * persp];
        });

        const pulseAlpha = 0.14 + 0.1 * Math.sin(time * 0.001 + s.phase);
        const finalAlpha = Math.min(0.32, pulseAlpha * (0.7 + s.depth * 0.45));

        ctx.strokeStyle = `rgba(${s.color}, ${finalAlpha.toFixed(3)})`;
        ctx.lineWidth = s.depth > 0.85 ? 1.15 : 0.85;
        ctx.beginPath();
        for (let eIdx = 0; eIdx < s.geo.e.length; eIdx++) {
          const [a, b] = s.geo.e[eIdx];
          ctx.moveTo(projected[a][0], projected[a][1]);
          ctx.lineTo(projected[b][0], projected[b][1]);
        }
        ctx.stroke();
      }

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}

// ============================================================================
// CANVAS COMPONENT 1: STAGE 1 GOLDEN CONSTELLATION NETWORK
// ============================================================================
function IntroConstellationCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let mouse = { x: -999, y: -999 };
    let particles = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const count = Math.min(75, Math.floor(window.innerWidth / 18));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.5 + 0.7
      }));
    };

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMouseMove);

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130 && dist > 0) {
          p.x += (dx / dist) * 0.6;
          p.y += (dy / dist) * 0.6;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(245, 166, 35, 0.65)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const d = Math.hypot(p.x - p2.x, p.y - p2.y);
          if (d < 135) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(245, 166, 35, ${(1 - d / 135) * 0.18})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

// ============================================================================
// CANVAS COMPONENT 2: HERO 3D MORPHING GOLDEN PARTICLE CANVAS (~1,800 pts)
// ============================================================================
function MorphingParticleCanvas() {
  const canvasRef = useRef(null);
  const [shapeName, setShapeName] = useState('SPHERE');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const COUNT = 1800;
    const SHAPES = ['SPHERE', 'TORUS KNOT', 'CUBE'];
    let currentShape = 0;

    const pts = Array.from({ length: COUNT }, (_, i) => {
      // 0: Sphere
      const phi = Math.acos(1 - (2 * (i + 0.5)) / COUNT);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const sx = Math.sin(phi) * Math.cos(theta);
      const sy = Math.sin(phi) * Math.sin(theta);
      const sz = Math.cos(phi);

      // 1: Torus Knot / Infinity Ribbon (p=2, q=3)
      const t = (i / COUNT) * Math.PI * 2 * 3;
      const rTube = 0.22 * (Math.random() * 0.8 + 0.2);
      const aTube = Math.random() * Math.PI * 2;
      const rK = 0.64 + 0.26 * Math.cos(3 * t);
      const tx = rK * Math.cos(2 * t) + Math.cos(aTube) * rTube;
      const ty = rK * Math.sin(2 * t) + Math.sin(aTube) * rTube;
      const tz = 0.34 * Math.sin(3 * t) + Math.sin(aTube) * rTube * 0.5;

      // 2: Cube
      const face = i % 6;
      const u = (Math.random() - 0.5) * 1.6;
      const v = (Math.random() - 0.5) * 1.6;
      const h = 0.8;
      let cx = u, cy = v, cz = h;
      if (face === 1) cz = -h;
      else if (face === 2) { cx = h; cy = u; cz = v; }
      else if (face === 3) { cx = -h; cy = u; cz = v; }
      else if (face === 4) { cx = u; cy = h; cz = v; }
      else if (face === 5) { cx = u; cy = -h; cz = v; }

      return {
        targets: [[sx, sy, sz], [tx, ty, tz], [cx, cy, cz]],
        x: sx, y: sy, z: sz,
        size: Math.random() * 1.3 + 0.65,
        bright: Math.random() > 0.65
      };
    });

    const shapeInterval = setInterval(() => {
      currentShape = (currentShape + 1) % 3;
      setShapeName(SHAPES[currentShape]);
    }, 5000);

    let hover = false;
    let mx = 0, my = 0;
    let rotY = 0, rotX = 0.25;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      if (rect.width > 0) {
        canvas.width = rect.width;
        canvas.height = rect.height;
      }
    };

    const onEnter = () => { hover = true; };
    const onLeave = () => { hover = false; };
    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mx = e.clientX - rect.left;
      my = e.clientY - rect.top;
    };

    resize();
    window.addEventListener('resize', resize);
    canvas.addEventListener('mouseenter', onEnter);
    canvas.addEventListener('mouseleave', onLeave);
    canvas.addEventListener('mousemove', onMove);

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      if (w > 0 && h > 0) {
        const rad = Math.min(w, h) * 0.36;
        ctx.clearRect(0, 0, w, h);

        rotY += 0.0055;
        rotX += 0.002;
        const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

        if (hover) {
          const grad = ctx.createRadialGradient(mx, my, 4, mx, my, 85);
          grad.addColorStop(0, 'rgba(245, 166, 35, 0.16)');
          grad.addColorStop(1, 'rgba(245, 166, 35, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(mx, my, 85, 0, Math.PI * 2);
          ctx.fill();
        }

        for (let i = 0; i < COUNT; i++) {
          const pt = pts[i];
          const [tx, ty, tz] = pt.targets[currentShape];
          pt.x += (tx - pt.x) * 0.055;
          pt.y += (ty - pt.y) * 0.055;
          pt.z += (tz - pt.z) * 0.055;

          const x1 = pt.x * cosY - pt.z * sinY;
          const z1 = pt.z * cosY + pt.x * sinY;
          const y2 = pt.y * cosX - z1 * sinX;
          const z2 = z1 * cosX + pt.y * sinX;

          const scale = 2.7 / (2.7 - z2 * 0.75);
          let px = w / 2 + x1 * rad * scale;
          let py = h / 2 + y2 * rad * scale;

          if (hover) {
            const dx = px - mx;
            const dy = py - my;
            const dist = Math.hypot(dx, dy);
            if (dist < 85 && dist > 0) {
              const force = (1 - dist / 85) * 34;
              px += (dx / dist) * force;
              py += (dy / dist) * force;
            }
          }

          const alpha = Math.max(0.15, (z2 + 1.35) / 2.35);
          ctx.beginPath();
          ctx.arc(px, py, pt.size * scale, 0, Math.PI * 2);
          ctx.fillStyle = pt.bright
            ? `rgba(255, 184, 77, ${alpha * 0.95})`
            : `rgba(245, 166, 35, ${alpha * 0.78})`;
          ctx.fill();
        }
      }
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      clearInterval(shapeInterval);
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mouseenter', onEnter);
      canvas.removeEventListener('mouseleave', onLeave);
      canvas.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <div className="relative w-full max-w-[430px] aspect-square mx-auto">
      <canvas ref={canvasRef} className="w-full h-full cursor-crosshair" />
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[#120F0B]/90 border border-[#F5A623]/25 text-[10px] font-mono uppercase tracking-[0.2em] text-[#A39A8E] pointer-events-none whitespace-nowrap">
        <span className="text-[#F5A623] font-semibold">{shapeName}</span> · Hover to Repel
      </div>
    </div>
  );
}

// ============================================================================
// CANVAS COMPONENT 3: 3D DRAG-TO-ROTATE GOLDEN SKILL GLOBE (19 VERIFIED SKILLS)
// ============================================================================
function SkillGlobeCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const nodes = GLOBE_SKILLS.map((label, i) => {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / GLOBE_SKILLS.length);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return {
        label,
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.sin(phi) * Math.sin(theta),
        z: Math.cos(phi)
      };
    });

    let rotY = 0, rotX = 0.22;
    let velY = 0.0038, velX = 0;
    let dragging = false;
    let lastX = 0, lastY = 0;

    const resize = () => {
      const rect = canvas.parentElement.getBoundingClientRect();
      if (rect.width > 0) {
        canvas.width = rect.width;
        canvas.height = rect.height;
      }
    };

    const startDrag = (x, y) => { dragging = true; lastX = x; lastY = y; };
    const moveDrag = (x, y) => {
      if (!dragging) return;
      velY = (x - lastX) * 0.0045;
      velX = (y - lastY) * 0.0045;
      lastX = x;
      lastY = y;
    };
    const endDrag = () => { dragging = false; };

    const onMouseDown = (e) => startDrag(e.clientX, e.clientY);
    const onMouseMove = (e) => moveDrag(e.clientX, e.clientY);
    const onTouchStart = (e) => {
      if (e.touches[0]) startDrag(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onTouchMove = (e) => {
      if (e.touches[0]) moveDrag(e.touches[0].clientX, e.touches[0].clientY);
    };

    resize();
    window.addEventListener('resize', resize);
    canvas.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', endDrag);
    canvas.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', endDrag);

    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      if (w > 0 && h > 0) {
        const cx = w / 2, cy = h / 2;
        const r = Math.min(w, h) * 0.37;
        ctx.clearRect(0, 0, w, h);

        rotY += velY;
        rotX += velX;
        if (!dragging) {
          velY += (0.0038 - velY) * 0.04;
          velX *= 0.94;
        }

        // Geodesic wireframe rings
        ctx.strokeStyle = 'rgba(245, 166, 35, 0.14)';
        ctx.lineWidth = 1;
        ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx, cy, r, r * 0.34, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx, cy, r * 0.38, r, 0, 0, Math.PI * 2); ctx.stroke();

        const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

        const proj = nodes.map((n) => {
          const x1 = n.x * cosY - n.z * sinY;
          const z1 = n.z * cosY + n.x * sinY;
          const y2 = n.y * cosX - z1 * sinX;
          const z2 = z1 * cosX + n.y * sinX;
          const scale = 2.5 / (2.5 - z2 * 0.72);
          return { label: n.label, px: cx + x1 * r * scale, py: cy + y2 * r * scale, z: z2, scale };
        }).sort((a, b) => a.z - b.z);

        // Connecting golden lines
        for (let i = 0; i < proj.length; i++) {
          for (let j = i + 1; j < proj.length; j++) {
            const d = Math.hypot(proj[i].px - proj[j].px, proj[i].py - proj[j].py);
            if (d < r * 0.82) {
              ctx.beginPath();
              ctx.moveTo(proj[i].px, proj[i].py);
              ctx.lineTo(proj[j].px, proj[j].py);
              ctx.strokeStyle = 'rgba(245, 166, 35, 0.08)';
              ctx.stroke();
            }
          }
        }

        // Floating skill pills
        proj.forEach((p) => {
          const alpha = Math.max(0.28, (p.z + 1.2) / 2.2);
          const fs = Math.max(9, Math.round(11 * p.scale));
          ctx.font = `600 ${fs}px "JetBrains Mono", monospace`;
          const tw = ctx.measureText(p.label).width;
          const bw = tw + 18;
          const bh = fs + 12;

          ctx.fillStyle = `rgba(18, 15, 11, ${alpha * 0.94})`;
          ctx.strokeStyle = `rgba(245, 166, 35, ${alpha * 0.55})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          if (ctx.roundRect) {
            ctx.roundRect(p.px - bw / 2, p.py - bh / 2, bw, bh, 999);
          } else {
            ctx.rect(p.px - bw / 2, p.py - bh / 2, bw, bh);
          }
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = p.z > 0.2 ? `rgba(255, 184, 77, ${alpha})` : `rgba(247, 244, 239, ${alpha})`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(p.label, p.px, p.py + 0.5);
        });
      }
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', endDrag);
      canvas.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', endDrag);
    };
  }, []);

  return (
    <div className="relative rounded-3xl glass-panel p-4 sm:p-6 overflow-hidden">
      <div className="w-full h-[350px] sm:h-[420px] relative">
        <canvas ref={canvasRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
      </div>
      <div className="text-center text-[11px] font-mono uppercase tracking-[0.2em] text-[#A39A8E] mt-1">
        Drag to rotate · <span className="text-[#F5A623]">19 verified technical skills</span>
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  // Stage state: false = Stage 1 (Intro 01/02), true = Stage 2 (Main 02/02)
  const [entered, setEntered] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  // Synced Portrait Photo (Photograph.webp -> Photograph_2.jpeg -> Monogram + localStorage override)
  const [photoSrc, setPhotoSrc] = useState(PROFILE.defaultPhoto);
  const [photoError, setPhotoError] = useState(false);
  const fileInputRef = useRef(null);

  // Interactive UI states
  const [roleIdx, setRoleIdx] = useState(0);
  const [activeSection, setActiveSection] = useState('home');
  const [flippedCards, setFlippedCards] = useState({});
  const [certSearch, setCertSearch] = useState('');
  const [certFilter, setCertFilter] = useState('All');
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [skillTab, setSkillTab] = useState('All Stack');
  const [showYuvaModal, setShowYuvaModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [emailError, setEmailError] = useState('');
 const [formError, setFormError] = useState('');
 const [isSending, setIsSending] = useState(false);
  const [toast, setToast] = useState('');
  const toastTimerRef = useRef(null);

  const triggerToast = (msg) => {
    setToast(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToast(''), 2800);
  };

  const copyToClipboard = (text, label = 'Copied') => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      triggerToast(`${label}: ${text}`);
    } catch {
      triggerToast('Copy unavailable in this browser.');
    }
  };

  const handlePhotoError = () => {
    if (photoSrc === PROFILE.defaultPhoto && PROFILE.fallbackPhoto !== PROFILE.defaultPhoto) {
      setPhotoSrc(PROFILE.fallbackPhoto);
    } else {
      setPhotoError(true);
    }
  };

  // Load saved photo from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('mmh_portfolio_photo_webp');
      if (saved) {
        setPhotoSrc(saved);
        setPhotoError(false);
      }
    } catch {
      // ignore storage restrictions
    }
  }, []);

  // Handle Enter key on Stage 1
  const handleEnterPortfolio = () => {
    if (transitioning || entered) return;
    setTransitioning(true);
    setTimeout(() => {
      setEntered(true);
      setTransitioning(false);
      window.scrollTo({ top: 0, behavior: 'instant' });
    }, 320);
  };

  useEffect(() => {
    if (entered) return;
    const onKeyDown = (e) => {
      if (e.key === 'Enter') handleEnterPortfolio();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [entered, transitioning]);

  // Rotate Hero role every 3.2 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % PROFILE.rotatingRoles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  // Scroll-spy for Bottom Glass Dock
  useEffect(() => {
    if (!entered) return;
    const sections = ['home', 'about', 'experience', 'projects', 'skills', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-30% 0px -55% 0px' }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [entered]);

  // Photo Upload Handler
const handlePhotoUpload = (e) => {
  const file = e.target.files && e.target.files[0];
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const dataUrl = ev.target.result;
    setPhotoSrc(dataUrl);
    setPhotoError(false);
    try {
      localStorage.setItem('mmh_portfolio_photo_webp', dataUrl);
    } catch {
      // ignore quota errors
    }
    triggerToast('Photo updated & synced across Intro and About!');
  };
  reader.readAsDataURL(file);
};


  // Filtered Certificates
  const filteredCertificates = useMemo(() => {
    const q = certSearch.trim().toLowerCase();
    return CERTIFICATES.filter((c) => {
      const matchGroup = certFilter === 'All' || c.group === certFilter;
      const matchQuery =
        !q ||
        c.title.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q);
      return matchGroup && matchQuery;
    });
  }, [certFilter, certSearch]);

  const visibleCertificates = useMemo(() => {
    if (showAllCerts || certSearch.trim().length > 0) return filteredCertificates;
    return filteredCertificates.slice(0, 9);
  }, [filteredCertificates, showAllCerts, certSearch]);

  // Filtered Skill Categories
  const visibleSkillPanels = useMemo(() => {
    if (skillTab === 'All Stack') return SKILL_CATEGORIES;
    return SKILL_CATEGORIES.filter((cat) => cat.id === skillTab);
  }, [skillTab]);

  // Contact Form Submit
// 1. Universal Email Format Validator (Gmail, Yahoo, Outlook, Hotmail, Custom Domains)
  const isValidEmail = (email) => {
    const trimmed = email.trim();
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
  };

  // 2. Detect Random / Gibberish Keyboard-Mash Text (e.g., "jdjbecbwcbfkw")
  const looksLikeGibberish = (text) => {
    const cleaned = text.trim();
    if (!cleaned) return false;
    return /[bcdfghjklmnpqrstvwxyz]{6,}/i.test(cleaned) || /(.)\1{4,}/.test(cleaned);
  };

  // 3. Updated Contact Form Submit (Direct EmailJS — No Mail App)
 const handleContactSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedSubject = formState.subject.trim();
    const trimmedMessage = formState.message.trim();

    setEmailError('');
    setFormError('');

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setFormError('Please fill in all required fields before sending your message.');
      return;
    }

    if (!isValidEmail(trimmedEmail)) {
      setEmailError('Please enter a valid email address.');
      setFormError('Please enter a valid email address (for example: name@domain.com).');
      return;
    }

    const emailLocalPart = trimmedEmail.split('@')[0];
    if (
      trimmedName.length < 2 ||
      looksLikeGibberish(trimmedName) ||
      looksLikeGibberish(emailLocalPart) ||
      looksLikeGibberish(trimmedSubject) ||
      looksLikeGibberish(trimmedMessage)
    ) {
      setFormError(
        'Please enter a valid name, email, subject, and meaningful message. Random or gibberish text cannot be sent.'
      );
      return;
    }

    if (trimmedMessage.length < 10) {
      setFormError('Your message is too short. Please write at least 10 characters.');
      return;
    }

    setIsSending(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          subject: trimmedSubject,
          message: trimmedMessage
        })
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data?.error || 'SMTP send failed');
      }

      setFormError('');
      triggerToast('Message sent successfully!');
      setFormState({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('Contact API error:', error);
      setFormError(
        'Unable to send email through the mail server right now. Please verify SMTP credentials or contact directly via email.'
      );
      triggerToast('Message failed. Please try again.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0A0806] text-[#F7F4EF] font-sans selection:bg-[#F5A623]/30 selection:text-[#FFB84D]">
      {/* Custom Styles for Obsidian & Warm Gold Design System */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&family=Space+Grotesk:wght@600;700&display=swap');

        html { scroll-behavior: smooth; }
        body { background-color: #0A0806; font-family: 'Inter', system-ui, sans-serif; }
        h1, h2, h3, .font-display { font-family: 'Plus Jakarta Sans', 'Space Grotesk', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }

        .glass-panel {
          background: rgba(22, 18, 13, 0.72);
          border: 1px solid rgba(255, 232, 194, 0.09);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          transition: border-color 0.28s ease, box-shadow 0.28s ease, transform 0.28s ease;
        }
        .glass-panel:hover {
          border-color: rgba(245, 166, 35, 0.38);
          box-shadow: 0 16px 40px -14px rgba(245, 166, 35, 0.2);
        }

        .glass-dock {
          background: rgba(26, 21, 16, 0.88);
          border: 1px solid rgba(245, 166, 35, 0.25);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          box-shadow: 0 14px 44px rgba(0, 0, 0, 0.75), 0 0 24px rgba(245, 166, 35, 0.08);
        }

        /* Subtle Desktop Cursor Halo */
        .cursor-halo-ring, .cursor-halo-dot {
          position: fixed;
          top: 0;
          left: 0;
          pointer-events: none;
          z-index: 9999;
          border-radius: 9999px;
          display: none;
        }
        .cursor-halo-ring {
          width: 28px;
          height: 28px;
          border: 1.5px solid rgba(245, 166, 35, 0.6);
          box-shadow: 0 0 14px rgba(245, 166, 35, 0.2);
          transition: width 0.2s ease, height 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
        }
        .cursor-halo-ring.cursor-expanded {
          width: 44px;
          height: 44px;
          background-color: rgba(245, 166, 35, 0.12);
          border-color: #FFB84D;
        }
        .cursor-halo-dot {
          width: 5px;
          height: 5px;
          background-color: #F5A623;
          box-shadow: 0 0 8px #F5A623;
        }
        @media (pointer: fine) {
          .cursor-halo-ring, .cursor-halo-dot { display: block; }
        }

        /* Gentle Continuous Floating Animation */
        @keyframes floatGentle {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-9px); }
        }
        .animate-float-gentle {
          animation: floatGentle 6s ease-in-out infinite;
        }

        /* Role Slide-Fade Animation */
        @keyframes roleFadeIn {
          0% { opacity: 0; transform: translateY(8px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-role-fade {
          animation: roleFadeIn 0.45s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        /* Primary Button Shimmer */
        .btn-gold-shimmer {
          position: relative;
          overflow: hidden;
        }
        .btn-gold-shimmer::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 60%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.35), transparent);
          transform: skewX(-20deg);
          transition: left 0.65s ease;
        }
        .btn-gold-shimmer:hover::after {
          left: 140%;
        }

        @keyframes orbit-cw { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes orbit-ccw { from { transform: rotate(360deg); } to { transform: rotate(0deg); } }
        .animate-orbit-cw { animation: orbit-cw 24s linear infinite; }
        .animate-orbit-ccw { animation: orbit-ccw 32s linear infinite; }

        @keyframes marquee-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee-scroll 40s linear infinite;
        }
        .marquee-track:hover { animation-play-state: paused; }

        .flip-scene { perspective: 1100px; }
        .flip-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transition: transform 0.6s cubic-bezier(0.23, 1, 0.32, 1);
        }
        .flip-scene:hover .flip-inner,
        .flip-scene.flipped .flip-inner {
          transform: rotateY(180deg);
        }
        .flip-face {
          position: absolute;
          inset: 0;
          backface-visibility: hidden;
          -webkit-backface-visibility: hidden;
          border-radius: 1rem;
        }
        .flip-back {
          transform: rotateY(180deg);
          background: linear-gradient(135deg, #F5A623 0%, #FFB84D 100%);
          color: #0A0806;
        }

        .watermark-num {
          font-family: 'JetBrains Mono', monospace;
          -webkit-text-stroke: 1px rgba(245, 166, 35, 0.14);
          color: transparent;
          user-select: none;
        }
        .outline-num {
          font-family: 'JetBrains Mono', monospace;
          -webkit-text-stroke: 1.2px rgba(245, 166, 35, 0.48);
          color: transparent;
        }
      `}</style>

      {/* Subtle Desktop Golden Cursor Halo */}
      <CursorHalo />

      {/* Hidden File Input for Synced Local Photo Upload */}
<input
  ref={fileInputRef}
  type="file"
  accept="image/*"
  onChange={handlePhotoUpload}
  className="hidden"
/>

      {/* ==================================================================== */}
      {/* STAGE 1 — FULL-SCREEN INTERACTIVE INTRO (01 / 02)                    */}
      {/* ==================================================================== */}
      {!entered && (
        <section
          className={`fixed inset-0 z-50 bg-[#0A0806] flex flex-col justify-between overflow-y-auto transition-all duration-500 ${
            transitioning ? 'opacity-0 scale-[1.03]' : 'opacity-100 scale-100'
          }`}
        >
          <IntroConstellationCanvas />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(circle at 25% 50%, rgba(245, 166, 35, 0.11) 0%, rgba(10, 8, 6, 0) 58%)'
            }}
          />

          {/* Top Bar */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 pt-6 sm:pt-8 flex items-center justify-between">
            <div className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-[#F7F4EF] select-none">
              {PROFILE.monogram}
              <span className="text-[#F5A623]">.</span>
            </div>
          </div>

          {/* Center 2-Column Composition */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 py-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left: Dynamic Floating + 3D Tilt Circular Portrait with Orbiting Golden Ring + 3 Dots */}
            <div className="lg:col-span-5 flex items-center justify-center">
              <TiltCard
                maxTilt={10}
                scale={1.03}
                floatIdle={true}
                spotlight={true}
                className="w-[260px] h-[260px] sm:w-[340px] sm:h-[340px] lg:w-[375px] lg:h-[375px] rounded-full"
              >
                <div className="relative w-full h-full flex items-center justify-center group rounded-full">
                  <div className="absolute inset-0 rounded-full bg-[#F5A623]/14 blur-3xl pointer-events-none" />

                  {/* Outer Rotating Dashed/Glowing Orbit Ring with 3 Orbiting Gold Dots */}
                  <div className="absolute -inset-6 rounded-full border border-dashed border-[#F5A623]/35 animate-orbit-cw pointer-events-none">
                    <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#F5A623] shadow-[0_0_14px_#F5A623]" />
                    <span className="absolute bottom-[14%] left-[4%] w-2.5 h-2.5 rounded-full bg-[#FFB84D] shadow-[0_0_12px_#FFB84D]" />
                    <span className="absolute bottom-[14%] right-[4%] w-2.5 h-2.5 rounded-full bg-[#F5A623] shadow-[0_0_12px_#F5A623]" />
                  </div>

                  {/* Inner Counter-Rotating Gold Ring */}
                  <div className="absolute -inset-2 rounded-full border border-[#F5A623]/55 shadow-[0_0_24px_rgba(245,166,35,0.2)] animate-orbit-ccw pointer-events-none" />

                  {/* Portrait Container — Full Available Circle Space */}
                  <div className="relative w-full h-full rounded-full p-1.5 bg-gradient-to-br from-[#F5A623]/55 via-[#1A1510] to-[#F5A623]/15 shadow-2xl">
                    <div className="relative w-full h-full rounded-full overflow-hidden bg-[#120F0B] border border-[#F5A623]/35 flex items-center justify-center">
                      {!photoError ? (
                        <img
                          src={photoSrc}
                          alt={PROFILE.name}
                          onError={handlePhotoError}
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#1A1510] to-[#0A0806]">
                          <div className="w-20 h-20 rounded-full border border-[#F5A623]/45 bg-[#F5A623]/10 flex items-center justify-center mb-2">
                            <span className="text-3xl font-display font-bold text-[#F5A623]">MMH</span>
                          </div>
                          <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#A39A8E]">
                            Mir Mosaraf
                          </span>
                        </div>
                      )}

                      
                       
                   
                      
                    </div>
                  </div>
                </div>
              </TiltCard>
            </div>

            {/* Right: Headline, Identity, Role Pill, Objective & CTA */}
            <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#F5A623]/30 bg-[#1A1510]/90 text-[#F5A623] text-[11px] font-mono tracking-[0.18em] uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623] animate-pulse" />
                WELCOME TO MY PORTFOLIO
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[4rem] font-display font-extrabold tracking-tight leading-[1.06] text-[#F7F4EF]">
                A <span className="text-[#F5A623]">Creative</span> Mind.
                <br />A Developer&apos;s <span className="text-[#F5A623]">Vision.</span>
              </h1>

              <div className="space-y-2.5 pt-1">
                <p className="text-lg sm:text-xl text-[#A39A8E]">
                  Hi, I&apos;m{' '}
                  <span className="font-bold text-[#F7F4EF] tracking-wide">
                    MIR MOSARAF HOSSAIN<span className="text-[#F5A623]">.</span>
                  </span>
                </p>
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#1A1510] border border-[#F5A623]/25 text-xs sm:text-sm font-mono text-[#F7F4EF]">
                  <span className="w-2 h-2 rounded-full bg-[#F5A623]" />
                  Software, AI &amp; Data Analytics Developer
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#A39A8E] max-w-xl mx-auto lg:mx-0 leading-relaxed">
                {PROFILE.objective}
              </p>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <button
                  type="button"
                  onClick={handleEnterPortfolio}
                  className="btn-gold-shimmer group inline-flex items-center gap-3 px-7 py-3.5 rounded-full bg-[#F5A623] hover:bg-[#FFB84D] text-[#0A0806] font-bold text-sm tracking-wide shadow-[0_0_28px_rgba(245,166,35,0.35)] hover:shadow-[0_0_38px_rgba(245,166,35,0.55)] transition-all cursor-pointer"
                >
                  <span>Enter My Digital World</span>
                  <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                </button>
                <span className="text-[11px] font-mono uppercase tracking-[0.22em] text-[#6E665C]">
                  PRESS ENTER OR CLICK
                </span>
              </div>

              {/* Mobile Inline Social Links */}
              <div className="flex md:hidden items-center justify-center gap-3 pt-2">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-10 h-10 rounded-full border border-[#F5A623]/25 bg-[#1A1510] flex items-center justify-center text-[#A39A8E] hover:text-[#F5A623]"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-10 h-10 rounded-full border border-[#F5A623]/25 bg-[#1A1510] flex items-center justify-center text-[#A39A8E] hover:text-[#F5A623]"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email"
                  className="w-10 h-10 rounded-full border border-[#F5A623]/25 bg-[#1A1510] flex items-center justify-center text-[#A39A8E] hover:text-[#F5A623]"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right-Edge Vertical Social Rail (Desktop) */}
          <div className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 z-20 flex-col gap-3">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              title="GitHub"
              className="w-11 h-11 rounded-full border border-[#F5A623]/25 bg-[#1A1510]/85 backdrop-blur-md flex items-center justify-center text-[#A39A8E] hover:border-[#F5A623] hover:text-[#F5A623] transition-all"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              title="LinkedIn"
              className="w-11 h-11 rounded-full border border-[#F5A623]/25 bg-[#1A1510]/85 backdrop-blur-md flex items-center justify-center text-[#A39A8E] hover:border-[#F5A623] hover:text-[#F5A623] transition-all"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              title={`Email: ${PROFILE.email}`}
              className="w-11 h-11 rounded-full border border-[#F5A623]/25 bg-[#1A1510]/85 backdrop-blur-md flex items-center justify-center text-[#A39A8E] hover:border-[#F5A623] hover:text-[#F5A623] transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          {/* Bottom Footer Strip */}
          <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 pb-6 sm:pb-8 flex items-center gap-4">
            <span className="text-[11px] font-mono uppercase tracking-[0.24em] text-[#A39A8E] shrink-0">
              SOFTWARE &amp; AI DEVELOPER
            </span>
            <div className="h-px flex-1 bg-gradient-to-r from-[#F5A623]/40 via-[#F5A623]/15 to-transparent" />
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-xs font-mono tracking-widest text-[#F5A623]">
                {transitioning ? '02' : '01'} <span className="text-[#6E665C]">/ 02</span>
              </span>
              <div className="flex items-center gap-1.5">
                <span
                  className={`h-1.5 rounded-full transition-all ${
                    transitioning ? 'w-2 bg-[#6E665C]' : 'w-5 bg-[#F5A623] shadow-[0_0_8px_#F5A623]'
                  }`}
                />
                <span
                  className={`h-1.5 rounded-full transition-all ${
                    transitioning ? 'w-5 bg-[#F5A623] shadow-[0_0_8px_#F5A623]' : 'w-2 bg-[#6E665C]'
                  }`}
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ==================================================================== */}
      {/* STAGE 2 — MAIN SCROLLABLE PORTFOLIO (02 / 02)                        */}
      {/* ==================================================================== */}
      {entered && (
        <div className="relative min-h-screen bg-[#0A0806] overflow-x-hidden">
          {/* Continuous Animated 3D Geometric Background + Parallax + Glowing Particles */}
          <Animated3DBackground />

          {/* Ambient Warm Golden Radial Glows */}
          <div
            className="fixed inset-0 pointer-events-none z-0"
            style={{
              background:
                'radial-gradient(circle at 50% 0%, rgba(245, 166, 35, 0.1) 0%, rgba(10, 8, 6, 0) 55%)'
            }}
          />

          {/* Top Utility Bar */}
          <header className="sticky top-0 z-30 bg-[#0A0806]/80 backdrop-blur-lg border-b border-[rgba(255,232,194,0.09)]">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <a href="#home" className="text-xl font-display font-extrabold tracking-tight text-[#F7F4EF]">
                  {PROFILE.monogram}
                  <span className="text-[#F5A623]">.</span>
                </a>
                <button
                  type="button"
                  onClick={() => setEntered(false)}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border border-[#F5A623]/25 bg-[#1A1510] text-[#A39A8E] hover:text-[#F5A623] hover:border-[#F5A623] transition-all cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                 <span>Intro</span>
                    </button>
                
                
                <a
                  href="#contact"
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold bg-[#F5A623] text-[#0A0806] hover:bg-[#FFB84D] transition-colors"
                >
                  Contact Me
                </a>
              </div>
            </div>
          </header>

          {/* ---------------------------------------------------------------- */}
          {/* 1. #home — HERO SECTION + 3D MORPHING CANVAS + MARQUEE           */}
          {/* ---------------------------------------------------------------- */}
          <section
            id="home"
            className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-14 sm:pt-16 sm:pb-20 min-h-[85vh] flex flex-col justify-center"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Left Column */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-mono tracking-[0.15em] uppercase">
                  <span className="text-[#A39A8E]">MIR MOSARAF HOSSAIN</span>
                  <span className="text-[#6E665C]">/</span>
                  <span key={roleIdx} className="text-[#F5A623] font-semibold animate-role-fade inline-block">
                    {PROFILE.rotatingRoles[roleIdx]}
                  </span>
                </div>

                <h1 className="text-4xl sm:text-6xl lg:text-[4.4rem] font-display font-extrabold tracking-tight leading-[1.05] text-[#F7F4EF]">
                  I build <span className="text-[#F5A623]">digital</span>
                  <br />
                  <span className="text-[#F5A623]">experiences</span> that
                  <br />
                  make an <span className="text-[#F5A623]">impact.</span>
                </h1>

                <p className="text-sm sm:text-base text-[#A39A8E] max-w-xl leading-relaxed">
                  I&apos;m <strong className="text-[#F7F4EF] font-semibold">Mir Mosaraf Hossain</strong>, a BCA student at{' '}
                  <strong className="text-[#F7F4EF] font-semibold">Sister Nivedita University</strong> passionate about Software Development, Artificial Intelligence, and Data Analytics. {PROFILE.objective}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="#projects"
                    className="btn-gold-shimmer group inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5A623] hover:bg-[#FFB84D] text-[#0A0806] font-bold text-sm shadow-[0_0_26px_rgba(245,166,35,0.3)] transition-all"
                  >
                    <span>View Projects</span>
                    <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-[#F5A623]/35 bg-[#1A1510] hover:border-[#F5A623] text-[#F7F4EF] font-semibold text-sm transition-all"
                  >
                    <Mail className="w-4 h-4 text-[#F5A623]" />
                    <span>Contact Me</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#F5A623]" />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="GitHub"
                    className="w-11 h-11 rounded-full border border-[#F5A623]/20 bg-[#1A1510] flex items-center justify-center text-[#A39A8E] hover:border-[#F5A623] hover:text-[#F5A623] transition-all"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="LinkedIn"
                    className="w-11 h-11 rounded-full border border-[#F5A623]/20 bg-[#1A1510] flex items-center justify-center text-[#A39A8E] hover:border-[#F5A623] hover:text-[#F5A623] transition-all"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={PROFILE.credly}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Credly Badges"
                    className="w-11 h-11 rounded-full border border-[#F5A623]/20 bg-[#1A1510] flex items-center justify-center text-[#A39A8E] hover:border-[#F5A623] hover:text-[#F5A623] transition-all"
                  >
                    <Award className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Right Column: Interactive 3D Golden Particle Canvas */}
              <div className="lg:col-span-5">
                <MorphingParticleCanvas />
              </div>
            </div>

            {/* Scroll Mouse Indicator Pill */}
            <div className="mt-10 flex flex-col items-center justify-center gap-2 text-[#6E665C]">
              <div className="w-5 h-8 rounded-full border border-[#F5A623]/40 flex items-start justify-center p-1">
                <span className="w-1 h-2 rounded-full bg-[#F5A623] animate-bounce" />
              </div>
              <span className="text-[10px] font-mono uppercase tracking-[0.28em]">SCROLL</span>
            </div>
          </section>

          {/* Infinite Auto-Scrolling Tech Marquee */}
          <section className="relative z-10 py-6 border-y border-[rgba(255,232,194,0.09)] bg-[#120F0B]/70 overflow-hidden">
            <div className="marquee-track flex gap-4">
              {[...MARQUEE_SKILLS, ...MARQUEE_SKILLS].map((item, idx) => (
                <div
                  key={`${item.name}-${idx}`}
                  className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-[#1A1510] border border-[rgba(255,232,194,0.09)] min-w-[210px] shrink-0"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#F5A623]/12 border border-[#F5A623]/25 flex items-center justify-center text-[#F5A623]">
                    <Code2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#F7F4EF] leading-tight">{item.name}</div>
                    <div className="text-[11px] text-[#A39A8E] mt-0.5">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ---------------------------------------------------------------- */}
          {/* 2. #about — SECTION 01: BACKGROUND & 3D FLIP CARDS               */}
          {/* ---------------------------------------------------------------- */}
          <section id="about" className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 space-y-12">
            <Reveal>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-[#F5A623]">
                    <span className="w-6 h-px bg-[#F5A623]" />
                    BACKGROUND
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#F7F4EF]">
                    About Me &amp; Development Journey
                  </h2>
                </div>
                <div className="flex items-center gap-6">
                  <a
                    href="#experience"
                    className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#F5A623] hover:text-[#FFB84D] transition-colors"
                  >
                    View Work Experience →
                  </a>
                  <span className="hidden sm:block text-7xl font-bold watermark-num leading-none">01</span>
                </div>
              </div>
            </Reveal>

            {/* 2-Column Bento */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left Profile Card — Enlarged Full-Width Portrait with 3D Tilt & Gentle Float */}
              <Reveal delay={80} className="lg:col-span-4 flex">
                <TiltCard
                  maxTilt={8}
                  scale={1.02}
                  floatIdle={true}
                  spotlight={true}
                  className="w-full rounded-2xl"
                >
                  <div className="h-full p-4 sm:p-5 rounded-2xl glass-panel flex flex-col justify-between gap-5">
                    <div className="space-y-4 flex-1 flex flex-col" style={{ transform: 'translateZ(24px)' }}>
                      <div className="relative w-full aspect-[4/4.6] min-h-[280px] sm:min-h-[340px] flex-1 rounded-xl overflow-hidden bg-[#1A1510] border border-[#F5A623]/25 group shadow-xl">
                        {!photoError ? (
                          <img
                            src={photoSrc}
                            alt={PROFILE.name}
                            onError={handlePhotoError}
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-b from-[#1A1510] to-[#0A0806]">
                            <span className="text-5xl font-display font-bold text-[#F5A623]">MMH</span>
                            <span className="text-xs font-mono text-[#A39A8E] mt-2">Mir Mosaraf</span>
                          </div>
                        )}
                      </div>

                      <div className="text-center pt-1">
                        <h3 className="text-xl font-bold text-[#F7F4EF]">{PROFILE.name}</h3>
                        <p className="text-xs font-mono text-[#F5A623] mt-0.5">
                          Software, AI &amp; Data Analytics Developer
                        </p>
                      </div>
                    </div>

                    <div
                      style={{ transform: 'translateZ(18px)' }}
                      className="pt-4 border-t border-[rgba(255,232,194,0.09)] flex items-center justify-between gap-2"
                    >
                      <div className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A39A8E]">
                        <span>{PROFILE.handle}</span>
                        <span className="text-[#6E665C]">•</span>
                        <span className="inline-flex items-center gap-1.5 text-[#22C55E]">
                          <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse" />
                          Online
                        </span>
                      </div>
                      <a
                        href="#contact"
                        className="px-3.5 py-1.5 rounded-full text-xs font-semibold border border-[#F5A623]/40 bg-[#F5A623]/10 text-[#F5A623] hover:bg-[#F5A623] hover:text-[#0A0806] transition-all"
                      >
                        Contact Me
                      </a>
                    </div>
                  </div>
                </TiltCard>
              </Reveal>

              {/* Right Column: Journey + 3D Flip Cards */}
              <Reveal delay={160} className="lg:col-span-8 flex flex-col justify-between gap-6">
                <div className="p-6 sm:p-8 rounded-2xl glass-panel space-y-4">
                  <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#F5A623]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623]" />
                    DEVELOPMENT JOURNEY
                  </div>
                  <p className="text-sm sm:text-base text-[#A39A8E] leading-relaxed">
                    I am pursuing my{' '}
                    <strong className="text-[#F7F4EF] font-semibold">
                      Bachelor of Computer Applications (BCA)
                    </strong>{' '}
                    at <strong className="text-[#F7F4EF] font-semibold">Sister Nivedita University</strong>{' '}
                    (2023–2027), achieving an{' '}
                    <strong className="text-[#F7F4EF] font-semibold">8.14 SGPA</strong> in my latest 6th semester.
                    I have also successfully completed my{' '}
                    <strong className="text-[#F7F4EF] font-semibold">
                      C# Software Developer Internship at YuvaIntern
                    </strong>
                    .
                  </p>
                  <p className="text-sm sm:text-base text-[#A39A8E] leading-relaxed">
                    Alongside academic coursework, I have earned verified certifications across{' '}
                    <strong className="text-[#F7F4EF] font-semibold">
                      Google, IBM, Microsoft, Google Cloud, OPSWAT, NASSCOM, and Forage
                    </strong>{' '}
                    in Artificial Intelligence, Data Analytics, Cloud Computing, and Cybersecurity. {PROFILE.objective}
                  </p>
                  <div className="pt-1">
                    <a
                      href="#projects"
                      className="btn-gold-shimmer inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F5A623] hover:bg-[#FFB84D] text-[#0A0806] font-bold text-sm transition-all"
                    >
                      Explore My Projects →
                    </a>
                  </div>
                </div>

                {/* 3D Hover-to-Flip Cards */}
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-[11px] font-mono uppercase tracking-[0.18em] text-[#A39A8E]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623]" />
                    ENGINEERING INTERESTS <span className="text-[#6E665C]">·</span>{' '}
                    <span className="text-[#F5A623]">HOVER TO FLIP</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {FLIP_INTERESTS.map((card) => (
                      <div
                        key={card.num}
                        onClick={() =>
                          setFlippedCards((prev) => ({ ...prev, [card.num]: !prev[card.num] }))
                        }
                        className={`flip-scene h-48 cursor-pointer ${
                          flippedCards[card.num] ? 'flipped' : ''
                        }`}
                      >
                        <div className="flip-inner">
                          <div className="flip-face bg-[#120F0B] border border-[rgba(255,232,194,0.09)] p-5 flex flex-col justify-between">
                            <span className="text-3xl font-bold outline-num">{card.num}</span>
                            <div>
                              <h4 className="text-base font-display font-bold text-[#F7F4EF]">
                                {card.title}
                              </h4>
                              <span className="text-[10px] font-mono text-[#6E665C] mt-1 block">
                                Hover / Tap →
                              </span>
                            </div>
                          </div>
                          <div className="flip-face flip-back p-5 flex flex-col justify-center gap-2 shadow-xl">
                            <span className="text-[10px] font-mono font-bold uppercase tracking-widest opacity-80">
                              {card.num} · {card.backTitle}
                            </span>
                            <p className="text-xs font-semibold leading-relaxed text-[#0A0806]">
                              {card.desc}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>
            </div>
          </section>

          {/* ---------------------------------------------------------------- */}
          {/* 3. #education — ACADEMIC BACKGROUND & CERTIFICATIONS EXPLORER    */}
          {/* ---------------------------------------------------------------- */}
          <section
            id="education"
            className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 border-t border-[rgba(255,232,194,0.09)] space-y-10"
          >
            <Reveal>
              <div>
                <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-[#F5A623]">
                  <span className="w-6 h-px bg-[#F5A623]" />
                  EDUCATION &amp; CREDENTIALS
                </div>
                <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#F7F4EF] mt-2">
                  Academic Background &amp; Certifications
                </h2>
              </div>
            </Reveal>

            {/* 2 Academic Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Card 1: BCA */}
              <Reveal delay={80}>
                <div className="h-full p-6 rounded-2xl glass-panel hover:-translate-y-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl font-display font-bold text-[#F7F4EF]">
                        Sister Nivedita University
                      </h3>
                      <div className="flex items-center gap-2 text-[11px] font-mono">
                        <span className="px-2.5 py-0.5 rounded-full bg-[#F5A623]/15 text-[#F5A623] border border-[#F5A623]/30">
                          Pursuing
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#1A1510] text-[#A39A8E] border border-white/10">
                          2023–2027
                        </span>
                      </div>
                    </div>
                    <p className="text-sm font-semibold text-[#F5A623]">
                      Bachelor of Computer Applications (BCA)
                    </p>
                    <p className="text-xs sm:text-sm text-[#A39A8E] leading-relaxed">
                      Undergraduate degree in Computer Applications covering programming, databases, software development, and modern AI technologies.
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[rgba(255,232,194,0.09)] flex flex-wrap items-center gap-2.5">
                    <span className="px-3 py-1 rounded-lg text-[11px] font-mono bg-[#1A1510] border border-[#F5A623]/25 text-[#F7F4EF]">
                      CGPA: <strong className="text-[#F5A623]">6.11</strong>
                    </span>
                    <span className="px-3 py-1 rounded-lg text-[11px] font-mono bg-[#1A1510] border border-[#F5A623]/35 text-[#F7F4EF]">
                      Latest 6th Sem SGPA: <strong className="text-[#F5A623]">8.14</strong>
                    </span>
                  </div>
                </div>
              </Reveal>

              {/* Card 2: Secondary & Higher Secondary */}
              <Reveal delay={160}>
                <div className="h-full p-6 rounded-2xl glass-panel hover:-translate-y-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-xl font-display font-bold text-[#F7F4EF]">
                        Secondary &amp; Higher Secondary Education
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/30">
                        Completed
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-[#F5A623]">
                      Class XII &amp; Class X Board Examinations
                    </p>
                    <p className="text-xs sm:text-sm text-[#A39A8E] leading-relaxed">
                      Completed foundational secondary and higher secondary schooling before transitioning into undergraduate computer applications.
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[rgba(255,232,194,0.09)] flex flex-wrap items-center gap-2.5">
                    <span className="px-3 py-1 rounded-lg text-[11px] font-mono bg-[#1A1510] border border-[#F5A623]/25 text-[#F7F4EF]">
                      Class XII: <strong className="text-[#F5A623]">58.6%</strong>
                    </span>
                    <span className="px-3 py-1 rounded-lg text-[11px] font-mono bg-[#1A1510] border border-[#F5A623]/35 text-[#F7F4EF]">
                      Class X: <strong className="text-[#F5A623]">82.42%</strong>
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Certifications & Coursework Explorer Card */}
            <div className="p-6 sm:p-7 rounded-2xl glass-panel space-y-6">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#F5A623]/12 border border-[#F5A623]/30 flex items-center justify-center text-[#F5A623] shrink-0">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className="text-lg font-display font-bold text-[#F7F4EF]">
                        Certifications &amp; Coursework
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#F5A623]/15 text-[#F5A623] border border-[#F5A623]/30">
                        {CERTIFICATES.length} Verified Certificates
                      </span>
                    </div>
                    <p className="text-xs text-[#A39A8E] mt-0.5">
                      Search by title, issuer, or credential ID — all verified credentials included.
                    </p>
                  </div>
                </div>

                {/* Real-time Search */}
                <div className="relative w-full lg:w-72">
                  <Search className="w-4 h-4 text-[#A39A8E] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={certSearch}
                    onChange={(e) => setCertSearch(e.target.value)}
                    placeholder="Search certificates or IDs..."
                    className="w-full pl-10 pr-4 py-2 rounded-xl text-xs sm:text-sm bg-[#1A1510] border border-[rgba(255,232,194,0.12)] text-[#F7F4EF] placeholder-[#6E665C] focus:outline-none focus:border-[#F5A623] transition-colors"
                  />
                </div>
              </div>

              {/* Issuer Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {CERT_FILTERS.map((group) => (
                  <button
                    key={group}
                    type="button"
                    onClick={() => {
                      setCertFilter(group);
                      setShowAllCerts(false);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                      certFilter === group
                        ? 'font-bold bg-[#F5A623] text-[#0A0806]'
                        : 'border border-[rgba(255,232,194,0.12)] bg-[#1A1510] text-[#A39A8E] hover:border-[#F5A623] hover:text-[#F7F4EF]'
                    }`}
                  >
                    {group}
                  </button>
                ))}
              </div>

              {/* 3-Column Certificate Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
                {visibleCertificates.map((cert, idx) => (
                  <div
                    key={`${cert.title}-${idx}`}
                    className="p-4 rounded-xl bg-[#120F0B] border border-[rgba(255,232,194,0.09)] hover:border-[#F5A623]/40 transition-all flex flex-col justify-between gap-3"
                  >
                    
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                        <span className="text-[#F5A623] truncate">{cert.issuer}</span>
                        <span className="text-[#6E665C] shrink-0">{cert.date}</span>
                      </div>
                      <h4 className="text-sm font-semibold text-[#F7F4EF] leading-snug">
                        {cert.title}
                      </h4>
                    </div>
                    <div className="pt-2 border-t border-white/[0.06] flex items-center justify-between gap-2">
                      {cert.id ? (
                        <>
                          <span className="text-[10px] font-mono text-[#A39A8E] truncate">
                            ID: {cert.id}
                          </span>
                          <button
                            type="button"
                            onClick={() => copyToClipboard(cert.id, 'Credential ID copied')}
                            className="shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-mono border border-[#F5A623]/30 text-[#F5A623] hover:bg-[#F5A623] hover:text-[#0A0806] transition-colors cursor-pointer"
                          >
                            <Copy className="w-3 h-3" />
                            <span>Copy ID</span>
                          </button>
                        </>
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[10px] font-mono text-[#22C55E]">
                          <ShieldCheck className="w-3.5 h-3.5" />
                          Verified Credential
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Show All / Show Less Toggle */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-[rgba(255,232,194,0.09)]">
                <span className="text-xs font-mono text-[#A39A8E]">
                  Showing <strong className="text-[#F5A623]">{visibleCertificates.length}</strong> of{' '}
                  <strong className="text-[#F7F4EF]">{filteredCertificates.length}</strong> matching credentials
                </span>
                {filteredCertificates.length > 9 && certSearch.trim().length === 0 && (
                  <button
                    type="button"
                    onClick={() => setShowAllCerts((prev) => !prev)}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-xs font-mono font-semibold border border-[#F5A623]/35 bg-[#1A1510] text-[#F5A623] hover:bg-[#F5A623] hover:text-[#0A0806] transition-all cursor-pointer"
                  >
                    {showAllCerts ? (
                      <>
                        <span>Show Less</span>
                        <ChevronUp className="w-3.5 h-3.5" />
                      </>
                    ) : (
                      <>
                        <span>Show All ({filteredCertificates.length})</span>
                        <ChevronDown className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>
          </section>

          {/* ---------------------------------------------------------------- */}
          {/* 4. #experience — SECTION 02: WORK EXPERIENCE (YUVAINTERN)        */}
          {/* ---------------------------------------------------------------- */}
          <section
            id="experience"
            className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 border-t border-[rgba(255,232,194,0.09)] space-y-10"
          >
            <Reveal>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-[#F5A623]">
                    <span className="w-6 h-px bg-[#F5A623]" />
                    EXPERIENCE
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#F7F4EF] mt-2">
                    Work Experience &amp; Internships
                  </h2>
                </div>
                <span className="hidden sm:block text-7xl font-bold watermark-num leading-none">02</span>
              </div>
            </Reveal>

            {/* Exact Reference Experience Card for YuvaIntern */}
            <Reveal delay={100}>
              <div className="relative pl-6 border-l border-[#F5A623]/30 space-y-6">
                <div className="relative p-6 sm:p-8 rounded-2xl glass-panel hover:-translate-y-1 space-y-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="px-3 py-0.5 rounded-full text-[11px] font-mono bg-[#22C55E]/15 text-[#22C55E] border border-[#22C55E]/30">
                        Successfully Completed
                      </span>
                      <span className="px-3 py-0.5 rounded-full text-[11px] font-mono bg-[#1A1510] text-[#A39A8E] border border-[rgba(255,232,194,0.1)]">
                        Certificate of Experience
                      </span>
                    </div>
                    <h3 className="text-2xl font-display font-bold text-[#F7F4EF]">
                      C# Software Developer Intern
                    </h3>
                    <p className="text-sm font-mono text-[#F5A623]">YuvaIntern</p>
                  </div>

                  <div className="text-left md:text-right space-y-1 font-mono text-xs">
                    <div className="text-[#A39A8E]">
                      Issued: <span className="text-[#F7F4EF]">03 October 2026</span>
                    </div>
                    <div className="flex items-center md:justify-end gap-2">
                      <span className="text-[#6E665C]">Cert No: YI/2026/190593/439470</span>
                      <button
                        type="button"
                        onClick={() =>
                          copyToClipboard('YI/2026/190593/439470', 'Certificate Number copied')
                        }
                        className="p-1 rounded border border-[#F5A623]/30 text-[#F5A623] hover:bg-[#F5A623] hover:text-[#0A0806] transition-colors cursor-pointer"
                        title="Copy Certificate Number"
                      >
                        <Copy className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[rgba(255,232,194,0.09)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-[#6E665C]">
                      TECHNOLOGY:
                    </span>
                    <span className="px-3 py-1 rounded-md text-xs font-mono bg-[#1A1510] border border-[#F5A623]/25 text-[#F5A623]">
                      C#
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowYuvaModal(true)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold bg-[#F5A623] hover:bg-[#FFB84D] text-[#0A0806] transition-all cursor-pointer"
                  >
                    <span>View Certificate</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
                </div>
              </div>
            </Reveal>
          </section>

          {/* ---------------------------------------------------------------- */}
          {/* 5. #projects — SECTION 03: FEATURED PROJECTS (4 VERIFIED ONLY)   */}
          {/* ---------------------------------------------------------------- */}
          <section
            id="projects"
            className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 border-t border-[rgba(255,232,194,0.09)] space-y-10"
          >
            <Reveal>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-[#F5A623]">
                    <span className="w-6 h-px bg-[#F5A623]" />
                    SELECTED WORK
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#F7F4EF] mt-2">
                    Featured Projects
                  </h2>
                </div>
                <span className="hidden sm:block text-7xl font-bold watermark-num leading-none">03</span>
              </div>
            </Reveal>

            {/* 2-Column Showcase Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROJECTS.map((project, pIdx) => (
                <Reveal key={project.id} delay={pIdx * 90}>
                  <article className="h-full group rounded-2xl glass-panel hover:-translate-y-1.5 overflow-hidden flex flex-col justify-between">
                  
                  {/* Gemini 3D Animated Project Preview */}
<div className="relative h-44 overflow-hidden border-b border-[rgba(255,232,194,0.09)]">
  <Project3DCanvas projectId={project.id} />

  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0806]/70 via-transparent to-transparent pointer-events-none" />

  <span className="absolute top-3.5 right-3.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-[#0A0806]/85 text-[#F5A623] border border-[#F5A623]/35 backdrop-blur-sm">
    {project.category}
  </span>
</div>

<div className="p-6 flex-1 flex flex-col justify-between gap-5">
                    <div className="space-y-2">
                      <h3 className="text-xl font-display font-bold text-[#F7F4EF] group-hover:text-[#F5A623] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-sm text-[#A39A8E] leading-relaxed">{project.desc}</p>
                    </div>

                    <div className="space-y-4">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#1A1510] border border-[rgba(255,232,194,0.09)] text-[#A39A8E]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="pt-3 border-t border-[rgba(255,232,194,0.09)] flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="text-xs font-mono font-semibold text-[#F7F4EF] hover:text-[#F5A623] transition-colors cursor-pointer"
                        >
                          View Details →
                        </button>
                        {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/50 px-3.5 py-1.5 text-sm font-medium text-amber-300 hover:bg-amber-400/10">
              <span>Live Demo</span>
                   <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
              <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-[#F5A623] hover:bg-[#FFB84D] text-[#0A0806] transition-all"
                        >
                          <span>View on GitHub</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </section>

          {/* ---------------------------------------------------------------- */}
          {/* 6. #skills — SECTION 04: TOOLBOX, 3D GLOBE & DEV APPROACH        */}
          {/* ---------------------------------------------------------------- */}
          <section
            id="skills"
            className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 border-t border-[rgba(255,232,194,0.09)] space-y-12"
          >
            <Reveal>
              <div className="flex items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-[#F5A623]">
                    <span className="w-6 h-px bg-[#F5A623]" />
                    TOOLBOX
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#F7F4EF] mt-2">
                    Skills, Tooling &amp; Engineering Mindset
                  </h2>
                </div>
                <span className="hidden sm:block text-7xl font-bold watermark-num leading-none">04</span>
              </div>
            </Reveal>

            {/* Interactive 3D Rotating Golden Skill Globe */}
            <SkillGlobeCanvas />

            {/* Filter Tabs */}
            <div className="flex flex-wrap gap-2">
              {['All Stack', 'Languages', 'Web & Frameworks', 'Databases & Tools', 'AI, Data & Cloud'].map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setSkillTab(tab)}
                    className={`px-4 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                      skillTab === tab
                        ? 'font-bold bg-[#F5A623] text-[#0A0806]'
                        : 'border border-[rgba(255,232,194,0.12)] bg-[#1A1510] text-[#A39A8E] hover:border-[#F5A623] hover:text-[#F7F4EF]'
                    }`}
                  >
                    {tab}
                  </button>
                )
              )}
            </div>

            {/* Categorized 3-Column Glass Skill Panels */}
            <div className="space-y-6">
              {visibleSkillPanels.map((panel) => {
                const IconComp = panel.icon;
                return (
                  <div key={panel.id} className="p-6 sm:p-7 rounded-2xl glass-panel space-y-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[rgba(255,232,194,0.09)]">
                      <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-[#F5A623]/12 border border-[#F5A623]/25 flex items-center justify-center text-[#F5A623] shrink-0">
                          <IconComp className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-lg font-display font-bold text-[#F7F4EF]">
                            {panel.label}
                          </h3>
                          <p className="text-xs text-[#A39A8E]">{panel.subtitle}</p>
                        </div>
                      </div>
                      <span className="self-start sm:self-center px-3 py-1 rounded-full text-[11px] font-mono bg-[#1A1510] border border-[#F5A623]/25 text-[#F5A623] shrink-0">
                        {panel.items.length} technologies
                      </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                      {panel.items.map((item) => (
                        <div
                          key={item.name}
                          className="p-4 rounded-xl bg-[#120F0B] border border-[rgba(255,232,194,0.09)] hover:border-[#F5A623]/40 transition-colors space-y-1.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-sm font-bold text-[#F7F4EF]">{item.name}</h4>
                            <span className="px-2 py-0.5 rounded text-[9px] font-mono bg-[#F5A623]/12 text-[#F5A623] border border-[#F5A623]/25 shrink-0">
                              {item.tag}
                            </span>
                          </div>
                          <p className="text-xs text-[#A39A8E] leading-relaxed">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* DEVELOPMENT APPROACH — How I Build Reliable Software (01-04) */}
            <div className="space-y-6 pt-4">
              <div>
                <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-[#F5A623]">
                  <span className="w-6 h-px bg-[#F5A623]" />
                  DEVELOPMENT APPROACH
                </div>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#F7F4EF] mt-2">
                  How I Build Reliable Software
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {DEV_APPROACH.map((step, sIdx) => (
                  <Reveal key={step.num} delay={sIdx * 80}>
                    <div className="h-full p-6 rounded-2xl glass-panel hover:-translate-y-1 space-y-4">
                      <span className="text-4xl font-bold outline-num block">{step.num}</span>
                      <h4 className="text-base font-display font-bold text-[#F7F4EF]">{step.title}</h4>
                      <p className="text-xs text-[#A39A8E] leading-relaxed">{step.desc}</p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </section>

          {/* ---------------------------------------------------------------- */}
          {/* 7. #contact — SECTION 05: LET'S BUILD SOMETHING MEANINGFUL       */}
          {/* ---------------------------------------------------------------- */}
          <section
            id="contact"
            className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 py-20 sm:py-28 border-t border-[rgba(255,232,194,0.09)] space-y-10"
          >
            <Reveal>
              <div className="flex items-end justify-between gap-4">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.18em] text-[#F5A623]">
                    <span className="w-6 h-px bg-[#F5A623]" />
                    CONTACT
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-display font-bold tracking-tight text-[#F7F4EF] mt-2">
                    Let&apos;s Build Something Meaningful
                  </h2>
                  <p className="text-sm text-[#A39A8E] mt-2">{PROFILE.objective}</p>
                </div>
                <span className="hidden sm:block text-7xl font-bold watermark-num leading-none">05</span>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Interactive Contact Form */}
              {/* Left: Interactive Contact Form */}
              <form
                onSubmit={handleContactSubmit}
                noValidate
                className="lg:col-span-7 p-6 sm:p-8 rounded-2xl glass-panel space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="c-name"
                      className="block text-[11px] font-mono uppercase tracking-wider text-[#A39A8E] mb-2"
                    >
                      FULL NAME
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      required
                      value={formState.name}
                      onChange={(e) => {
                        setFormState({ ...formState, name: e.target.value });
                        if (formError) setFormError('');
                      }}
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl text-sm bg-[#1A1510] border border-[rgba(255,232,194,0.12)] text-[#F7F4EF] placeholder-[#6E665C] focus:outline-none focus:border-[#F5A623] transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="c-email"
                      className="block text-[11px] font-mono uppercase tracking-wider text-[#A39A8E] mb-2"
                    >
                      EMAIL ADDRESS
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      required
                      value={formState.email}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFormState({ ...formState, email: val });
                        if (emailError && isValidEmail(val)) {
                          setEmailError('');
                        }
                        if (formError) setFormError('');
                      }}
                      placeholder="Your email address"
                      className={`w-full px-4 py-3 rounded-xl text-sm bg-[#1A1510] border ${
                        emailError
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-[rgba(255,232,194,0.12)] focus:border-[#F5A623]'
                      } text-[#F7F4EF] placeholder-[#6E665C] focus:outline-none transition-colors`}
                    />
                    {emailError && (
                      <p className="mt-1.5 text-xs text-red-400 font-medium">
                        {emailError}
                      </p>
                    )}
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="c-subject"
                    className="block text-[11px] font-mono uppercase tracking-wider text-[#A39A8E] mb-2"
                  >
                    SUBJECT
                  </label>
                  <input
                    id="c-subject"
                    type="text"
                    required
                    value={formState.subject}
                    onChange={(e) => {
                      setFormState({ ...formState, subject: e.target.value });
                      if (formError) setFormError('');
                    }}
                    placeholder="Internship, full-time, or part-time opportunity..."
                    className="w-full px-4 py-3 rounded-xl text-sm bg-[#1A1510] border border-[rgba(255,232,194,0.12)] text-[#F7F4EF] placeholder-[#6E665C] focus:outline-none focus:border-[#F5A623] transition-colors"
                  />
                </div>
                <div>
                  <label
                    htmlFor="c-message"
                    className="block text-[11px] font-mono uppercase tracking-wider text-[#A39A8E] mb-2"
                  >
                    MESSAGE
                  </label>
                  <textarea
                    id="c-message"
                    rows={4}
                    required
                    value={formState.message}
                    onChange={(e) => {
                      setFormState({ ...formState, message: e.target.value });
                      if (formError) setFormError('');
                    }}
                    placeholder="Tell me about the role, project scope, or how we can work together..."
                    className="w-full px-4 py-3 rounded-xl text-sm bg-[#1A1510] border border-[rgba(255,232,194,0.12)] text-[#F7F4EF] placeholder-[#6E665C] focus:outline-none focus:border-[#F5A623] transition-colors resize-none"
                  />
                </div>
                {formError && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 px-4 py-3.5 rounded-xl bg-red-950/40 border border-red-500/40 text-red-400 text-xs sm:text-sm leading-relaxed"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
                    <span>{formError}</span>
                  </div>
                )}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    type="submit"
                    disabled={isSending}
                    className="w-full py-3.5 rounded-full bg-[#F5A623] hover:bg-[#FFB84D] disabled:opacity-60 disabled:cursor-not-allowed text-[#0A0806] font-bold text-sm flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(245,166,35,0.28)] transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSending ? 'Sending...' : 'Send Message'}</span>
                  </button>
                </div>
              </form>

              {/* Right: 4 Stacked Glass Contact Cards */}
              <div className="lg:col-span-5 space-y-4">
                {/* 1. Email */}
                <div className="p-5 rounded-2xl glass-panel flex items-center justify-between gap-3">
                  <a href={`mailto:${PROFILE.email}`} className="flex items-center gap-4 min-w-0 group">
                    <div className="w-11 h-11 rounded-xl bg-[#F5A623]/12 border border-[#F5A623]/30 flex items-center justify-center text-[#F5A623] shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#6E665C]">
                        EMAIL
                      </div>
                      <div className="text-sm font-semibold text-[#F7F4EF] group-hover:text-[#F5A623] transition-colors truncate">
                        {PROFILE.email}
                      </div>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(PROFILE.email, 'Email copied')}
                    className="shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-[11px] font-mono border border-[#F5A623]/35 bg-[#1A1510] text-[#F5A623] hover:bg-[#F5A623] hover:text-[#0A0806] transition-all cursor-pointer"
                  >
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </button>
                </div>

                {/* 2. Credly */}
                <a
                  href={PROFILE.credly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-5 rounded-2xl glass-panel"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-[#F5A623]/12 border border-[#F5A623]/30 flex items-center justify-center text-[#F5A623] shrink-0">
                      <Award className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#6E665C]">
                        CREDLY
                      </div>
                      <div className="text-sm font-semibold text-[#F7F4EF] group-hover:text-[#F5A623] transition-colors truncate">
                        Verified Skill Badges &amp; Credentials
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#A39A8E] group-hover:text-[#F5A623] shrink-0 transition-colors" />
                </a>

                {/* 3. LinkedIn */}
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-5 rounded-2xl glass-panel"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-[#F5A623]/12 border border-[#F5A623]/30 flex items-center justify-center text-[#F5A623] shrink-0">
                      <Linkedin className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#6E665C]">
                        LINKEDIN
                      </div>
                      <div className="text-sm font-semibold text-[#F7F4EF] group-hover:text-[#F5A623] transition-colors truncate">
                        {PROFILE.name}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#A39A8E] group-hover:text-[#F5A623] shrink-0 transition-colors" />
                </a>

                {/* 4. GitHub */}
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between p-5 rounded-2xl glass-panel"
                >
                  <div className="flex items-center gap-4 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-[#F5A623]/12 border border-[#F5A623]/30 flex items-center justify-center text-[#F5A623] shrink-0">
                      <Github className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[10px] font-mono uppercase tracking-widest text-[#6E665C]">
                        GITHUB
                      </div>
                      <div className="text-sm font-semibold text-[#F7F4EF] group-hover:text-[#F5A623] transition-colors truncate">
                        {PROFILE.handle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#A39A8E] group-hover:text-[#F5A623] shrink-0 transition-colors" />
                </a>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="relative z-10 border-t border-[rgba(255,232,194,0.09)] pt-10 pb-28 max-w-6xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A39A8E]">
            <div className="flex items-center gap-3">
              <span className="text-lg font-display font-extrabold text-[#F7F4EF]">
                {PROFILE.monogram}
                <span className="text-[#F5A623]">.</span>
              </span>
              <span>&copy; 2026 {PROFILE.name}. All rights reserved.</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-5 font-mono">
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="hover:text-[#F5A623]">
                GitHub
              </a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[#F5A623]">
                LinkedIn
              </a>
              <a href={PROFILE.credly} target="_blank" rel="noopener noreferrer" className="hover:text-[#F5A623]">
                Credly
              </a>
              <a href={`mailto:${PROFILE.email}`} className="hover:text-[#F5A623]">
                {PROFILE.email}
              </a>
            </div>
          </footer>

          {/* ================================================================ */}
          {/* PROFESSIONAL THREE-COLUMN FOOTER + BOTTOM BAR                    */}
          {/* ================================================================ */}
          <footer className="relative z-10 border-t border-[rgba(255,232,194,0.1)] bg-[#0D0A07]/90 backdrop-blur-md pt-14 pb-28">
            <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-12">
              {/* 3-Column Footer Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
                {/* COLUMN 1 — ABOUT */}
                <div className="md:col-span-5 space-y-4">
                  <a
                    href="#home"
                    className="inline-flex items-baseline gap-1 text-2xl font-display font-extrabold tracking-tight text-[#F7F4EF]"
                  >
                    <span>{PROFILE.name}</span>
                    <span className="text-[#F5A623]">.</span>
                  </a>
                  <p className="text-sm text-[#A39A8E] leading-relaxed">
                    BCA student at Sister Nivedita University and Software, AI &amp; Data Analytics Developer building practical applications across Python, C#, Java, JavaScript, Flask, SQL/NoSQL, Machine Learning, Generative AI, and Cloud fundamentals.
                  </p>
                  <p className="text-xs font-mono text-[#F5A623]/90 leading-relaxed">
                    {PROFILE.objective}
                  </p>
                </div>

                {/* COLUMN 2 — QUICK NAVIGATION */}
                <div className="md:col-span-3 space-y-4">
                  <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#F5A623]">
                    Quick Navigation
                  </h3>
                  <ul className="space-y-2.5 text-sm">
                    {[
                      { label: 'Home', href: '#home' },
                      { label: 'About', href: '#about' },
                      { label: 'Experience', href: '#experience' },
                      { label: 'Projects', href: '#projects' },
                      { label: 'Skills', href: '#skills' },
                      { label: 'Contact', href: '#contact' }
                    ].map((link) => (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          className="group inline-flex items-center gap-2 text-[#A39A8E] hover:text-[#F5A623] transition-colors"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#F5A623]/30 group-hover:bg-[#F5A623] transition-colors" />
                          <span className="group-hover:translate-x-0.5 transition-transform">
                            {link.label}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* COLUMN 3 — CONNECT WITH ME */}
                <div className="md:col-span-4 space-y-4">
                  <h3 className="text-xs font-mono uppercase tracking-[0.2em] text-[#F5A623]">
                    Connect With Me
                  </h3>
                  <ul className="space-y-3 text-sm">
                    <li>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="group flex items-center justify-between gap-3 text-[#A39A8E] hover:text-[#F5A623] transition-colors"
                      >
                        <span className="inline-flex items-center gap-3 min-w-0">
                          <Mail className="w-4 h-4 text-[#F5A623] shrink-0" />
                          <span className="truncate">{PROFILE.email}</span>
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                      </a>
                    </li>
                    <li>
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-3 text-[#A39A8E] hover:text-[#F5A623] transition-colors"
                      >
                        <span className="inline-flex items-center gap-3 min-w-0">
                          <Linkedin className="w-4 h-4 text-[#F5A623] shrink-0" />
                          <span className="truncate">LinkedIn Profile</span>
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                      </a>
                    </li>
                    <li>
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-3 text-[#A39A8E] hover:text-[#F5A623] transition-colors"
                      >
                        <span className="inline-flex items-center gap-3 min-w-0">
                          <Github className="w-4 h-4 text-[#F5A623] shrink-0" />
                          <span className="truncate">GitHub ({PROFILE.handle})</span>
                        </span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Footer Bottom Bar */}
              <div className="pt-7 border-t border-[rgba(255,232,194,0.09)] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A39A8E]">
                <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
                  <span>&copy; 2026 {PROFILE.name}. All rights reserved.</span>
                  <span className="hidden sm:inline text-[#6E665C]">•</span>
                  <span className="font-mono text-[#6E665C]">
                    Crafted with React &amp; Tailwind CSS
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  className="group inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#F5A623]/30 bg-[#1A1510] text-xs font-mono text-[#F5A623] hover:bg-[#F5A623] hover:text-[#0A0806] transition-all cursor-pointer"
                >
                  <span>Back to Top</span>
                  <ArrowUp className="w-3.5 h-3.5 transform group-hover:-translate-y-0.5 transition-transform" />
                </button>
              </div>
            </div>
          </footer>

          {/* ================================================================ */}
          {/* MINIMAL FLOATING BOTTOM NAVIGATION — BOX-FREE ICONS              */}
          {/* ================================================================ */}
          <nav
            aria-label="Floating Bottom Navigation"
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 max-w-[95vw]"
          >
            <div className="glass-dock rounded-full px-5 sm:px-7 py-3 flex items-center gap-4 sm:gap-6">
              {[
                { id: 'home', label: 'Home', href: '#home', icon: Home },
                { id: 'about', label: 'About', href: '#about', icon: User },
                { id: 'experience', label: 'Experience', href: '#experience', icon: Briefcase },
                { id: 'projects', label: 'Projects', href: '#projects', icon: FolderKanban },
                { id: 'skills', label: 'Skills', href: '#skills', icon: Code2 },
                { id: 'contact', label: 'Contact', href: '#contact', icon: Mail }
              ].map((item) => {
                const IconComp = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    aria-label={item.label}
                    className={`group relative flex flex-col items-center justify-center p-1 transition-all duration-200 hover:-translate-y-1 hover:scale-110 shrink-0 ${
                      isActive
                        ? 'text-[#F5A623] drop-shadow-[0_0_8px_rgba(245,166,35,0.75)]'
                        : 'text-[#A39A8E] hover:text-[#F5A623]'
                    }`}
                  >
                    <IconComp className="w-[18px] h-[18px] sm:w-5 sm:h-5" />
                    {isActive && (
                      <span className="absolute -bottom-1.5 w-1 h-1 rounded-full bg-[#F5A623] shadow-[0_0_6px_#F5A623]" />
                    )}
                    <span className="pointer-events-none absolute bottom-[calc(100%+12px)] left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-[#120F0B] border border-[#F5A623]/30 text-[10px] font-mono text-[#F5A623] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {item.label}
                    </span>
                  </a>
                );
              })}

              <div className="w-px h-4 bg-[#F5A623]/25 shrink-0" />

              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="group relative flex items-center justify-center p-1 text-[#A39A8E] hover:text-[#F5A623] transition-all duration-200 hover:-translate-y-1 hover:scale-110 shrink-0"
              >
                <Github className="w-[18px] h-[18px] sm:w-5 sm:h-5" />
                <span className="pointer-events-none absolute bottom-[calc(100%+12px)] left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-[#120F0B] border border-[#F5A623]/30 text-[10px] font-mono text-[#F5A623] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  GitHub
                </span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="group relative flex items-center justify-center p-1 text-[#A39A8E] hover:text-[#F5A623] transition-all duration-200 hover:-translate-y-1 hover:scale-110 shrink-0"
              >
                <Linkedin className="w-[18px] h-[18px] sm:w-5 sm:h-5" />
                <span className="pointer-events-none absolute bottom-[calc(100%+12px)] left-1/2 -translate-x-1/2 px-2.5 py-1 rounded-md bg-[#120F0B] border border-[#F5A623]/30 text-[10px] font-mono text-[#F5A623] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  LinkedIn
                </span>
              </a>
            </div>
          </nav>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 1: YUVAINTERN CERTIFICATE OF EXPERIENCE                        */}
      {/* ==================================================================== */}
      {showYuvaModal && (
        <div
          onClick={() => setShowYuvaModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl rounded-2xl bg-[#120F0B] border border-[#F5A623]/40 p-6 sm:p-8 shadow-2xl space-y-6"
          >
            <button
              type="button"
              onClick={() => setShowYuvaModal(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full border border-[#F5A623]/25 bg-[#1A1510] flex items-center justify-center text-[#A39A8E] hover:text-[#F5A623] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="text-center space-y-2 border-b border-[rgba(255,232,194,0.09)] pb-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F5A623]/12 border border-[#F5A623]/30 text-[10px] font-mono uppercase tracking-[0.2em] text-[#F5A623]">
                YuvaIntern · Henry Harvin Education · NSDC
              </div>
              <h3 className="text-2xl sm:text-3xl font-display font-bold tracking-wide text-[#F7F4EF]">
                CERTIFICATE OF EXPERIENCE
              </h3>
            </div>

            <div className="space-y-4 text-sm text-[#A39A8E] leading-relaxed">
              <p className="font-semibold text-[#F7F4EF]">To Whomsoever It May Concern,</p>
              <p>
                This is to certify that <strong className="text-[#F5A623]">Mir Mosaraf Hossain</strong>{' '}
                successfully completed an internship with{' '}
                <strong className="text-[#F7F4EF]">YuvaIntern</strong> in the role of{' '}
                <strong className="text-[#F7F4EF]">C# Software Developer</strong>.
              </p>
              <p>
                Throughout the tenure of this internship, Mir demonstrated consistent dedication,
                professionalism, and a strong willingness to learn and grow.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-xl bg-[#1A1510] border border-[#F5A623]/20 text-xs font-mono">
              <div>
                <div className="text-[#6E665C] text-[10px] uppercase">Certificate Number</div>
                <div className="text-[#F5A623] font-bold mt-0.5">YI/2026/190593/439470</div>
              </div>
              <div>
                <div className="text-[#6E665C] text-[10px] uppercase">Date of Issue</div>
                <div className="text-[#F7F4EF] font-semibold mt-0.5">03 October 2026</div>
              </div>
              <div>
                <div className="text-[#6E665C] text-[10px] uppercase">Signatory</div>
                <div className="text-[#F7F4EF] mt-0.5">Kounal Gupta — Founder, YuvaIntern.com</div>
              </div>
              <div className="flex items-end sm:justify-end">
                <button
                  type="button"
                  onClick={() =>
                    copyToClipboard('YI/2026/190593/439470', 'Certificate Number copied')
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg border border-[#F5A623]/35 bg-[#120F0B] text-[#F5A623] hover:bg-[#F5A623] hover:text-[#0A0806] transition-all cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Cert No</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL 2: PROJECT DETAILS                                             */}
      {/* ==================================================================== */}
      {selectedProject && (
        <div
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-2xl bg-[#120F0B] border border-[#F5A623]/35 p-6 sm:p-7 space-y-5 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close modal"
              className="absolute top-4 right-4 w-8 h-8 rounded-full border border-[#F5A623]/25 bg-[#1A1510] flex items-center justify-center text-[#A39A8E] hover:text-[#F5A623] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="space-y-1">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#F5A623]">
                {selectedProject.category}
              </span>
              <h3 className="text-2xl font-display font-bold text-[#F7F4EF]">
                {selectedProject.title}
              </h3>
            </div>
            <p className="text-sm text-[#A39A8E] leading-relaxed">{selectedProject.desc}</p>
            <div className="space-y-2">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#F5A623]">
                Key Highlights
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-[#F7F4EF]/90 list-disc pl-5">
                {selectedProject.highlights.map((h, i) => (
                  <li key={i}>{h}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {selectedProject.tags.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#1A1510] border border-[#F5A623]/25 text-[#F5A623]"
                >
                  {t}
                </span>
              ))}
            </div>
            <div className="pt-3 border-t border-[rgba(255,232,194,0.09)] flex justify-end">
              <a
                href={selectedProject.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F5A623] hover:bg-[#FFB84D] text-[#0A0806] font-bold text-xs transition-all"
              >
                <span>View on GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* TOAST NOTIFICATION                                                   */}
      {/* ==================================================================== */}
      {toast && (
        <div className="fixed top-5 right-5 z-[60]">
          <div className="px-4 py-2.5 rounded-xl bg-[#120F0B] border border-[#F5A623]/50 text-[#F7F4EF] text-xs font-mono shadow-2xl flex items-center gap-2">
            <Check className="w-3.5 h-3.5 text-[#F5A623]" />
            <span>{toast}</span>
          </div>
        </div>
      )}
    </div>
  );
}
