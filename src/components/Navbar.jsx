import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBars, FaTimes, FaFacebookF, FaInstagram } from 'react-icons/fa';
import { ASSETS, NAV_ITEMS, SOCIAL } from '../config/theme';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const go = (href) => {
    setOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    setActive(href);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-white/98 backdrop-blur-md shadow-green-md border-b border-forest/10'
            : 'bg-transparent'
        }`}
        style={{ height: scrolled ? '64px' : '80px', display: 'flex', alignItems: 'center' }}
      >
        <div className="container-rcc w-full px-4 md:px-8 flex items-center justify-between">

          {/* Logo + Wordmark */}
          <button onClick={() => go('#hero')} className="flex items-center gap-3 cursor-pointer bg-transparent border-none">
            <img src={ASSETS.logo} alt="RCC Logo"
              className="h-11 w-11 object-contain drop-shadow-md"
              onError={e => e.target.style.display = 'none'} />
            <div className="text-left">
              <div className="font-display font-bold text-forest text-lg leading-none tracking-tight">
                ROSVILLA
              </div>
              <div className="font-accent text-[0.5rem] tracking-[0.32em] text-olive uppercase">
                Cricket Club
              </div>
            </div>
          </button>

          {/* Desktop nav */}
          <ul className="hidden md:flex items-center gap-8 list-none">
            {NAV_ITEMS.map(n => (
              <li key={n.label}>
                <button onClick={() => go(n.href)}
                  className={`font-accent font-700 text-[0.78rem] tracking-[0.18em] uppercase cursor-pointer bg-transparent border-none transition-colors duration-200
                    ${active === n.href ? 'text-emerald' : 'text-forest/70 hover:text-forest'}`}>
                  {n.label}
                </button>
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => go('#contact')}
            className="hidden md:block btn-primary text-sm"
          >
            Join the Club
          </motion.button>

          {/* Hamburger */}
          <button onClick={() => setOpen(!open)}
            className="md:hidden text-forest text-xl p-2 bg-transparent border-none cursor-pointer"
            aria-label="Toggle menu">
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 bg-forest/60 backdrop-blur-sm z-40" />
            <motion.div
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.28 }}
              className="fixed top-0 right-0 bottom-0 w-[75vw] max-w-xs z-50 bg-white shadow-green-lg flex flex-col pt-20 px-8 pb-8"
            >
              <button onClick={() => setOpen(false)}
                className="absolute top-5 right-5 text-forest text-xl bg-transparent border-none cursor-pointer p-2">
                <FaTimes />
              </button>
              <div className="flex flex-col gap-6">
                {NAV_ITEMS.map(n => (
                  <button key={n.label} onClick={() => go(n.href)}
                    className="font-display font-bold text-2xl text-forest text-left bg-transparent border-none cursor-pointer hover:text-emerald transition-colors duration-200">
                    {n.label}
                  </button>
                ))}
              </div>
              <div className="mt-auto">
                <button onClick={() => go('#contact')} className="btn-primary w-full justify-center">
                  Join the Club
                </button>
                <div className="flex gap-4 mt-5">
                  {[FaFacebookF, FaInstagram].map((Icon, i) => (
                    <a key={i} href={i === 0 ? SOCIAL.facebook : SOCIAL.instagram}
                      target="_blank" rel="noopener noreferrer"
                      className="w-10 h-10 border border-forest/20 flex items-center justify-center text-forest/60 hover:text-emerald hover:border-emerald transition-all duration-200">
                      <Icon size={14} />
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
