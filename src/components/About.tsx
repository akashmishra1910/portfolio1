import { motion } from 'framer-motion';
import { education, experience, profile } from '../data/portfolio';
import { EASE, SectionHeading, Tilt } from './fx';

export default function About() {
  const facts = [
    { k: 'Education', v: 'B.Tech, CSE (AI & ML)', s: `${education[0].school} · ${education[0].score}` },
    { k: 'Internship', v: experience[0].role, s: `${experience[0].company} · ${experience[0].period}` },
    { k: 'Core Stack', v: 'Next.js · Python · AI', s: 'Java, PostgreSQL, LangChain, MediaPipe' },
    { k: 'Based in', v: profile.location, s: 'India' },
  ];

  return (
    <>
      <SectionHeading kicker="The Pilot" title="About Me" />
      <div className="gutter grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <motion.div
          className="mx-auto w-full max-w-md lg:max-w-none"
          initial={{ opacity: 0, scale: 0.92, filter: 'blur(10px)' }}
          whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 1, ease: EASE }}
        >
          <Tilt max={5} className="rounded-2xl">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-ink-2 ring-1 ring-white/10">
              <img
                src={profile.portrait.src}
                srcSet={profile.portrait.srcSet}
                sizes="(max-width: 1024px) 90vw, 40vw"
                alt={profile.portrait.alt}
                loading="lazy"
                className="h-full w-full object-cover object-top contrast-[1.06]"
              />
              <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/95 via-black/45 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.3em] text-crimson-2">STARRING</p>
                  <p className="font-display text-3xl leading-none text-bone">{profile.displayName}</p>
                </div>
                <span className="rounded border border-white/30 px-1.5 text-[10px] font-bold text-bone">S01–S04</span>
              </div>
            </div>
          </Tilt>
        </motion.div>

        <div>
          <motion.p
            className="font-serif text-[clamp(1.5rem,3vw,2.35rem)] italic leading-[1.2] text-bone"
            initial={{ opacity: 0, y: 24, filter: 'blur(8px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            &ldquo;{profile.intro}&rdquo;
          </motion.p>
          <p className="mt-4 text-sm text-mist">— {profile.fullName}</p>

          <motion.dl
            className="mt-8 grid gap-px overflow-hidden rounded-xl bg-white/10 sm:grid-cols-2"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.08 }}
          >
            {facts.map((f) => (
              <motion.div
                key={f.k}
                className="bg-ink-2 p-5"
                variants={{ hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}
              >
                <dt className="text-[10px] font-bold uppercase tracking-[0.28em] text-smoke">{f.k}</dt>
                <dd className="mt-2 text-base font-semibold text-bone">{f.v}</dd>
                <dd className="mt-0.5 text-xs leading-relaxed text-mist">{f.s}</dd>
              </motion.div>
            ))}
          </motion.dl>

          {/* Internship campus snapshot */}
          <motion.figure
            className="mt-6 flex flex-col gap-4 overflow-hidden rounded-xl bg-ink-2 p-3 ring-1 ring-white/10 sm:flex-row sm:items-center"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <img
              src={profile.campusPhoto.src}
              alt={profile.campusPhoto.alt}
              loading="lazy"
              className="h-36 w-full shrink-0 rounded-lg object-cover object-center sm:h-24 sm:w-32"
            />
            <figcaption className="px-1 pb-1 sm:px-0 sm:pb-0">
              <p className="text-[10px] font-bold uppercase tracking-[0.24em] text-crimson-2">On Campus</p>
              <p className="mt-1 text-sm font-medium text-bone">{profile.campusPhoto.caption}</p>
              <p className="mt-0.5 text-xs text-mist">Applied ML workflow from data preparation and SMOTE balancing to Streamlit deployment.</p>
            </figcaption>
          </motion.figure>

          <div className="mt-7">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.28em] text-smoke">Focus Areas</p>
            <div className="flex flex-wrap gap-2">
              {profile.interests.map((interest) => (
                <span key={interest} className="glass rounded-full px-3 py-1.5 text-xs font-medium text-bone">
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
