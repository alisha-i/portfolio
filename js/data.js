/* ==========================================================================
   Portfolio content — edit this file to add or update projects and skills.
   Every project needs: id, title, tagline, category, cover, summary,
   highlights[], tech[], links{}. Optional: status, featured, note.
   ========================================================================== */

const GITHUB = 'https://github.com/alisha-i';

window.PORTFOLIO = {
  projects: [
    {
      id: 'rahbar',
      title: 'RAHBAR',
      tagline: 'University-rules AI assistant on Kubernetes',
      category: 'ai',
      featured: true,
      status: 'Course project · Fall 2026',
      cover: 'assets/projects/rahbar.svg',
      summary:
        'A retrieval-augmented assistant that answers student questions only from the university’s official rule documents, shows the exact document and section it used, and says so honestly when the documents do not cover a question.',
      highlights: [
        'Grounded answers with citations from a Chroma vector store and Llama 3.2 (Ollama), with a Redis answer cache',
        'Prompt-injection guardrail and a trace recorded for every answer',
        'Three-level evaluation on a golden question set, plus an automated PASS/FAIL release gate',
        'Document verification and incremental re-indexing that only embeds what changed',
        'Runs on Kubernetes: autoscaling API, Chroma StatefulSet, indexer Jobs and NetworkPolicies',
        'CI on every push and CD on merge with GitHub Actions'
      ],
      tech: ['Python', 'FastAPI', 'ChromaDB', 'Ollama', 'Redis', 'Docker', 'Kubernetes', 'GitHub Actions'],
      note: 'Built with Musfirah Hamid for Software Construction & Development.',
      links: { github: `${GITHUB}/rahbar-rag-k8s` }
    },
    {
      id: 'civicpulse',
      title: 'CivicPulse',
      tagline: 'AI-powered smart-city complaint triage',
      category: 'ai',
      featured: true,
      status: 'Completed',
      cover: 'assets/projects/civicpulse.svg',
      summary:
        'Municipal teams receive thousands of complaints a day. CivicPulse automatically categorises, prioritises and routes each citizen complaint to the right department.',
      highlights: [
        'LLM triage with Groq Llama 3 and a rule-based fallback engine when the model fails or times out',
        'FastAPI backend with PostgreSQL (Alembic migrations) and Redis',
        'Automated test suite (78% coverage) and k6 load-testing script',
        'One-command local setup with Docker Compose; Kubernetes manifests with autoscaling',
        'CI, CD and release workflows, architecture decision records and a runbook'
      ],
      tech: ['Python', 'FastAPI', 'PostgreSQL', 'Redis', 'Groq Llama 3', 'Next.js', 'Docker', 'Kubernetes', 'k6'],
      links: { github: `${GITHUB}/CivicPulse` }
    },
    {
      id: 'borrowbox',
      title: 'BorrowBox',
      tagline: 'Community tool & equipment lending platform',
      category: 'fullstack',
      status: 'In development',
      cover: 'assets/projects/borrowbox.webp',
      summary:
        '“Lend it. Borrow it. Track it.” A platform where neighbours lend and borrow tools and equipment. The core client, API and database are in place and features are actively being built.',
      highlights: [
        'React 18 + Vite client with browse, item detail, dashboard and admin pages and protected routes',
        'Express API with controllers for auth, items, categories, bookings, reviews and admin',
        'PostgreSQL schema for users, items, bookings, condition logs and reviews, with seed data'
      ],
      tech: ['React', 'Vite', 'Node.js', 'Express', 'PostgreSQL'],
      links: { github: `${GITHUB}/BorrowBox` }
    },
    {
      id: 'projectvibe',
      title: 'ProjectVibe',
      tagline: 'Collaborative project management tool',
      category: 'fullstack',
      status: 'CodeAlpha internship · Task 3',
      cover: 'assets/projects/projectvibe.webp',
      summary:
        'A Trello-style workspace where teams create projects, organise work into boards and track tasks with comments.',
      highlights: [
        'Drag-and-drop Kanban boards built with dnd-kit',
        'Projects, boards, tasks and comments modelled in MongoDB with Mongoose',
        'JWT authentication with bcrypt password hashing and protected API routes',
        'React + Tailwind CSS frontend with dashboard, board and task-detail views'
      ],
      tech: ['React', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'JWT'],
      links: { github: `${GITHUB}/codealpha_task3` }
    },
    {
      id: 'zyro',
      title: 'Zyro Motors',
      tagline: 'Car showroom management platform',
      category: 'fullstack',
      status: 'Completed',
      cover: 'assets/projects/zyro-motors.webp',
      summary:
        'A premium car showroom platform with a public landing page and separate portals for admins, managers and customers.',
      highlights: [
        'Admin portal for inventory, cars, orders, applications, suppliers, customers and users',
        'Reports, analytics dashboards and system-activity views with Recharts',
        'Redux Toolkit state management, Material UI and Framer Motion page transitions',
        'Express + MongoDB user API'
      ],
      tech: ['React', 'Redux', 'Material UI', 'Node.js', 'Express', 'MongoDB'],
      links: { github: `${GITHUB}/Car-Showroom` }
    },
    {
      id: 'decore',
      title: 'DECORÉ',
      tagline: 'Home décor e-commerce store',
      category: 'fullstack',
      status: 'CodeAlpha internship · Task 1',
      cover: 'assets/projects/decore.webp',
      summary:
        'A full-stack home décor store with a calm, premium shopping experience from browsing to order confirmation.',
      highlights: [
        'Categories, best-sellers, product pages, wishlist and cart',
        'Checkout, payment and order-confirmation flow with order history',
        'Express server backed by an SQLite database with a seed script'
      ],
      tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Express', 'SQLite'],
      links: { github: `${GITHUB}/codealpha_task1` }
    },
    {
      id: 'bloom',
      title: 'Bloom & Bliss',
      tagline: 'Luxury floral boutique website',
      category: 'frontend',
      status: 'Live',
      cover: 'assets/projects/bloom-and-bliss.webp',
      summary:
        'A fully responsive, frontend-only e-commerce website for a luxury floral boutique, designed in blush pink, cream and rose-gold tones.',
      highlights: [
        'Shop by collection and by occasion: birthday, anniversary and wedding',
        'Product, cart, wishlist, login, sign-up and profile pages',
        'Smooth animations and mobile-first responsive layouts'
      ],
      tech: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript'],
      links: { github: `${GITHUB}/Bloom-n-Bliss`, live: 'https://alisha-i.github.io/Bloom-n-Bliss/' }
    },
    {
      id: 'nova',
      title: 'NOVA Social',
      tagline: 'Mini social media platform',
      category: 'frontend',
      status: 'CodeAlpha internship · Task 2',
      cover: 'assets/projects/nova.webp',
      summary: 'A mini social media app interface — “Moments that matter.”',
      highlights: [
        'Feed, messages, notifications and profile screens',
        'Login screen and left/right sidebars built as reusable React components',
        'Styled with Tailwind CSS and Lucide icons'
      ],
      tech: ['React', 'Vite', 'Tailwind CSS'],
      links: { github: `${GITHUB}/codealpha_task2` }
    },
    {
      id: 'securely',
      title: 'Securely',
      tagline: 'Animated authentication UI',
      category: 'frontend',
      status: 'Live',
      cover: 'assets/projects/securely.webp',
      summary: 'A modern, animated login and sign-up interface.',
      highlights: ['Welcome, login and sign-up pages', 'Glowing gradients and smooth micro-animations'],
      tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
      links: {
        github: `${GITHUB}/Animated-login-sigup-page`,
        live: 'https://alisha-i.github.io/Animated-login-sigup-page/'
      }
    },
    {
      id: 'skin',
      title: 'Smart Skin Health System',
      tagline: 'Skincare analysis & routine generator',
      category: 'systems',
      status: 'Team project',
      cover: 'assets/projects/smart-skin.webp',
      summary:
        'A JavaFX desktop application for personalised skin-health tracking, routine generation, ingredient-conflict detection, appointment booking and expert validation.',
      highlights: [
        'Layered 3-tier architecture: JavaFX UI, service layer and JDBC repositories over MySQL',
        'Strategy, Factory, Singleton and Observer design patterns',
        'I owned use cases UC11–UC15 in a three-person team'
      ],
      tech: ['Java', 'JavaFX', 'MySQL', 'JDBC', 'Maven'],
      links: { github: `${GITHUB}/Smart-Skin-Health-Analysis-Routine-Generator-System` }
    },
    {
      id: 'social',
      title: 'Social Networking System',
      tagline: 'Graph-powered social network in C++',
      category: 'systems',
      status: 'DSA project',
      cover: 'assets/projects/social-network.webp',
      summary:
        'A console social network where users, friendships, messages and posts are built on custom data structures.',
      highlights: [
        'Friendship graph with friend recommendations and shortest path between users',
        'Community detection, interest matching and ranking users by activity',
        'Messaging, likes, personalised and trending feeds, and undo for the last activity'
      ],
      tech: ['C++', 'Graphs', 'Data Structures'],
      links: { github: `${GITHUB}/Social-Networking-System` }
    },
    {
      id: 'xonix',
      title: 'Xonix',
      tagline: 'Arcade territory-capture game',
      category: 'games',
      status: 'Completed',
      cover: 'assets/projects/xonix.svg',
      summary: 'A C++ remake of the classic Xonix arcade game using SFML.',
      highlights: [
        'Single-player and two-player modes',
        'Easy, Medium, Hard and Continuous difficulty levels with power-ups',
        'Top-5 leaderboard saved to file, timer, music and sound effects'
      ],
      tech: ['C++', 'SFML', 'OOP'],
      links: { github: `${GITHUB}/Xonix-Game` }
    },
    {
      id: 'brick',
      title: 'Brick Breaker',
      tagline: 'Arcade game in Assembly',
      category: 'games',
      status: 'Completed',
      cover: 'assets/projects/brick-breaker.webp',
      summary: 'Classic arcade game developed in MASM 8086 Assembly Language.',
      highlights: [],
      tech: ['MASM 8086', 'Assembly'],
      links: {},
      note: 'Source code is not published on GitHub yet.'
    }
  ],

  filters: [
    { key: 'all', label: 'All work' },
    { key: 'ai', label: 'AI & Cloud' },
    { key: 'fullstack', label: 'Full Stack' },
    { key: 'frontend', label: 'Frontend' },
    { key: 'systems', label: 'Systems & Desktop' },
    { key: 'games', label: 'Games' }
  ],

  /* icon: file in assets/tech/ (without .svg), or null for a text glyph.
     dark: true inverts dark logos so they show on the dark background. */
  skills: [
    {
      title: 'Languages',
      blurb: 'From high-level apps down to the metal.',
      accent: 'rose',
      items: [
        { name: 'Python', icon: 'python' },
        { name: 'Java', icon: 'java' },
        { name: 'C++', icon: 'cplusplus' },
        { name: 'JavaScript', icon: 'javascript' },
        { name: 'SQL', icon: null },
        { name: 'MASM 8086', icon: null }
      ]
    },
    {
      title: 'Frontend',
      blurb: 'Interfaces that feel polished and alive.',
      accent: 'mint',
      items: [
        { name: 'React', icon: 'react' },
        { name: 'Redux', icon: 'redux' },
        { name: 'Tailwind CSS', icon: 'tailwindcss' },
        { name: 'Bootstrap 5', icon: 'bootstrap' },
        { name: 'HTML5', icon: 'html5' },
        { name: 'CSS3', icon: 'css3' },
        { name: 'Three.js', icon: 'threejs', dark: true },
        { name: 'JavaFX', icon: 'java' }
      ]
    },
    {
      title: 'Backend & APIs',
      blurb: 'Clean services with solid contracts.',
      accent: 'rose',
      items: [
        { name: 'Node.js', icon: 'nodejs' },
        { name: 'Express.js', icon: 'express', dark: true },
        { name: 'FastAPI', icon: 'fastapi' },
        { name: 'PHP', icon: 'php' },
        { name: '.NET', icon: 'dotnetcore' },
        { name: 'REST & JWT', icon: null }
      ]
    },
    {
      title: 'Databases',
      blurb: 'Relational, document and in-memory.',
      accent: 'mint',
      items: [
        { name: 'PostgreSQL', icon: 'postgresql' },
        { name: 'MySQL', icon: 'mysql', lift: true },
        { name: 'MongoDB', icon: 'mongodb' },
        { name: 'SQLite', icon: 'sqlite' },
        { name: 'Redis', icon: 'redis' },
        { name: 'ChromaDB', icon: null }
      ]
    },
    {
      title: 'AI & Data',
      blurb: 'Grounded, evaluated, trustworthy AI.',
      accent: 'rose',
      items: [
        { name: 'RAG pipelines', icon: null },
        { name: 'LLMs · Ollama · Groq', icon: null },
        { name: 'Evaluation & guardrails', icon: null },
        { name: 'Pandas', icon: 'pandas' },
        { name: 'scikit-learn', icon: 'scikitlearn' },
        { name: 'Jupyter', icon: 'jupyter' },
        { name: 'Streamlit', icon: 'streamlit' }
      ]
    },
    {
      title: 'DevOps & Quality',
      blurb: 'Ship it, test it, keep it running.',
      accent: 'mint',
      items: [
        { name: 'Docker', icon: 'docker' },
        { name: 'Kubernetes', icon: 'kubernetes' },
        { name: 'GitHub Actions', icon: 'githubactions' },
        { name: 'pytest', icon: 'pytest' },
        { name: 'k6 load testing', icon: null },
        { name: 'Git & GitHub', icon: 'git' },
        { name: 'Linux', icon: 'linux' },
        { name: 'Postman', icon: 'postman' },
        { name: 'Figma', icon: 'figma' }
      ]
    }
  ],

  concepts: [
    'Object-Oriented Programming',
    'Data Structures & Algorithms',
    'Design Patterns',
    'Software Architecture',
    'Requirements Engineering',
    'Software Quality Engineering',
    'SDLC & Agile',
    'Problem Solving'
  ],

  marquee: [
    'python', 'react', 'kubernetes', 'docker', 'fastapi', 'nodejs', 'java', 'cplusplus', 'postgresql',
    'mongodb', 'redis', 'tailwindcss', 'githubactions', 'javascript', 'mysql', 'figma', 'pytest', 'git'
  ]
};
