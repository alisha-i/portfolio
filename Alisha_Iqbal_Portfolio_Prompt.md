# Alisha Iqbal — Premium Developer Portfolio Website
## Design & Development Specification

---

## 1. Project Objective

Design and build a **premium, fully responsive personal portfolio website** for **Alisha Iqbal** — BS Software Engineering student, Full Stack Developer, and Software Engineer. The site must function as a recruiter-facing professional showcase and a personal brand statement, suitable for internship applications, freelance pitches, and LinkedIn/resume linking.

**Success criteria:** The final product should look agency-built — not template-generic — with a distinct visual identity, flawless responsiveness, fast load times, and zero broken interactions across devices.

---

## 2. Brand & Design System

### 2.1 Color Palette
| Role | Color | Hex |
|---|---|---|
| Primary Background | Deep Navy/Black | `#05050F` – `#0B0C1E` |
| Secondary Background | Charcoal Navy | `#12132B` |
| Accent 1 (Neon Purple) | Purple | `#9D4EDD` / `#8B5CF6` |
| Accent 2 (Neon Pink) | Pink | `#F72585` / `#EC4899` |
| Gradient | Purple → Pink | `linear-gradient(135deg, #9D4EDD, #F72585)` |
| Text Primary | Off-white | `#F5F5FA` |
| Text Secondary | Muted Gray | `#9CA3AF` |
| Glass Surface | White @ low opacity | `rgba(255,255,255,0.06)` with `backdrop-filter: blur(12px)` |

### 2.2 Typography
- **Headings:** `Poppins` or `Sora` (600–800 weight) — bold, modern, geometric
- **Body:** `Inter` or `Roboto` (400–500 weight) — high legibility
- **Code/Tech tags:** `JetBrains Mono` or `Fira Code` for a developer touch
- Type scale: modular scale (e.g., 1.25 ratio) for consistent hierarchy across H1–H6

### 2.3 Visual Language
- Glassmorphism cards: `blur(10–16px)`, `1px` semi-transparent border, soft inner glow
- Neon glow shadows on hover: `box-shadow: 0 0 20px rgba(157,78,221,0.5)`
- Rounded corners: 12–20px radius for cards, 8px for buttons
- Consistent 8px spacing grid (8/16/24/32/48/64px increments)
- Gradient borders on key elements (animated conic-gradient border technique)

### 2.4 Responsive Breakpoints
- Mobile: `< 576px`
- Tablet: `576px – 992px`
- Desktop: `992px – 1440px`
- Large Desktop: `> 1440px`
- **Mobile-first approach**, with touch-friendly tap targets (min 44x44px)

---

## 3. Technical Requirements

- **Stack:** HTML5, CSS3 (custom properties for theming), Bootstrap 5, Vanilla JavaScript (ES6+)
- **Performance:** Target Lighthouse score 90+ across Performance, Accessibility, Best Practices, SEO
  - Lazy-load images (`loading="lazy"`)
  - Minified CSS/JS for production
  - Optimized/compressed images (WebP with fallback)
  - Debounced scroll/animation event listeners
- **Accessibility (WCAG 2.1 AA):**
  - Semantic HTML5 elements (`<nav>`, `<section>`, `<article>`, `<footer>`)
  - ARIA labels on interactive elements and icons
  - Keyboard-navigable menus and forms
  - Minimum 4.5:1 contrast ratio for text (verify neon-on-dark combinations)
  - Visible focus states on all interactive elements
- **SEO:**
  - Descriptive `<title>` and meta description
  - Open Graph + Twitter Card meta tags for link previews
  - Favicon set (multiple sizes)
  - Semantic heading hierarchy (single H1 per page)
- **Cross-browser support:** Latest Chrome, Firefox, Safari, Edge
- **Code quality:** Modular, commented, consistent naming conventions (BEM or utility-first), organized file structure (`/css`, `/js`, `/assets/images`, `/assets/icons`)

---

## 4. Navigation Bar

Sticky, transparent navbar with blur-on-scroll effect:
- Logo: "AI" monogram (Alisha Iqbal), animated gradient on hover
- Links: Home | About | Skills | Projects | Education | Certifications | Contact
- CTA button: **Download CV** (styled distinctly, gradient fill)
- Active-section highlight as user scrolls (scrollspy behavior)
- Hamburger menu with smooth slide-in animation on mobile

---

## 5. Hero Section

- Eyebrow text: "Hi, I'm"
- Animated name reveal: **Alisha Iqbal** (large, gradient text, subtle typing or fade-in effect)
- Rotating/typewriter title: **Full Stack Developer | Software Engineer | Problem Solver**
- Intro line: "Passionate about building scalable web applications, solving real-world problems, and continuously learning modern software development technologies."
- CTAs: **View My Projects** (primary, gradient) · **Contact Me** (secondary, outlined/glass)
- Social icons: GitHub, LinkedIn, Email — with hover glow
- Portrait/avatar in a glowing circular frame with animated rotating gradient ring
- Floating particle background (subtle, non-distracting, pauses on reduced-motion preference)
- Scroll-down indicator (animated chevron/mouse icon)

---

## 6. About Me Section

