# AKASH — THE SERIES

![Akash — The Series Preview](public/assets/og-image.jpg)

A cinematic, streaming-inspired personal portfolio for **Akash Mishra** — third-year B.Tech Computer Science (AI & ML) student at **United College of Engineering and Research, Prayagraj**, full-stack developer, and **IEEE UPCON 2026 Best Paper Award** recipient.

> Inspired by modern streaming interfaces as a personal portfolio design. Not affiliated with Netflix or any other streaming platform.

---

## Highlights

- **Opening Title Sequence & Profile Switcher** — cinematic intro with keyboard shortcuts (`Enter`/`Esc` to skip) and four viewer profiles (`Akash`, `Recruiter`, `Developer`, `Creative`) that reorder sections dynamically.
- **Featured Originals (Projects)** — interactive horizontal showcase on desktop and swipe rail on mobile, with detailed architecture/impact modals:
  - **Quorum** — four-agent research pipeline (`Python`, `LangChain`, `Groq API`, `Streamlit`).
  - **SpeakMirror** — five-stage public-speaking practice platform (`Next.js`, `Supabase`, `PostgreSQL`, `MediaPipe`) live at [speakmirror.in](https://www.speakmirror.in).
  - **Employee Attrition Prediction System** — ML workflow with SMOTE balancing achieving 78.7% attrition recall (`Python`, `pandas`, `scikit-learn`, `Streamlit`).
- **Awards, Research & Credentials** — dedicated lightbox viewer ([`CertificateModal.tsx`](src/components/CertificateModal.tsx)) displaying:
  - **IEEE UPCON 2026 Best Paper Award** (IIT Kanpur, Paper ID-159)
  - **Oracle Certified Foundations Associate — Agentic AI**
  - **IIHMF, MNNIT Foundation AI/ML Summer Internship**
  - **IBM SkillsBuild — Machine Learning with Python**
- **Journey & Experience** — season-and-episode timeline covering academics, MNNIT Foundation internship, **Google Student Ambassador**, **Project Parivartan**, and **GSSoC**.
- **Built-in Resume Viewer** — designed inline resume sheet, full-screen PDF modal, and direct download.
- **Accessibility & Performance** — respects `prefers-reduced-motion`, lazy-loads modals, serves responsive WebP portraits, and builds cleanly to static assets.

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite 6
- **Styling:** Tailwind CSS 4
- **Motion & Scrolling:** Framer Motion, Lenis
- **Media Pipeline:** Sharp (`npm run images`)
- **Deployment:** Vercel (configured via [`vercel.json`](vercel.json))

---

## Run Locally

Requires **Node.js 18+**.

```bash
git clone https://github.com/akashmishra1910/portfolio1.git
cd portfolio1
npm install
npm run dev
```

Build and preview the production bundle:

```bash
npm run build
npm run preview
```

---

## Updating Content

All portfolio data lives in a single file: **[`src/data/portfolio.ts`](src/data/portfolio.ts)**.

| Content | Where to edit |
| --- | --- |
| Bio, contact details, links | `profile` |
| Education & experience | `education`, `experience` |
| Projects (add live URLs, GitHub, screenshots) | `projects` |
| Awards & certifications | `achievements`, `certifications` |
| Skills & cross-references | `skillCategories`, `skillEvidence` |
| Journey seasons & episodes | `seasons` |
| Top 10 picks & Play Intro reel | `topPicks`, `introSlides` |
| Viewer profile section order | `viewerProfiles` |

### Updating images & resume

- **Portrait & OG image:** replace `public/assets/akash/portrait-source.jpg` and run `npm run images` to regenerate `portrait-{420,720,1100}.webp` and `og-image.jpg`.
- **Certificates & photos:** add files under `public/assets/akash/` and point the matching `image` field in `src/data/portfolio.ts` to `/assets/akash/<filename>`.
- **Project screenshots:** set the optional `image` field on any item in `projects` to replace its default vector artwork.
- **Resume PDF:** replace `public/assets/Akash_Mishra_Resume.pdf`.

---

## Project Structure

```text
public/
  assets/
    akash/                   # Source portrait, certificates, and campus photo
    Akash_Mishra_Resume.pdf  # Embedded & downloadable resume
    og-image.jpg             # Social share preview card
    portrait-*.webp          # Responsive portrait sizes
  favicon.svg
scripts/
  build-images.mjs           # Generates responsive WebPs and og-image.jpg
src/
  data/portfolio.ts          # Single source of truth for all site content
  hooks/                     # Smooth scroll, media queries, section progress
  components/
    OpeningSequence.tsx      # Title intro sequence
    ProfileSelector.tsx      # Viewer profile selector
    Navbar.tsx               # Scroll-aware navigation bar
    Hero.tsx                 # Main billboard and floating highlights
    About.tsx                # Bio, quick facts, and campus snapshot
    Seasons.tsx              # Journey timeline (seasons & episodes)
    Originals.tsx            # Pinned desktop showcase / mobile swipe rail
    ProjectCard.tsx          # Project card with live/repo actions
    ProjectModal.tsx         # Full-screen project detail modal
    TopPicks.tsx             # Top 10 highlights row
    Skills.tsx               # Categorized skills grid
    Achievements.tsx         # Awards, leadership, and credentials rail
    CertificateModal.tsx     # Portaled full-screen certificate lightbox
    ResumeViewer.tsx         # Inline resume summary & download actions
    ResumeModal.tsx          # Full-screen PDF viewer
    FinalCTA.tsx             # Contact section & footer
  App.tsx                    # Stage flow & lazy-loaded overlays
```

---

## Keyboard Shortcuts

- **Opening sequence:** `Enter` or `Esc` skips the intro.
- **Play Intro reel:** `Space` pauses/resumes, `←` / `→` switches slides, `Esc` closes.
- **Modals (Project, Certificate, Resume):** `Esc` closes.

---

## Contact

- **Email:** [akashmishra1910@gmail.com](mailto:akashmishra1910@gmail.com)
- **LinkedIn:** [linkedin.com/in/akashmishra19](https://linkedin.com/in/akashmishra19)
- **GitHub:** [github.com/akashmishra1910](https://github.com/akashmishra1910)
- **SpeakMirror:** [speakmirror.in](https://www.speakmirror.in)

---

## Attribution

Portfolio layout and architecture adapted from [Sushmitadasari/Portfolio_series](https://github.com/Sushmitadasari/Portfolio_series).
