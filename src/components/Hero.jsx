import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp, FaChevronDown } from 'react-icons/fa';
import { COLORS, FONTS, ASSETS, SOCIAL, TEAM } from '../config/theme';

const SOCIAL_LINKS = [
  { icon: FaFacebookF, href: SOCIAL.facebook,  label: 'Facebook'  },
  { icon: FaInstagram, href: SOCIAL.instagram,  label: 'Instagram' },
  { icon: FaTiktok,    href: SOCIAL.tiktok,     label: 'TikTok'    },
  { icon: FaWhatsapp,  href: SOCIAL.whatsapp,   label: 'WhatsApp'  },
];

function PitchRings() {
  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
      {[1, 2, 3, 4].map((i) => (
        <motion.div key={i}
          animate={{ scale: [1, 1.08, 1], opacity: [0.06, 0.12, 0.06] }}
          transition={{ duration: 4 + i, repeat: Infinity, delay: i * 0.8, ease: 'easeInOut' }}
          className="absolute rounded-full border"
          style={{
            width: `${200 + i * 160}px`,
            height: `${200 + i * 160}px`,
            borderColor: COLORS.forest,
            borderWidth: '1px',
          }} />
      ))}
    </div>
  );
}

function LeafParticles() {
  const particles = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    delay: Math.random() * 4,
    duration: 6 + Math.random() * 4,
    size: 4 + Math.random() * 6,
  }));
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {particles.map(p => (
        <motion.div key={p.id}
          initial={{ y: '110%', x: `${p.x}vw`, opacity: 0 }}
          animate={{ y: '-10%', opacity: [0, 0.4, 0] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: 'linear' }}
          className="absolute rounded-full"
          style={{
            width: p.size, height: p.size,
            background: `linear-gradient(135deg, ${COLORS.emerald}, ${COLORS.forestLt})`,
          }} />
      ))}
    </div>
  );
}

function Shield3D() {
  const mx = useMotionValue(0), my = useMotionValue(0);
  const rotX = useSpring(useTransform(my, [-250, 250], [14, -14]), { stiffness: 100, damping: 18 });
  const rotY = useSpring(useTransform(mx, [-250, 250], [-14, 14]), { stiffness: 100, damping: 18 });
  const [err, setErr] = useState(false);

  return (
    <motion.div
      onMouseMove={e => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left - r.width / 2);
        my.set(e.clientY - r.top - r.height / 2);
      }}
      onMouseLeave={() => { mx.set(0); my.set(0); }}
      style={{ perspective: '900px' }}
      className="flex items-center justify-center"
    >
      <motion.div
        style={{ rotateX: rotX, rotateY: rotY, transformStyle: 'preserve-3d' }}
        animate={{ y: [0, -18, 0] }}
        transition={{ y: { duration: 5, repeat: Infinity, ease: 'easeInOut' } }}
        className="relative"
      >
        <div className="absolute inset-0 rounded-full blur-3xl opacity-30"
          style={{ background: `radial-gradient(circle, ${COLORS.emerald}, transparent)` }} />

        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.3, 0.12, 0.3] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 rounded-full blur-xl"
          style={{ width: '70%', height: '20px', background: COLORS.forest }} />

        {err ? (
          <div className="w-64 h-64 md:w-80 md:h-80 flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${COLORS.forestLt}, ${COLORS.forest})`,
              clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
            }}>
            <span style={{ fontFamily: FONTS.display, fontSize: '5rem', color: COLORS.white, fontWeight: 900 }}>R</span>
          </div>
        ) : (
          <img src={ASSETS.logo} alt="RCC Shield"
            onError={() => setErr(true)}
            className="w-56 h-56 md:w-80 md:h-80 object-contain select-none"
            style={{ filter: 'drop-shadow(0 16px 48px rgba(11,54,27,0.3)) drop-shadow(0 4px 12px rgba(30,174,83,0.2))' }} />
        )}
      </motion.div>
    </motion.div>
  );
}

const fadeUp = (d = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: d, ease: [0.22, 1, 0.36, 1] },
});

