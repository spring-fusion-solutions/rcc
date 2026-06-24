/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // 60% Primary — White/Platinum
        white:    '#FFFFFF',
        platinum: '#F8F9FA',
        // 20% Structure — Deep Forest Green
        forest:   '#0B361B',
        forestMd: '#0F4422',
        forestLt: '#155C2C',
        // 10% Accent — Emerald
        emerald:  '#1EAE53',
        emeraldLt:'#2ECC6A',
        emeraldDk:'#168040',
        // 10% Details — Silver/Olive
        silver:   '#C0C0C0',
        olive:    '#8A9A86',
        oliveLight:'#B8C8B4',
        // Text
        ink:      '#0B1F0E',
        inkMd:    '#1A3D22',
        muted:    '#6B7F6D',
        subtle:   '#9EAF9A',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        heading: ['"Barlow Condensed"', 'sans-serif'],
        body:    ['"Barlow"', 'sans-serif'],
        accent:  ['"Barlow Condensed"', 'sans-serif'],
        number:  ['"Oswald"', 'sans-serif'],
      },
      boxShadow: {
        'green-sm':  '0 2px 12px rgba(11,54,27,0.12)',
        'green-md':  '0 8px 32px rgba(11,54,27,0.18)',
        'green-lg':  '0 20px 60px rgba(11,54,27,0.22)',
        'emerald':   '0 0 30px rgba(30,174,83,0.3)',
      },
      backgroundImage: {
        'hero-pattern': "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%230B361B' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
      },
      animation: {
        'float':       'float 5s ease-in-out infinite',
        'spin-slow':   'spin 12s linear infinite',
        'pulse-green': 'pulseGreen 2s ease-in-out infinite',
        'shimmer':     'shimmer 2.5s linear infinite',
        'bounce-slow': 'bounce 3s ease-in-out infinite',
      },
      keyframes: {
        float:       { '0%,100%': { transform:'translateY(0)' }, '50%': { transform:'translateY(-20px)' } },
        pulseGreen:  { '0%,100%': { boxShadow:'0 0 0 0 rgba(30,174,83,0.4)' }, '50%': { boxShadow:'0 0 0 14px rgba(30,174,83,0)' } },
        shimmer:     { '0%': { backgroundPosition:'-200% 0' }, '100%': { backgroundPosition:'200% 0' } },
      },
    },
  },
  plugins: [],
};
