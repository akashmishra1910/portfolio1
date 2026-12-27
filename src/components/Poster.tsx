import type { ReactNode } from 'react';
import type { Palette, Project } from '../data/portfolio';

/**
 * Generated backdrop art for cards and posters using each item's palette.
 */
export function PosterBackdrop({ palette, children, className = '' }: { palette: Palette; children?: ReactNode; className?: string }) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        background: `radial-gradient(120% 90% at 85% 10%, ${palette.via} 0%, transparent 60%),
          radial-gradient(90% 80% at 0% 100%, ${palette.from} 0%, transparent 70%),
          linear-gradient(160deg, ${palette.from} 0%, ${palette.to} 100%)`,
      }}
    >
      <div
        aria-hidden
        className="absolute -right-1/4 -top-1/3 h-[140%] w-[70%] rotate-[18deg] opacity-40 blur-2xl"
        style={{ background: `linear-gradient(90deg, transparent, ${palette.accent}55, transparent)` }}
      />
      <div aria-hidden className="absolute inset-0 opacity-[0.18] [background-image:repeating-linear-gradient(0deg,rgba(255,255,255,0.06)_0px,rgba(255,255,255,0.06)_1px,transparent_1px,transparent_4px)]" />
      {children}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />
    </div>
  );
}

/**
 * Artwork for each project card: renders the real screenshot when provided,
 * otherwise falls back to a clean vector motif matched to the project.
 */
export function ProjectArt({ project, className = '' }: { project: Project; className?: string }) {
  if (project.image) {
    return (
      <div className={`absolute inset-0 overflow-hidden ${className}`}>
        <img src={project.image} alt={`${project.title} preview`} className="h-full w-full object-cover object-center" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/15" />
      </div>
    );
  }

  const accent = project.palette.accent;
  return (
    <PosterBackdrop palette={project.palette} className={className}>
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <radialGradient id={`g-${project.id}`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.5" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="290" cy="120" r="130" fill={`url(#g-${project.id})`} />

        {project.motif === 'agents' && (
          <g transform="translate(198 44)" fill="none" stroke={accent}>
            <line x1="36" y1="36" x2="128" y2="36" strokeWidth="2" strokeOpacity="0.45" />
            <line x1="36" y1="36" x2="36" y2="128" strokeWidth="2" strokeOpacity="0.45" />
            <line x1="128" y1="36" x2="128" y2="128" strokeWidth="2" strokeOpacity="0.45" />
            <line x1="36" y1="128" x2="128" y2="128" strokeWidth="2" strokeOpacity="0.45" />
            <line x1="36" y1="36" x2="128" y2="128" strokeWidth="1.5" strokeDasharray="6 6" strokeOpacity="0.35" />
            <line x1="128" y1="36" x2="36" y2="128" strokeWidth="1.5" strokeDasharray="6 6" strokeOpacity="0.35" />
            {[
              [36, 36],
              [128, 36],
              [36, 128],
              [128, 128],
            ].map(([cx, cy], i) => (
              <g key={`${cx}-${cy}`}>
                <circle cx={cx} cy={cy} r="22" fill={accent} fillOpacity={i === 3 ? 0.22 : 0.1} strokeWidth="2" strokeOpacity="0.85" />
                <circle cx={cx} cy={cy} r="6" fill={accent} stroke="none" opacity="0.9" />
              </g>
            ))}
          </g>
        )}

        {project.motif === 'voice' && (
          <g transform="translate(186 64)" fill="none" stroke={accent} strokeLinecap="round">
            <rect x="34" y="8" width="136" height="106" rx="14" strokeWidth="2" strokeOpacity="0.5" />
            {[0, 1, 2, 3, 4, 5, 6].map((i) => {
              const h = [18, 38, 60, 44, 68, 34, 20][i];
              const x = 62 + i * 13;
              return <line key={i} x1={x} y1={61 - h / 2} x2={x} y2={61 + h / 2} strokeWidth="4" strokeOpacity={0.55 + (i % 2) * 0.35} />;
            })}
            <circle cx="102" cy="148" r="18" strokeWidth="2" strokeOpacity="0.45" />
            <path d="M58 148h16M130 148h16" strokeWidth="2" strokeOpacity="0.35" />
          </g>
        )}

        {project.motif === 'metrics' && (
          <g transform="translate(196 52)" fill="none" stroke={accent}>
            <line x1="16" y1="158" x2="176" y2="158" strokeWidth="2" strokeOpacity="0.45" />
            {[46, 78, 114, 92, 138].map((h, i) => (
              <rect
                key={i}
                x={26 + i * 29}
                y={158 - h}
                width="19"
                height={h}
                rx="4"
                fill={accent}
                fillOpacity={i === 4 ? 0.36 : 0.14}
                strokeWidth="1.8"
                strokeOpacity={i === 4 ? 0.95 : 0.55}
              />
            ))}
            <polyline points="35,108 64,86 93,56 122,74 151,28" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.9" />
            <circle cx="151" cy="28" r="5" fill={accent} stroke="none" />
          </g>
        )}
      </svg>
    </PosterBackdrop>
  );
}

/** Small platform wordmark used in the navbar, hero, and footer. */
export function SeriesMark({ className = '' }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <svg viewBox="0 0 28 32" className="h-[1.05em] w-auto" aria-hidden>
        <path d="M5 27 14 5l9 22M8.8 19.5h10.4" fill="none" stroke="#e5132b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="font-sans text-[0.62em] font-bold tracking-[0.36em] text-mist">SERIES</span>
    </span>
  );
}
