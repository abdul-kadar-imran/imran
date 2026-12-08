import { useEffect, useState } from 'react';

export type SectionId = 'home' | 'about' | 'experience' | 'contact';

const SECTION_IDS: SectionId[] = ['home', 'about', 'experience', 'contact'];

export function useActiveSection(): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>('home');

  useEffect(() => {
    const updateActive = () => {
      const scrollMarker = window.scrollY + window.innerHeight * 0.36;
      let current: SectionId = 'home';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        if (scrollMarker >= top) {
          current = id;
        }
      }

      const bottomReached =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40;
      if (bottomReached) {
        current = 'contact';
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    updateActive();
    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActive();
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', updateActive, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateActive);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return activeSection;
}
