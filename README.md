# bhargav-portfolio

The portfolio of Bhargav Ponkiya: https://bhargav-ponkiya-dev.vercel.app

One page for employers and clients: experience, tech stack, four personal projects and a way to talk. Built with Next.js, TypeScript, Tailwind CSS and Three.js.

## Run it

```bash
npm ci
npm run dev      # http://localhost:3000
npm run lint && npx tsc --noEmit && npm run build
```

No environment variables.

## Where things are

| File | What |
|---|---|
| `src/content/projects.ts` | Projects: text, measured results with a link to the method, pictures |
| `src/content/experience.ts` | Jobs, the timeline dates and the tech stack. Keep in step with `resume.tex` |
| `src/content/values.ts` | How I work: each value with something to check |
| `src/components/Timeline.tsx` | The career timeline, drawn to scale from the real dates |
| `src/three/` | The 3D scenes (plain Three.js). They load only when nearly on screen, stop when off screen, and show one still frame if the visitor prefers less motion |
| `src/assets/hero-poster.webp` | First frame of the hero, shown until the 3D is ready or if WebGL is missing. Take it again after changing `hero.ts` |
| `src/components/WakeServers.tsx` | Wakes the two free demo servers when a visitor starts reading |
| `resume.tex`, `resume.cls` | The CV. Run `pdflatex resume.tex` twice and copy the PDF to `public/Bhargav-Ponkiya-CV.pdf` |

## Add a project

Add an entry to `src/content/projects.ts`, a picture to `src/assets` and a `.panel-<id>` colour to `globals.css`.
