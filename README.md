# bhargav-portfolio

The portfolio of Bhargav Ponkiya: https://bhargav-ponkiya-dev.vercel.app

One page that lets a visitor try three AI products in small samples, then open the real ones. Built with Next.js, TypeScript and Tailwind CSS.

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
| `src/content/projects.ts` | Projects: text, measured results with their source and date, links, pictures |
| `src/content/experience.ts` | Jobs and skills. Keep in step with `resume.tex` |
| `src/components/Scenes.tsx` | The interactive samples on the first screen. Saved text, no server calls |
| `src/components/WakeServers.tsx` | Wakes the two free demo servers when a visitor starts reading |
| `resume.tex`, `resume.cls` | The CV. Run `pdflatex resume.tex` twice and copy the PDF to `public/Bhargav-Ponkiya-CV.pdf` |

## Add a project

Add an entry to `src/content/projects.ts`, two pictures to `src/assets` and a `.panel-<id>` colour to `globals.css`. To show it on the first screen, add a scene with the same id and list it in `Hero.tsx`.
