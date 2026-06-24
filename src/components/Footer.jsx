import React from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from 'react-icons/fa';
import { COLORS, ASSETS, NAV_ITEMS, SOCIAL, TEAM } from '../config/theme';

const socials = [
  { icon: FaFacebookF, href: SOCIAL.facebook,  label: 'Facebook'  },
  { icon: FaInstagram, href: SOCIAL.instagram,  label: 'Instagram' },
  { icon: FaTiktok,    href: SOCIAL.tiktok,     label: 'TikTok'    },
  { icon: FaWhatsapp,  href: SOCIAL.whatsapp,   label: 'WhatsApp'  },
];

export default function Footer() {
  const go = href => document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer style={{ background: COLORS.forest }}>
      <div className="h-[3px]" style={{ background: `linear-gradient(90deg, transparent, ${COLORS.emerald}, ${COLORS.emeraldLt}, ${COLORS.emerald}, transparent)` }} />

      <div className="container-rcc px-4 md:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-10">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img src={ASSETS.logo} alt="RCC" className="h-12 w-12 object-contain brightness-0 invert opacity-90" onError={e => e.target.style.display = 'none'} />
              <div>
                <div className="font-display font-bold text-white text-xl leading-none">ROSVILLA</div>
                <div className="font-accent text-[0.5rem] tracking-[0.3em] text-white/50 uppercase">Cricket Club</div>
              </div>
            </div>
            <p className="font-body text-sm leading-relaxed max-w-xs" style={{ color: 'rgba(255,255,255,0.55)' }}>{TEAM.tagline}</p>
            <p className="font-heading font-700 text-sm tracking-[0.15em] uppercase mt-4" style={{ color: COLORS.emerald }}>{TEAM.slogan}</p>
          </div>

          <div>
            <p className="font-accent text-[0.62rem] tracking-[0.28em] uppercase mb-5" style={{ color: 'rgba(255,255,255,0.35)' }}>Navigate</p>
            <ul className="flex flex-col gap-3 list-none">
              {NAV_ITEMS.map(n => (
                <li key={n.label}>
                  <button onClick={() => go(n.href)} className="font-body text-sm bg-transparent border-none cursor-pointer transition-colors duration-200" style={{ color: 'rgba(255,255,255,0.55)' }} onMouseEnter={e => e.currentTarget.style.color = COLORS.emerald} onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.55)'}>
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-accent text-[0.62rem] tracking-[0.28em] uppercase mb-5" style={{ color: 'rgba(255,255,255,0.35)' }}>Follow RCC</p>
            <div className="flex gap-3 flex-wrap">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} whileHover={{ scale: 1.15, y: -2 }} className="w-10 h-10 flex items-center justify-center border transition-all duration-200" style={{ borderColor: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.5)' }} onMouseEnter={e => { e.currentTarget.style.borderColor = COLORS.emerald; e.currentTarget.style.color = COLORS.emerald; }} onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.15)'; e.currentTarget.style.color = 'rgba(255,255,255,0.5)'; }}>
                  <Icon size={13} />
                </motion.a>
              ))}
            </div>
            <div className="mt-8">
              <button onClick={() => go('#contact')} className="font-accent font-700 text-[0.72rem] tracking-[0.18em] uppercase px-6 py-3 border-none cursor-pointer transition-all duration-200" style={{ background: COLORS.emerald, color: COLORS.white }} onMouseEnter={e => e.currentTarget.style.background = COLORS.emeraldLt} onMouseLeave={e => e.currentTarget.style.background = COLORS.emerald}>Join the Club</button>
            </div>
          </div>
        </div>

        <div className="h-px mb-7" style={{ background: 'rgba(255,255,255,0.1)' }} />

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-body text-xs" style={{ color: 'rgba(255,255,255,0.35)' }}>© {new Date().getFullYear()} Rosvilla Cricket Club. All rights reserved.</p>
          <p className="font-accent text-[0.6rem] tracking-[0.18em] uppercase" style={{ color: 'rgba(255,255,255,0.25)' }}>{TEAM.location} · Est. {TEAM.founded}</p>
        </div>
      </div>
    </footer>
  );
}
