import { useRef, useState, useEffect } from 'react';

export function useReveal(option = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    // option may be a threshold number (e.g. 0.12) or a rootMargin string (e.g. '0px' or '10%')
    let threshold = 0.12;
    let rootMargin = '0px';

    if (typeof option === 'number') {
      // if number > 1, assume user passed pixels as number string; otherwise treat as threshold
      if (option > 1) {
        rootMargin = String(option);
      } else {
        threshold = option;
      }
    } else if (typeof option === 'string') {
      rootMargin = option;
    } else if (Array.isArray(option)) {
      threshold = option;
    }

    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setInView(true);
    }, { threshold, rootMargin });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [option]);

  return { ref, inView };
}

export const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export const fadeLeft = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6 } },
};

export const fadeRight = {
  hidden: { opacity: 0, x: 30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6 } },
};

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
