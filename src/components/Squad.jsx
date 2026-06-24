import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COLORS, FONTS, ASSETS } from '../config/theme';
import { useReveal, fadeUp, stagger } from '../hooks/useReveal';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

function PlayerCard({ player }) {
  const [hovered, setHovered] = useState(false);
  const [imgErr, setImgErr] = useState(false);
  const initials = player.name.split(' ').map(n => n[0]).join('').slice(0, 2);

  return (
    <motion.div
      variants={fadeUp}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      animate={{ y: hovered ? -8 : 0 }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden cursor-default flex-shrink-0 group"
      style={{
        width: '200px',
        background: COLORS.white,
        border: `1px solid ${hovered ? COLORS.emerald : COLORS.border}`,
        boxShadow: hovered ? `0 20px 60px rgba(11,54,27,0.18)` : `0 2px 12px rgba(11,54,27,0.06)`,
        transition: 'border-color 0.3s, box-shadow 0.3s',
      }}>

      <div className="relative overflow-hidden" style={{ height: '220px' }}>
        {!imgErr ? (
          <img src={player.image} alt={player.name} onError={() => setImgErr(true)} className="w-full h-full object-cover object-top transition-transform duration-500" style={{ transform: hovered ? 'scale(1.06)' : 'scale(1)' }} />
        ) : (
          <div className="w-full h-full flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${COLORS.forestLt}, ${COLORS.forest})` }}>
            <span style={{ fontFamily: FONTS.display, fontSize: '2.5rem', color: COLORS.white, fontWeight: 700 }}>{initials}</span>
          </div>
        )}

        <div className="absolute inset-0" style={{ background: `linear-gradient(to top, ${COLORS.forest}ee 0%, transparent 55%)` }} />

        <div className="absolute top-3 left-3 px-2.5 py-1" style={{ background: COLORS.emerald }}>
          <span style={{ fontFamily: FONTS.number, fontSize: '0.9rem', fontWeight: 700, color: COLORS.white, letterSpacing: '0.04em' }}>#{player.number}</span>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-3">
          <p className="font-heading font-700 uppercase tracking-[0.06em] text-white leading-tight" style={{ fontSize: '1rem' }}>{player.name}</p>
        </div>
      </div>

      <div className="p-4" style={{ background: COLORS.white }}>
        <div className="flex items-center gap-2 mb-1.5">
          <div className="w-4 h-[2px] flex-shrink-0" style={{ background: COLORS.emerald }} />
          <span className="font-accent text-[0.6rem] tracking-[0.22em] uppercase" style={{ color: COLORS.emerald }}>{player.speciality}</span>
        </div>
        <p className="font-body text-sm" style={{ color: COLORS.muted }}>{player.role}</p>
      </div>

      <motion.div animate={{ scaleX: hovered ? 1 : 0 }} style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '3px', background: `linear-gradient(90deg, ${COLORS.forest}, ${COLORS.emerald})`, transformOrigin: 'left', transition: 'transform 0.3s ease' }} />
    </motion.div>
  );
}

export default function Squad() {
  const { ref, inView } = useReveal(0.08);
  const scrollRef = React.useRef(null);
  const SCROLL_AMOUNT = 440;

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * SCROLL_AMOUNT, behavior: 'smooth' });
    }
  };

  return (
    <section id="squad" ref={ref} className="section-pad overflow-hidden" style={{ background: COLORS.platinum }}>
      <div className="container-rcc mb-10">
        <motion.p className="lbl text-center mb-3" variants={fadeUp} initial="hidden" animate={inView ? 'show' : 'hidden'}>The Lineup</motion.p>
        <motion.h2 variants={fadeUp} initial="hidden" animate={inView ? 'show' : 'hidden'} className="font-display font-bold text-center uppercase tracking-tight mb-4" style={{ fontSize: 'clamp(2rem,5vw,4rem)', color: COLORS.forest }}>
          Meet Our <span style={{ background: `linear-gradient(135deg, ${COLORS.emerald}, ${COLORS.emeraldDk})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Squad</span>
        </motion.h2>
        <motion.p variants={fadeUp} initial="hidden" animate={inView ? 'show' : 'hidden'} className="font-body text-base text-center max-w-md mx-auto" style={{ color: COLORS.muted }}>
          Eleven skilled players united under one badge. Scroll to explore the full Rosvilla squad.
        </motion.p>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none hidden md:block" style={{ background: `linear-gradient(to right, ${COLORS.platinum}, transparent)` }} />
        <div className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none hidden md:block" style={{ background: `linear-gradient(to left, ${COLORS.platinum}, transparent)` }} />

        <button onClick={() => scroll(-1)} className="absolute left-2 md:left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 hidden md:flex items-center justify-center shadow-green-md transition-all duration-200 cursor-pointer border-none" style={{ background: COLORS.forest }} onMouseEnter={e => e.currentTarget.style.background = COLORS.emerald} onMouseLeave={e => e.currentTarget.style.background = COLORS.forest}><FaChevronLeft size={14} color="white" /></button>
        <button onClick={() => scroll(1)} className="absolute right-2 md:right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 md:w-12 md:h-12 hidden md:flex items-center justify-center shadow-green-md transition-all duration-200 cursor-pointer border-none" style={{ background: COLORS.forest }} onMouseEnter={e => e.currentTarget.style.background = COLORS.emerald} onMouseLeave={e => e.currentTarget.style.background = COLORS.forest}><FaChevronRight size={14} color="white" /></button>

        <motion.div variants={stagger} initial="hidden" animate={inView ? 'show' : 'hidden'} ref={scrollRef} className="flex gap-5 overflow-x-auto pb-6 px-4 md:px-16" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
          <style>{`.squad-scroll::-webkit-scrollbar { display: none; }`}</style>
          {ASSETS.squad.map(p => <PlayerCard key={p.id} player={p} />)}
        </motion.div>
      </div>

      <div className="container-rcc mt-6 md:hidden">
        <div className="grid grid-cols-2 gap-4">
          {ASSETS.squad.map(p => <PlayerCard key={p.id} player={p} />)}
        </div>
      </div>

      <motion.p variants={fadeUp} initial="hidden" animate={inView ? 'show' : 'hidden'} className="font-accent text-center text-[0.65rem] tracking-[0.2em] uppercase mt-8" style={{ color: COLORS.subtle }}>
        Rosvilla Cricket Club · 2024–25 Season
      </motion.p>
    </section>
  );
}
