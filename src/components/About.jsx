import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { COLORS, FONTS, ASSETS } from '../config/theme';
import { useReveal, fadeUp, fadeLeft, fadeRight, stagger } from '../hooks/useReveal';

function Counter({ target, suffix = '', duration = 2000 }) {
  const [val, setVal] = useState(0);
  const ref = useRef(null);
  const done = useRef(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !done.current) {
        done.current = true;
        const start = Date.now();
        const tick = () => {
          const p = Math.min((Date.now() - start) / duration, 1);
          setVal(Math.floor(p * target));
          if (p < 1) requestAnimationFrame(tick);
        };
        tick();
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [target, duration]);
  return <span ref={ref}>{val}{suffix}</span>;
}

const stats = [
  { val: 11,   suf: '',  label: 'Elite Players'   },
  { val: 100,  suf: '%', label: 'Dedication'       },
  { val: 2024, suf: '',  label: 'Year Founded'     },
  { val: 1,    suf: '+', label: 'Titles This Year' },
];

const pillars = [
  { icon: '👑', title: 'Royal Heritage',    body: 'Built on a tradition of excellence — every player carries the badge with pride and purpose.' },
  { icon: '🏏', title: 'Elite Cricket',     body: 'Precision on the pitch, power in every shot. We play at the highest standard, always.' },
  { icon: '🤝', title: 'Club Brotherhood', body: 'Beyond sport — a community that lifts each other. The club is family first and always.' },
];

export default function About() {
  const { ref, inView } = useReveal();

  return (
    <section id="about" ref={ref} className="section-pad bg-white relative overflow-hidden">
      <div className="absolute -top-32 -right-32 w-96 h-96 rounded-full pointer-events-none opacity-5" style={{ background: COLORS.emerald }} />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full pointer-events-none opacity-5" style={{ background: COLORS.forest }} />

      <div className="container-rcc">
        <motion.p className="lbl text-center mb-3" variants={fadeUp} initial="hidden" animate={inView ? 'show' : 'hidden'}>Our Story</motion.p>
        <motion.h2 variants={fadeUp} initial="hidden" animate={inView ? 'show' : 'hidden'} className="font-display font-bold text-center uppercase tracking-tight mb-16" style={{ fontSize: 'clamp(2rem,5vw,4rem)', color: COLORS.forest }}>
          More Than Cricket —<br />
          <span style={{
            background: `linear-gradient(135deg, ${COLORS.emerald}, ${COLORS.emeraldDk})`,
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>A Club, A Culture</span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div variants={fadeLeft} initial="hidden" animate={inView ? 'show' : 'hidden'} className="relative flex justify-center">
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <div className="absolute inset-0 rounded-full opacity-8" style={{ background: `radial-gradient(circle, ${COLORS.emeraldGlow}, transparent)` }} />
              <motion.div animate={{ rotate: 360 }} transition={{ duration: 30, repeat: Infinity, ease: 'linear' }} className="absolute inset-4 rounded-full border border-dashed" style={{ borderColor: COLORS.oliveLight }} />
              <motion.div animate={{ rotate: -360 }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }} className="absolute inset-8 rounded-full border" style={{ borderColor: `${COLORS.emerald}30` }} />
              <img src={ASSETS.logo} alt="RCC" className="absolute inset-0 w-full h-full object-contain p-6" style={{ filter: 'drop-shadow(0 8px 32px rgba(11,54,27,0.2))' }} onError={e => e.target.style.display='none'} />
            </div>
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity }} className="absolute -bottom-4 -right-4 md:bottom-8 md:right-0 px-5 py-3 shadow-green-md" style={{ background: COLORS.forest }}>
              <p className="font-accent font-700 text-xs tracking-[0.22em] uppercase text-white">Est. 2024</p>
            </motion.div>
          </motion.div>

          <motion.div variants={fadeRight} initial="hidden" animate={inView ? 'show' : 'hidden'}>
            <div className="w-12 h-[3px] mb-6" style={{ background: `linear-gradient(90deg, ${COLORS.emerald}, transparent)` }} />
            <p className="font-body text-lg leading-relaxed mb-5" style={{ color: COLORS.inkMd }}>
              <strong style={{ color: COLORS.forest }}>Rosvilla Cricket Club</strong> was founded with one clear vision — to bring premium, disciplined, and passionate cricket to Sri Lanka's sporting landscape.
            </p>
            <p className="font-body text-base leading-relaxed mb-5" style={{ color: COLORS.muted }}>
              From our iconic green-and-white shield to every match we play, RCC carries the weight of tradition while charging forward with a modern, competitive spirit. We are not just a team — we are an institution.
            </p>
            <p className="font-body text-base leading-relaxed" style={{ color: COLORS.muted }}>
              Every player who wears the <strong style={{ color: COLORS.emerald }}>Rosvilla badge</strong> understands what it means — pride in the game, loyalty to the club, and a relentless hunger to win with integrity.
            </p>
          </motion.div>
        </div>

        <motion.div variants={stagger} initial="hidden" animate={inView ? 'show' : 'hidden'} className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {pillars.map(({ icon, title, body }) => (
            <motion.div key={title} variants={fadeUp} whileHover={{ y: -6, boxShadow: '0 20px 60px rgba(11,54,27,0.15)' }} className="p-8 border transition-all duration-300 group cursor-default" style={{ borderColor: COLORS.border, background: COLORS.platinum }}>
              <div className="w-12 h-12 mb-5 flex items-center justify-center text-2xl rounded-full" style={{ background: `${COLORS.emeraldGlow}`, border: `1px solid ${COLORS.oliveLight}` }}>{icon}</div>
              <h3 className="font-heading font-700 text-lg uppercase tracking-[0.08em] mb-3 transition-colors duration-200 group-hover:text-emerald" style={{ color: COLORS.forest }}>{title}</h3>
              <p className="font-body text-sm leading-relaxed" style={{ color: COLORS.muted }}>{body}</p>
              <div className="mt-5 w-0 h-[2px] group-hover:w-12 transition-all duration-300" style={{ background: COLORS.emerald }} />
            </motion.div>
          ))}
        </motion.div>

        <motion.div variants={stagger} initial="hidden" animate={inView ? 'show' : 'hidden'} className="grid grid-cols-2 md:grid-cols-4 gap-px" style={{ background: COLORS.border }}>
          {stats.map(({ val, suf, label }) => (
            <motion.div key={label} variants={fadeUp} whileHover={{ background: `${COLORS.emeraldGlow}` }} className="bg-white text-center py-10 px-4 transition-colors duration-300 cursor-default">
              <div className="font-number font-bold mb-2" style={{ fontSize: 'clamp(2.5rem,5vw,4rem)', color: COLORS.forest, lineHeight: 1 }}><Counter target={val} suffix={suf} /></div>
              <div className="font-accent text-[0.68rem] tracking-[0.22em] uppercase" style={{ color: COLORS.olive }}>{label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
