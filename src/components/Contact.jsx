import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp, FaMapMarkerAlt, FaEnvelope, FaPhone } from 'react-icons/fa';
import { COLORS, FONTS, SOCIAL } from '../config/theme';
import { useReveal, fadeUp, fadeLeft, fadeRight } from '../hooks/useReveal';

const socials = [
  { icon: FaFacebookF, href: SOCIAL.facebook,  label: 'Facebook',  c: '#1877F2' },
  { icon: FaInstagram, href: SOCIAL.instagram,  label: 'Instagram', c: '#E1306C' },
  { icon: FaTiktok,    href: SOCIAL.tiktok,     label: 'TikTok',    c: '#000000' },
  { icon: FaWhatsapp,  href: SOCIAL.whatsapp,   label: 'WhatsApp',  c: '#25D366' },
];

const contacts = [
  { icon: FaMapMarkerAlt, label: 'Location', value: 'Sri Lanka' },
  { icon: FaEnvelope,     label: 'Email',    value: 'info@rosvillacc.lk' },
  { icon: FaPhone,        label: 'WhatsApp', value: '+94 XX XXX XXXX' },
];

function Field({ label, type = 'text', name, placeholder, multiline }) {
  const [focus, setFocus] = useState(false);
  return (
    <div className="mb-5">
      <label className="block font-accent text-[0.65rem] tracking-[0.22em] uppercase mb-2 transition-colors duration-200" style={{ color: focus ? COLORS.emerald : COLORS.muted }}>{label}</label>
      {multiline ? (
        <textarea rows={5} name={name} placeholder={placeholder} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} className="w-full font-body text-base px-4 py-3.5 outline-none resize-none transition-all duration-200" style={{ background: COLORS.platinum, border: `1px solid ${focus ? COLORS.emerald : COLORS.border}`, color: COLORS.ink, boxShadow: focus ? `0 0 0 3px ${COLORS.emeraldGlow}` : 'none' }} />
      ) : (
        <input type={type} name={name} placeholder={placeholder} onFocus={() => setFocus(true)} onBlur={() => setFocus(false)} className="w-full font-body text-base px-4 py-3.5 outline-none transition-all duration-200" style={{ background: COLORS.platinum, border: `1px solid ${focus ? COLORS.emerald : COLORS.border}`, color: COLORS.ink, boxShadow: focus ? `0 0 0 3px ${COLORS.emeraldGlow}` : 'none' }} />
      )}
    </div>
  );
}

