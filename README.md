# DP — Developer Portfolio

A responsive developer portfolio built with React, TypeScript, Vite, Three.js and Framer Motion.

## Highlights
- Dark editorial interface with responsive navigation and project filters.
- Interactive Three.js hero geometry, reduced-motion support and a static fallback when WebGL is unavailable.
- Seven project showcases with original CSS interface illustrations; five public repository links and two private project summaries.
- Skills, education and learning sections; downloadable plain-text starter resume.
- GitHub profile link, SEO metadata and local favicon.
- GitHub Actions build checks and Pages deployment workflow.

## Local development

Node.js 20+ recommended.

```sh
npm install
npm run dev
```

Open http://127.0.0.1:5178.

```sh
npm run build
npm run preview
```

## Deploy to GitHub Pages

1. Open Settings → Pages in this repository.
2. Under Build and deployment, select GitHub Actions as Source.
3. Open Actions → Deploy portfolio to Pages → Run workflow on main.
4. Once the deployment succeeds, open the URL from the deployment job.

Expected project site: https://dipanshu6281.github.io/-developer-portfolio/ (only available after successful deployment).

## Customize
- src/data.ts: project summaries, public links, skills and education.
- public/resume.txt: editable starter resume; verify details before sending to recruiters.
- src/style.css: visual system and responsive layout.

No personal phone number, email address, exact address, private repository URL or secrets are embedded. The site uses no analytics or contact form. GitHub links open externally.

## Limitations
AI-assisted portfolio and application demos. Project visuals are original interface illustrations rather than actual screenshots. The resume is a plain-text draft, not a verified CV or PDF. GitHub profile integration uses links rather than live API statistics. WebGL performance and browser rendering still require manual verification. No certification or employment claim is made.
