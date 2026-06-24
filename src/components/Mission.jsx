import React from 'react';
import { motion } from 'framer-motion';
import { COLORS, FONTS } from '../config/theme';
import { useReveal, fadeUp, fadeLeft, fadeRight, stagger } from '../hooks/useReveal';

const pillars = [
  {
    num: '01', tag: 'Mission',
    headline: 'Compete with\nHonour & Fire',
    body: 'To pursue excellence in every match, every training session, and every decision — representing Rosvilla with the highest standards of play and sportsmanship.',
    accent: COLORS.emerald,
  },
  {
    num: '02', tag: 'Vision',
    headline: 'Build a Club\nThat Endures',
    body: 'To establish Rosvilla Cricket Club as a legacy institution — where future generations look back and say: this is where champions were made.',
    accent: COLORS.oliveLight,
  },
];

const values = [
  { label: 'Sporting Excellence', pct: 95 },
  { label: 'Team Discipline',     pct: 92 },
  { label: 'Club Loyalty',        pct: 97 },
  { label: 'Strategic Play',      pct: 88 },
];

export default function Mission() {
  const { ref, inView } = useReveal();

  return (
    <section id="mission" ref={ref} className="section-pad relative overflow-hidden" style={{ background: `linear-gradient(160deg, ${COLORS.forest} 0%, ${COLORS.forestMd} 60%, ${COLORS.forestLt} 100%)` }}>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none whitespace-nowrap" style={{ fontFamily: FONTS.display, fontSize: 'clamp(6rem,18vw,16rem)', color: 'rgba(255,255,255,0.025)', fontWeight: 900, letterSpacing: '-0.04em' }}>
        ROSVILLA
      </div>

      <div className="absolute top-0 left-0 right-0 h-[3px]" style={{ background: `linear-gradient(90deg, transparent, ${COLORS.emerald}, ${COLORS.emeraldLt}, ${COLORS.emerald}, transparent)` }} />

      <div className="container-rcc relative">

        <motion.p className="lbl text-center mb-3" style={{ color: COLORS.emerald }} variants={fadeUp} initial="hidden" animate={inView ? 'show' : 'hidden'}>
          Purpose & Drive
        </motion.p>
        <motion.h2 variants={fadeUp} initial="hidden" animate={inView ? 'show' : 'hidden'} className="font-display font-bold text-center text-white uppercase tracking-tight mb-16" style={{ fontSize: 'clamp(2rem,5vw,4rem)' }}>
          Mission <span style={{ color: COLORS.emerald }}>&</span> Vision
        </motion.h2>

        <motion.div variants={stagger} initial="hidden" animate={inView ? 'show' : 'hidden'} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {pillars.map(({ num, tag, headline, body, accent }) => (
            <motion.div key={num} variants={fadeUp} whileHover={{ y: -6 }} className="relative overflow-hidden p-10 transition-all duration-300 cursor-default group" style={{ background: 'rgba(255,255,255,0.05)', border: `1px solid rgba(255,255,255,0.1)` }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'} onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}>

              <div className="absolute top-0 left-0 w-full h-[3px]" style={{ background: `linear-gradient(90deg, ${accent}, transparent)` }} />

              <div className="absolute bottom-0 right-2 font-display font-bold select-none pointer-events-none leading-none" style={{ fontSize: '10rem', color: `${accent}08` }}>{num}</div>

              <span className="font-accent text-[0.65rem] tracking-[0.3em] uppercase" style={{ color: accent }}>{num} — {tag}</span>

              <h3 className="font-display font-bold text-white mt-5 mb-5 leading-tight whitespace-pre-line" style={{ fontSize: 'clamp(1.6rem,3vw,2.2rem)' }}>
                {headline}
              </h3>
              <p className="font-body text-base leading-relaxed" style={{ color: 'rgba(255,255,255,0.6)' }}>{body}</p>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

          <motion.div variants={fadeLeft} initial="hidden" animate={inView ? 'show' : 'hidden'}>
            <p className="font-accent text-[0.65rem] tracking-[0.3em] uppercase mb-2" style={{ color: COLORS.emerald }}>Club DNA</p>
            <h3 className="font-display font-bold text-white mb-8 leading-tight" style={{ fontSize: 'clamp(1.5rem,3vw,2.2rem)' }}>
              What Makes RCC<br /><span style={{ color: COLORS.emerald }}>Unmatched</span>
            </h3>
            {values.map(({ label, pct }, i) => (
              <div key={label} className="mb-6">
                <div className="flex justify-between mb-2">
                  <span className="font-accent text-[0.78rem] tracking-[0.12em] uppercase text-white/80">{label}</span>
                  <span className="font-number font-bold text-sm" style={{ color: COLORS.emerald }}>{pct}%</span>
                </div>
                <div className="h-[3px] rounded-full" style={{ background: 'rgba(255,255,255,0.1)' }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: inView ? `${pct}%` : 0 }} transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1], delay: 0.3 + i * 0.1 }} className="h-full rounded-full" style={{ background: `linear-gradient(90deg, ${COLORS.emerald}, ${COLORS.emeraldLt})` }} />
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div variants={fadeRight} initial="hidden" animate={inView ? 'show' : 'hidden'} className="relative p-10" style={{ background: 'rgba(255,255,255,0.06)', border: `1px solid ${COLORS.emerald}30` }}>
            <div className="absolute top-0 left-0 w-12 h-[3px]" style={{ background: COLORS.emerald }} />
            <div className="font-display font-bold text-6xl leading-none mb-4 opacity-30" style={{ color: COLORS.emerald }}>❝</div>
            <p className="font-display font-bold text-white leading-snug mb-8" style={{ fontSize: 'clamp(1.2rem,2.5vw,1.6rem)' }}>
              "We don't just play cricket. We play it the{' '}
              <em style={{ color: COLORS.emerald }}>Rosvilla way</em> — with class, precision, and an unbreakable will."
            </p>
            <div className="pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              <p className="font-accent text-[0.65rem] tracking-[0.22em] uppercase" style={{ color: 'rgba(255,255,255,0.4)' }}>
                — Rosvilla Cricket Club
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