export default function Contact() {
  const { ref, inView } = useReveal();
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  return (
    <section id="contact" ref={ref} className="section-pad bg-white relative overflow-hidden">
      <div className="hidden lg:block absolute top-0 left-0 bottom-0 w-5" style={{ background: `linear-gradient(180deg, ${COLORS.forest}, ${COLORS.emerald}, ${COLORS.forest})` }} />

      <div className="container-rcc">
        <motion.p className="lbl text-center mb-3" variants={fadeUp} initial="hidden" animate={inView ? 'show' : 'hidden'}>Get In Touch</motion.p>
        <motion.h2 variants={fadeUp} initial="hidden" animate={inView ? 'show' : 'hidden'} className="font-display font-bold text-center uppercase tracking-tight mb-4" style={{ fontSize: 'clamp(2rem,5vw,4rem)', color: COLORS.forest }}>
          Contact <span style={{ background: `linear-gradient(135deg, ${COLORS.emerald}, ${COLORS.emeraldDk})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>RCC</span>
        </motion.h2>
        <motion.p variants={fadeUp} initial="hidden" animate={inView ? 'show' : 'hidden'} className="font-body text-base text-center max-w-md mx-auto mb-16" style={{ color: COLORS.muted }}>
          Challenge us, partner with us, or request to join the club. We welcome every message.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <motion.div variants={fadeLeft} initial="hidden" animate={inView ? 'show' : 'hidden'}>
            <div className="w-12 h-[3px] mb-8" style={{ background: `linear-gradient(90deg, ${COLORS.emerald}, transparent)` }} />

            {contacts.map(({ icon: Icon, label, value }) => (
              <div key={label} className="flex items-start gap-4 mb-7">
                <div className="w-11 h-11 flex-shrink-0 flex items-center justify-center" style={{ background: COLORS.platinum, border: `1px solid ${COLORS.border}` }}>
                  <Icon size={15} color={COLORS.emerald} />
                </div>
                <div>
                  <p className="font-accent text-[0.62rem] tracking-[0.22em] uppercase mb-0.5" style={{ color: COLORS.subtle }}>{label}</p>
                  <p className="font-body font-semibold" style={{ color: COLORS.forest }}>{value}</p>
                </div>
              </div>
            ))}

            <div className="mt-10 pt-8" style={{ borderTop: `1px solid ${COLORS.border}` }}>
              <p className="font-accent text-[0.62rem] tracking-[0.25em] uppercase mb-4" style={{ color: COLORS.subtle }}>Follow RCC</p>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, href, label, c }) => (
                  <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} whileHover={{ y: -3, scale: 1.12 }} className="w-11 h-11 flex items-center justify-center border transition-all duration-200" style={{ borderColor: COLORS.border, color: COLORS.muted }} onMouseEnter={e => { e.currentTarget.style.borderColor = c; e.currentTarget.style.color = c; e.currentTarget.style.background = `${c}10`; }} onMouseLeave={e => { e.currentTarget.style.borderColor = COLORS.border; e.currentTarget.style.color = COLORS.muted; e.currentTarget.style.background = 'transparent'; }}>
                    <Icon size={14} />
                  </motion.a>
                ))}
              </div>
            </div>

            <motion.div className="mt-10 p-6" variants={fadeUp} style={{ background: COLORS.platinum, border: `1px solid ${COLORS.border}`, borderLeft: `3px solid ${COLORS.emerald}` }}>
              <p className="font-display font-bold mb-2" style={{ fontSize: '1.1rem', color: COLORS.forest }}>
                "Cricket is not just a sport at Rosvilla — it's a way of life."
              </p>
              <p className="font-accent text-[0.6rem] tracking-[0.2em] uppercase" style={{ color: COLORS.subtle }}>— Rosvilla Cricket Club</p>
            </motion.div>
          </motion.div>

          <motion.div variants={fadeRight} initial="hidden" animate={inView ? 'show' : 'hidden'}>
            {sent ? (
              <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} className="p-12 text-center" style={{ background: COLORS.platinum, border: `1px solid ${COLORS.border}` }}>
                <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5 text-white text-2xl" style={{ background: COLORS.emerald }}>✓</div>
                <h3 className="font-display font-bold text-2xl uppercase mb-3" style={{ color: COLORS.forest }}>Message Received</h3>
                <p className="font-body" style={{ color: COLORS.muted }}>Thank you for reaching out. The Rosvilla team will respond shortly.</p>
              </motion.div>
            ) : (
              <div className="p-8 md:p-10" style={{ background: COLORS.platinum, border: `1px solid ${COLORS.border}` }}>
                <h3 className="font-heading font-700 text-xl uppercase tracking-[0.08em] mb-6" style={{ color: COLORS.forest }}>Send a Message</h3>
                <form onSubmit={submit}>
                  <Field label="Full Name"    name="name"    placeholder="Your full name" />
                  <Field label="Email"        name="email"   type="email" placeholder="your@email.com" />
                  <Field label="Subject"      name="subject" placeholder="Match challenge, membership..." />
                  <Field label="Message"      name="message" placeholder="Tell us more..." multiline />
                  <motion.button type="submit" disabled={loading} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} className="w-full btn-primary justify-center text-base" style={{ opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer' }}>{loading ? 'Sending...' : 'Send Message'}</motion.button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
