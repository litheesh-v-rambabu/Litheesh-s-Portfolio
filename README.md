# Litheesh V R — Personal Portfolio

A personal portfolio website built with React and Vite, with a dark glass design, a Ctrl/Cmd+K command palette, multi-page routing, and a PHP SMTP contact form. Live at [litheesh.com](https://litheesh.com).

---

## Tech Stack

- **Framework**: React 18 + Vite
- **Routing**: React Router DOM (SPA with multiple pages)
- **3D Graphics**: Three.js, @react-three/fiber, @react-three/drei (lazy-loaded for the Contact page globe only)
- **Animations**: Framer Motion
- **Styling**: Tailwind CSS
- **Contact Form**: PHP + PHPMailer (SMTP)
- **SEO**: React Helmet Async
- **Runtime**: Node v22.22.0 / npm v10.9.4

---

## Pages

| Route | Description |
|---|---|
| `/` | Home: hero, about, featured projects, experience, skills, credentials |
| `/about` | Bio, education, focus areas and skills |
| `/experience` | Work timeline |
| `/projects` | All projects with AI/ML and Web tabs, search, and a detail view at `/projects#project-slug` |
| `/certifications` | Certifications |
| `/achievements` | Publications and achievements |
| `/contact` | Contact form with 3D Earth |
| `/privacy-policy` | Privacy policy |

---

## Features

- Command palette (Ctrl/Cmd+K or `/`) to jump to any page, project, role or link
- Floating navbar with the active section highlighted, and a full-screen menu on phones
- Filterable, searchable project gallery with shareable detail popups
- Scroll progress bar, back-to-top button and reduced-motion support
- CSS aurora background (no WebGL on most pages)
- SHISIYA, a built-in keyword chatbot that answers questions about the resume
- SEO meta tags and JSON-LD per page
- Fully responsive with a custom `xs: 450px` breakpoint

---

## Project Structure

```
Litheesh-s-Portfolio/
├── index.html
├── vite.config.js
├── tailwind.config.cjs
├── api/
│   ├── contact.php          ← SMTP contact endpoint
│   ├── config.example.php   ← Copy to config.php and add credentials
│   └── vendor/              ← PHPMailer (included)
└── src/
    ├── main.jsx
    ├── App.jsx              ← Layout, routes and redirects
    ├── index.css            ← Design tokens and shared component classes
    ├── pages/               ← One file per route
    ├── components/
    │   ├── Navbar.jsx, Hero.jsx, Contact.jsx, Footer.jsx, Chatbot.jsx, SEO.jsx
    │   ├── ui/              ← Background, CommandPalette, Reveal, SectionHeader, Icons…
    │   ├── sections/        ← ExperienceTimeline, ProjectExplorer, ProjectModal, SkillsGrid…
    │   └── canvas/Earth.jsx ← The only 3D scene
    ├── constants/
    │   └── index.js         ← All site content lives here
    └── utils/slug.js
```

---

## Getting Started

**Prerequisites**: Node v22+ and npm v10+. For the contact form locally: PHP 8+.

```bash
# 1. Clone the repository
git clone https://github.com/litheesh-v-rambabu/Litheesh-s-Portfolio.git
cd Litheesh-s-Portfolio

# 2. Install dependencies
npm install --legacy-peer-deps

# 3. Configure the contact API
cp api/config.example.php api/config.php
# Edit api/config.php with your SMTP host, username, and app password

# 4. Start the PHP API (terminal 1)
npm run dev:api

# 5. Start the frontend (terminal 2)
npm run dev
# Runs at http://localhost:5173 — form requests proxy to the PHP API
```

---

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start local dev server with hot reload |
| `npm run dev:api` | Start PHP API at `http://127.0.0.1:8080` for contact form |
| `npm run build` | Build optimized production bundle to `dist/` |
| `npm run preview` | Serve the production build locally at port 4173 |

---

## Contact Form (SMTP)

The contact form posts JSON to `/api/contact.php`, which sends email via SMTP using PHPMailer.

**Local setup**

1. Copy `api/config.example.php` to `api/config.php`.
2. Fill in SMTP settings (Gmail example: host `smtp.gmail.com`, port `587`, encryption `tls`, and a Google [App Password](https://myaccount.google.com/apppasswords)).
3. Run `npm run dev:api` and `npm run dev` in separate terminals.

**Production deployment (PHP hosting)**

1. Upload the built `dist/` files and the entire `api/` folder to your web root.
2. Create `api/config.php` on the server with production SMTP credentials.
3. Ensure your domain is listed in `allowed_origins` inside `config.php`.
4. Confirm `https://yourdomain.com/api/contact.php` is reachable.

If you prefer Composer on the server instead of the bundled vendor folder, run `composer install` inside `api/` and remove the committed `vendor/` directory.

---

## Updating Content

All site content (profile, bio, skills, work experience, projects, certifications and achievements) is managed from a single file:

```
src/constants/index.js
```

**To add a project**, follow the template in the comments inside that file and set `category` to either `"aiml"` or `"web"`.

**To add a certification**, append an entry to the `certifications` array using the template provided in comments.

**To update experience**, edit the `experiences` array. Entries are ordered newest to oldest. A role without a logo can set `icon: null` and `initials` instead.

**To change the home page's featured projects**, edit `FEATURED` in `src/pages/HomePage.jsx`.

**The chatbot's answers** are written in `src/components/Chatbot.jsx` (`intents`). Update them when the resume changes.

**To add company logos**, save the image to `src/assets/company/`, export it from `src/assets/index.js`, then import it in `constants/index.js`.

---

## Work Experience

1. AI Engineering Intern — Origin Studios via Ganson Street (Aug 2026 – Present)
2. Software AI Engineer — Isahghan Minds (Dec 2023 – Aug 2025)
3. Software Engineer Intern — ESI Software (Aug 2023 – Nov 2023)
4. Machine Learning Intern — Coincent.ai (Apr 2023 – May 2023)
5. Freelance Web Developer — Self-Employed (Mar 2023 – Present)

---

## Projects

**AI/ML:** Multi-Agent RAG Platform, Agent Flight Recorder, Enterprise GenAI RAG API, ML Model Serving Pipeline, SmartSnow, Code Suggester, Diffusion-Based Peptide Sequencing, Brain Tumor Segmentation, NLTA, Blockchain e-Voting

**Web:** Isanghan Minds, Stavat Artventure

---

## License

This project is for personal portfolio use. Feel free to use it as a reference or template — attribution appreciated but not required.

Last updated: December 2026.
