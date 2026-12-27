# AKASH — THE SERIES

Personal streaming-inspired portfolio for **Akash Mishra** — B.Tech Computer Science (AI & ML) student, full-stack developer, and IEEE UPCON 2026 Best Paper Award recipient.

## Run locally

Requires **Node.js 18+**.

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Updating content

All profile details, links, projects, experience, achievements, certifications, skills, and timeline episodes live in one file:

- [`src/data/portfolio.ts`](src/data/portfolio.ts)

### Replacing images or resume

- **Portrait:** replace `public/assets/akash/portrait-source.jpg` and run `npm run images` to regenerate responsive WebP files and `public/assets/og-image.jpg`.
- **Certificates & photos:** drop images into `public/assets/akash/` and update the matching `image` paths in `src/data/portfolio.ts`.
- **Project screenshots:** set the optional `image` field on any project in `projects` inside `src/data/portfolio.ts` to replace its vector artwork.
- **Resume PDF:** replace `public/assets/Akash_Mishra_Resume.pdf`.

## Project structure

```
src/
  data/portfolio.ts          # Single source of truth for all site content
  App.tsx                    # Stage flow (opening -> profiles -> home) and overlays
  components/
    OpeningSequence.tsx      # Intro title sequence
    ProfileSelector.tsx      # Viewer profile switcher (reorders sections)
    Hero.tsx                 # Main billboard and floating highlights
    About.tsx                # Bio, quick facts, and campus photo
    Seasons.tsx              # Journey timeline (seasons & episodes)
    Originals.tsx            # Pinned desktop showcase / mobile swipe rail
    ProjectCard.tsx          # Project card
    ProjectModal.tsx         # Full-screen project breakdown overlay
    TopPicks.tsx             # Top 10 highlights rail
    Skills.tsx               # Categorized skills with cross-references
    Achievements.tsx         # Awards, leadership, and credentials rail
    CertificateModal.tsx     # Full-screen certificate image viewer
    ResumeViewer.tsx         # Inline resume summary + actions
    ResumeModal.tsx          # Full-screen PDF viewer
    FinalCTA.tsx             # Contact section and footer
```

## Stack

React 18, TypeScript, Vite 6, Tailwind CSS 4, Framer Motion, Lenis, Sharp.