export default function Hero() {
  const go = href => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-hero-noise"
      style={{ background: `linear-gradient(160deg, ${COLORS.white} 0%, ${COLORS.platinum} 50%, rgba(30,174,83,0.04) 100%)` }}>

      <PitchRings />
      <LeafParticles />

      <div className="absolute top-0 left-0 right-0 h-1"
        style={{ background: `linear-gradient(90deg, ${COLORS.forest}, ${COLORS.emerald}, ${COLORS.forest})` }} />

      <div className="container-rcc w-full px-4 md:px-8 relative z-10 pt-20 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          <div className="order-2 lg:order-1">
            <motion.div {...fadeUp(0)} className="flex items-center gap-3 mb-6">
              <div className="h-[2px] w-10" style={{ background: `linear-gradient(90deg, ${COLORS.emerald}, transparent)` }} />
              <span className="lbl">{TEAM.founded} · {TEAM.location}</span>
            </motion.div>

            <motion.h1 {...fadeUp(0.1)}
              className="font-display font-bold leading-[0.9] uppercase mb-4"
              style={{ fontSize: 'clamp(3.2rem,8vw,7.5rem)', color: COLORS.forest, letterSpacing: '-0.01em' }}>
              ROS<span style={{
                background: `linear-gradient(135deg, ${COLORS.emerald}, ${COLORS.emeraldDk})`,
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              }}>VILLA</span>
            </motion.h1>

            <motion.div {...fadeUp(0.18)} className="flex items-center gap-4 mb-6">
              <div className="h-[2px] flex-1 max-w-[80px]" style={{ background: `linear-gradient(90deg, ${COLORS.forest}, transparent)` }} />
              <span className="font-accent font-700 text-sm tracking-[0.3em] uppercase" style={{ color: COLORS.forest }}>Cricket Club</span>
              <div className="h-[2px] flex-1 max-w-[80px]" style={{ background: `linear-gradient(90deg, transparent, ${COLORS.forest})` }} />
            </motion.div>

            <motion.p {...fadeUp(0.24)} className="font-heading font-700 uppercase tracking-[0.22em] mb-2" style={{ fontSize: 'clamp(0.9rem,2vw,1.1rem)', color: COLORS.emerald }}>
              {TEAM.slogan}
            </motion.p>

            <motion.p {...fadeUp(0.3)} className="font-body text-base md:text-lg leading-relaxed mb-8 max-w-xl" style={{ color: COLORS.muted }}>
              {TEAM.tagline}
            </motion.p>

            <motion.div {...fadeUp(0.36)} className="flex flex-wrap gap-4 mb-10">
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} onClick={() => go('#squad')} className="btn-primary">Meet Our Squad</motion.button>
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} onClick={() => go('#about')} className="btn-outline">Our Story</motion.button>
            </motion.div>

            <motion.div {...fadeUp(0.42)} className="flex items-center gap-4">
              <span className="font-accent text-[0.62rem] tracking-[0.25em] uppercase" style={{ color: COLORS.subtle }}>Follow</span>
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} whileHover={{ y: -3, scale: 1.15 }} className="w-10 h-10 border flex items-center justify-center transition-all duration-200" style={{ borderColor: COLORS.border, color: COLORS.muted }}>
                  <Icon size={14} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          <motion.div className="order-1 lg:order-2 flex justify-center items-center" initial={{ opacity: 0, scale: 0.75, rotateY: -20 }} animate={{ opacity: 1, scale: 1, rotateY: 0 }} transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}>
            <Shield3D />
          </motion.div>
        </div>
      </div>

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.6 }} className="w-full border-t border-b" style={{ borderColor: COLORS.border }}>
        <div className="container-rcc px-4 md:px-8">
          <div className="grid grid-cols-3 divide-x" style={{ divideColor: COLORS.border }}>
            {[
              { val: '11', label: 'Players' },
              { val: '2024', label: 'Founded' },
              { val: '🏆', label: 'Champions' },
            ].map(({ val, label }) => (
              <div key={label} className="py-5 px-4 md:px-8 text-center">
                <div className="font-number font-bold text-2xl md:text-3xl mb-0.5" style={{ color: COLORS.forest }}>{val}</div>
                <div className="font-accent text-[0.62rem] tracking-[0.2em] uppercase" style={{ color: COLORS.subtle }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      <motion.button animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }} onClick={() => go('#about')} className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer bg-transparent border-none" aria-label="Scroll down">
        <span className="font-accent text-[0.58rem] tracking-[0.22em] uppercase" style={{ color: COLORS.subtle }}>Scroll</span>
        <FaChevronDown size={12} style={{ color: COLORS.olive }} />
      </motion.button>
    </section>
  );
}
