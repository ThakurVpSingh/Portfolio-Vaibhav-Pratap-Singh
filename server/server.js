const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const bcrypt = require('bcryptjs');
const path = require('path');
require('dotenv').config();

const User = require('./models/User');
const Experience = require('./models/Experience');
const Project = require('./models/Project');
const Skill = require('./models/Skill');
const Blog = require('./models/Blog');

const authRoutes = require('./routes/authRoutes');
const apiRoutes = require('./routes/apiRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// ── SECURITY MIDDLEWARE ──────────────────────────────────────────
app.use(helmet({
  contentSecurityPolicy: false,
  crossOriginEmbedderPolicy: false
}));

app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 300,
  message: { success: false, message: 'Too many requests from this IP, please try again later.' }
});
app.use('/api/', apiLimiter);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve frontend static assets from parent directory
app.use(express.static(path.join(__dirname, '..')));

// ── MOUNT API ROUTES ─────────────────────────────────────────────
app.use('/api/auth', authRoutes);
app.use('/api', apiRoutes);

// Fallback route serving index.html
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

// ── DATABASE AUTO-SEEDER FUNCTION ─────────────────────────────────
async function seedDatabase() {
  try {
    // 1. Seed Admin User
    const adminUser = await User.findOne({ username: 'vaibhav.singh' });
    if (!adminUser) {
      const passwordHash = await bcrypt.hash('Jaan@91403010@58', 10);
      await User.create({
        username: 'vaibhav.singh',
        email: 'vaibhavsinghha@gmail.com',
        passwordHash,
        role: 'admin'
      });
      console.log('✓ [MERN Security] Default Admin User initialized (vaibhav.singh).');
    }

    // 2. Seed Experiences
    const expCount = await Experience.countDocuments();
    if (expCount === 0) {
      await Experience.insertMany([
        {
          role: 'Frontend / Associate Developer',
          specialization: 'US Enterprise Team — FullStack & Web Platform Engineering',
          company: 'Concentrix India Pvt. Ltd.',
          location: 'Gurgaon, Haryana, India',
          period: 'Aug 2025 — Present',
          responsibilities: [
            'Spearhead frontend web development and FullStack MERN engineering for US enterprise digital platforms.',
            'Troubleshoot and trace real-time client-side system flows, diagnosing UI render bugs and optimizing platform performance.',
            'Author detailed technical specifications, architectural diagrams, and decision trees for engineering teams.',
            'Maintain database records and API integration specs to ensure 100% system availability.'
          ],
          technologies: ['FullStack MERN', 'React.js', 'JavaScript (ES6+)', 'HTML5 / CSS3', 'System Flow Tracing', 'Database Records'],
          colorTheme: 'cy',
          order: 1
        },
        {
          role: 'Technical Support Executive',
          specialization: 'Adobe Creative Cloud Suite Specialist',
          company: 'Teleperformance India',
          location: 'Gurgaon / Remote',
          period: 'Apr 2025 — Jul 2025',
          responsibilities: [
            'Diagnosed and fixed application crash dumps and cross-platform software bugs across Windows, Mac, iOS, Android, Ubuntu, and Linux.',
            'Configured client devices, network routes, LAN connectivity drops, and enterprise access rights.',
            'Inspected error logs, managed diagnostic datasets, and supported subscription/payment processing workflows.',
            'Leveraged HTML5, CSS3, JavaScript, and React to inspect hybrid desktop/web components.'
          ],
          technologies: ['Adobe Creative Cloud', 'Windows/Mac/iOS/Android/Linux', 'LAN & Network Routing', 'Crash Dump Analysis', 'Payment & Data Management'],
          colorTheme: 'em',
          order: 2
        },
        {
          role: 'Technical Support Executive',
          specialization: 'Amazon Web Focus — Systems & Data Support',
          company: 'iEnergizer India',
          location: 'Noida / Gurgaon',
          period: 'Apr 2024 — Apr 2025',
          responsibilities: [
            'Diagnosed and resolved 1,500+ complex technical problems, including network drops, auth blocks, and UI glitches.',
            'Inspected HTTP headers, socket packets, and CORS payloads using Chrome DevTools to trace microservice failures.',
            'Authored execution playbooks for L2 engineers to accelerate diagnostics on core authentication modules.',
            'Executed operational data management using Power BI, MS Excel, and CRM portal administration.'
          ],
          technologies: ['Web & App Support', 'LAN & Network Diagnostics', 'Desktop Support', 'Windows Config', 'Power BI', 'MS Excel', 'CRM Portals'],
          colorTheme: 'vi',
          order: 3
        }
      ]);
      console.log('✓ [MERN Seed] Experiences collection initialized in MongoDB.');
    }

    // 3. Seed Projects
    const projCount = await Project.countDocuments();
    if (projCount === 0) {
      await Project.insertMany([
        {
          title: "Mother's Bliss Web Application",
          description: "High-performance, fully responsive web application built with TypeScript strict-type checking, Vite build optimization, and Tailwind CSS.",
          repoUrl: "https://github.com/ThakurVpSingh/mothers-bliss",
          tags: ["Vite", "TypeScript", "React", "Tailwind CSS"],
          imageUrl: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1200&auto=format&fit=crop",
          featured: true,
          category: "FullStack MERN"
        },
        {
          title: "FullStack Amazon E-Commerce Clone",
          description: "Scalable full-stack e-commerce web application featuring REST API routing, protected JWT user authentication sessions, and MongoDB schemas.",
          repoUrl: "https://github.com/ThakurVpSingh/Amazon-clone-website",
          tags: ["MERN Stack", "REST APIs", "JWT Auth", "MongoDB"],
          imageUrl: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop",
          featured: true,
          category: "FullStack MERN"
        },
        {
          title: "GitHub Profile README Generator",
          description: "Interactive developer utility tool to generate custom GitHub profile READMEs with dynamic visitor counters and activity stats badges.",
          repoUrl: "https://github.com/ThakurVpSingh/github-profile-readme-generator",
          tags: ["Open Source", "JavaScript", "Developer Utility"],
          imageUrl: "https://images.unsplash.com/photo-1618401471353-b98aedd04e11?q=80&w=1200&auto=format&fit=crop",
          featured: false,
          category: "Developer Tool"
        },
        {
          title: "Pure CSS Modern Login Page UI",
          description: "Clean authentication component design crafted with pure CSS3 animations, glassmorphic card overlays, and dynamic focus states.",
          repoUrl: "https://github.com/ThakurVpSingh/Login_page",
          tags: ["CSS3", "UI/UX Design", "Pure HTML5"],
          imageUrl: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1200&auto=format&fit=crop",
          featured: false,
          category: "UI/UX"
        }
      ]);
      console.log('✓ [MERN Seed] Projects collection initialized in MongoDB.');
    }

    // 4. Seed Skills
    await Skill.deleteMany({});
    await Skill.insertMany([
      {
        category: 'core',
        title: 'Core Competencies',
        icon: '🛡️',
        items: [
          'Technical Troubleshooting',
          'Root Cause Analysis',
          'Enterprise Client Support (International Process)',
          'Identity & Access Management (IAM)',
          'Bug Validation & Escalation',
          'Systematic Issue Isolation'
        ],
        order: 1
      },
      {
        category: 'web',
        title: 'Web Technologies',
        icon: '⚛️',
        items: [
          'React.js',
          'Node.js',
          'Express.js',
          'MongoDB (MERN Stack)',
          'JavaScript (ES6+)',
          'TypeScript',
          'HTML5',
          'CSS3',
          'RESTful APIs',
          'Next.js',
          'Redux',
          'Tailwind CSS',
          'Vite'
        ],
        order: 2
      },
      {
        category: 'os',
        title: 'OS & Networking',
        icon: '💻',
        items: [
          'macOS & Windows Administration',
          'File System Management',
          'Registry & Preference Resetting',
          'DNS & TCP/IP',
          'Browser Diagnostics',
          'Network Connectivity Troubleshooting'
        ],
        order: 3
      },
      {
        category: 'tools',
        title: 'Tools & Ecosystems',
        icon: '🛠️',
        items: [
          'SSO Integration',
          'Adobe Admin Console Management',
          'Software Installation / Licensing',
          'Enterprise Ticketing Systems (Jira / CRM)',
          'Log Analysis (Crash / Installation logs, system error reports)'
        ],
        order: 4
      },
      {
        category: 'dev',
        title: 'Development Tools',
        icon: '🔧',
        items: [
          'Git / GitHub',
          'Chrome DevTools',
          'Postman',
          'Agile / Scrum Methodologies'
        ],
        order: 5
      },
      {
        category: 'lang',
        title: 'Languages',
        icon: '💻',
        items: [
          'Python',
          'Java',
          'C / C++',
          'R Language (basics)'
        ],
        order: 6
      }
    ]);
    console.log('✓ [MERN Seed] Expanded Skills collection initialized in MongoDB.');

  } catch (err) {
    console.error('MongoDB Seeding Notice:', err.message);
  }
}

// ── MONGO DB CONNECTION & SERVER LAUNCH ───────────────────────────
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/portfolio_db';

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log(`✓ [MERN Database] Connected to MongoDB Database at ${MONGO_URI}`);
    await seedDatabase();
  })
  .catch((err) => {
    console.warn(`! [MERN Database Warning] MongoDB local connection offline (${err.message}). Running in Standalone Telemetry mode.`);
  });

app.listen(PORT, () => {
  console.log(`🚀 [MERN Server] FullStack MERN Backend API running at http://localhost:${PORT}`);
});
