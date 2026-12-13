# Vivek Kumar Choudhary · Portfolio

My personal portfolio site: experience, projects, skills and contact, in one fast single-page app.

![React](https://img.shields.io/badge/React-19-61dafb) ![Vite](https://img.shields.io/badge/Vite-8-646cff) ![CSS](https://img.shields.io/badge/styling-plain%20CSS-0f8f84)

## Features

- **Project case studies:** every project card opens a detailed view (problem → what I built → results → stack). Each one has a shareable link, e.g. `/#projects/deblurdiff`, and you can move between them with ← / →.
- **Filterable project grid:** GenAI & NLP, Vision & Diffusion, ML & Optimization, Full-Stack, Robotics & Hardware.
- **Command palette:** press `Ctrl K` / `⌘ K` to jump to any section or project, open my profiles or copy my email.
- **Skill → project links:** hover a skill to see which projects and internships used it.
- **Animated hero:** an interactive node-graph background, a typing terminal and count-up stats.
- **Dark / light theme:** remembered between visits.
- **Accessible and responsive:** keyboard navigable, native `<dialog>` modals, `prefers-reduced-motion` support, mobile layout.
- No UI framework, no CSS framework, no runtime dependencies beyond React.

## Run locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Editing content

All text lives in [`src/data.js`](src/data.js): profile, experience, projects, skills, achievements and education. Components only read from it, so updating the site rarely needs a component change.

- **Adding a photo:** save a square image (around 400×400 px) as **`public/photo.jpg`**. It shows in the About section automatically; until then, the "VC" monogram is shown. To use a different file name or format (e.g. `me.png`), change `profile.photo` in `src/data.js` to `'/me.png'`.
- **Resume:** the resume is served from `public/Vivek_Kumar_Choudhary_Resume.pdf`. Replace that file to update it, keeping the same name. To hide the Resume buttons, set `profile.resume` to `''`.
- **Coding ratings:** LeetCode and Codeforces ratings are in `competitive` in `src/data.js`. Update the numbers and the `asOf` date when they change.
- **New project:** add an object to `projects`. Set `featured: true` to pin it to the top.

## Project structure

```
src/
├── data.js              # all site content
├── App.jsx              # layout, theme, command palette, deep links
├── styles.css           # design tokens + all styles
├── hooks/               # scroll reveal, active nav section
└── components/          # Hero, Experience, Projects, ProjectModal, Skills, ...
```

## Deploy

The site is a static build. On [Vercel](https://vercel.com), import the repo and keep the defaults (framework: Vite, output: `dist`). It also works on Netlify, Cloudflare Pages and GitHub Pages.