Professional narrative covering:
- BS Software Engineering student with a focus on full stack development
- Passion for solving real-world problems through code
- Continuous learner mindset — modern tools, frameworks, and best practices
- Track record of building functional, real-world software solutions

**Animated stat counters** (count up on scroll into view):
- Academic Projects
- Development Projects
- Technologies Learned
- Certifications Earned

---

## 7. Skills Section

Present as modern, interactive badge/card grid grouped by category. Each badge: icon + label, subtle hover lift and glow.

| Category | Skills |
|---|---|
| **Languages** | C++, JavaScript, HTML, CSS, SQL, MASM 8086 Assembly |
| **Frontend** | HTML5, CSS3, Bootstrap 5, JavaScript |
| **Backend** | Node.js, Express.js, PHP |
| **Databases** | MongoDB, MySQL |
| **Tools** | Git, GitHub, VS Code, Figma, Postman |
| **Concepts** | OOP, DSA, Software Engineering, Requirements Engineering, Problem Solving |

Optional: proficiency indicator (progress bar or dot rating) per skill for added polish.

---

## 8. Featured Projects Section

Each project card includes: preview image/screenshot, title, one-line value proposition, tech-stack tags, **GitHub** button, **View Details** button, and a hover tilt + glow effect.

| # | Project | Description | Suggested Tech Tags |
|---|---|---|---|
| 1 | **TradeVision Pro** | Full-stack trading dashboard with market analytics and data visualization | React/JS, Chart.js, Node.js |
| 2 | **Home Decor E-Commerce** | Full-stack e-commerce platform with a modern shopping experience | HTML/CSS, JS, Node.js, MongoDB |
| 3 | **NOVA** | Mini social media platform built with full-stack concepts | HTML/CSS, JS, Backend, DB |
| 4 | **Smart Skin Health Analysis & Routine Generator** | Software design & architecture project for skin analysis and personalized skincare recommendations | Software Architecture, UML |
| 5 | **Social Networking System** | DSA project implementing social media concepts and core data structures | C++, DSA |
| 6 | **Brick Breaker Game** | Classic arcade game built in Assembly | MASM 8086 |
| 7 | **Xonix Game** | Game built with OOP and game-dev concepts | C++, OOP |
| 8 | **UNO Game** | Digital card game implementation | C++ |
| 9 | **Mental Health Support System** | ISE project providing mental health support resources | Software Engineering |
| 10 | **Authentication UI** | Responsive, animated login/signup interface | HTML, CSS, Bootstrap, JS |

Include a filterable project grid (All / Full Stack / C++ / Assembly / Design) for recruiter convenience.

---

## 9. Education Section

Modern vertical timeline layout:

**BS Software Engineering** — *Current*
Focus areas: Software Development · Data Structures & Algorithms · Full Stack Development · Software Architecture · Requirements Engineering

---

## 10. Certifications Section

Certificate cards with issuing-body icon, title, and hover-reveal detail:
- Foundations of Agentic AI (GitHub)
- Introduction to Generative AI
- *(Reserved slot for future certifications — styled as an "in progress" placeholder card)*

---

## 11. Experience & Growth Section

Highlight trajectory, not just output:
- Academic project portfolio
- Full-stack development project work
- Continuous learning journey (courses, certifications, self-driven projects)
- Open-source and GitHub contribution activity

---

## 12. GitHub Showcase Section

- Live GitHub stats card (repos, contributions, streak)
- Contribution graph embed
- Most-used languages/technologies chart
- Pinned/highlighted repository cards

---

## 13. Contact Section

Glassmorphism contact panel:
- Email (with mailto link + copy-to-clipboard)
- GitHub / LinkedIn (icon links)
- Location: Pakistan
- Contact form: Name, Email, Subject, Message — animated floating labels, inline validation, success/error states (no page reload — JS-handled submission)

---

## 14. Footer

- Quick Links (repeat of nav)
- Social icons
- Copyright: "© 2026 Alisha Iqbal. All rights reserved."
- Back-to-top button (smooth scroll, appears after scroll threshold)

---

## 15. Animation & Interaction Details

- Scroll-triggered fade-up/reveal animations (Intersection Observer, staggered for grids)
- Floating particle background (lightweight, canvas or CSS-based)
- Neon glow hover states on buttons, cards, and icons
- Animated count-up statistics
- Smooth-scroll navigation with easing
- 3D tilt effect on project cards (subtle, mouse-tracked)
- Animated gradient borders on key CTAs
- Typewriter/rotating text effect for hero subtitle
- **Respect `prefers-reduced-motion`** for accessibility — disable/simplify heavy animations when set

---

## 16. Deliverables

- Clean, well-commented, production-ready code (HTML/CSS/JS separated into organized files)
- Fully responsive across mobile, tablet, and desktop breakpoints
- Cross-browser tested
- Optimized assets (compressed images, minified code for deployment)
- Placeholder-ready sections for: profile photo, resume/CV file, GitHub username, LinkedIn URL, email address, and real project screenshots/links

---

## 17. Final Goal

The finished portfolio must read as a **premium, professional software engineer's personal site** — one that instantly communicates technical credibility, design sensibility, and project depth. It should be strong enough to anchor internship applications, freelance pitches, LinkedIn profile links, and future full-time job applications.
