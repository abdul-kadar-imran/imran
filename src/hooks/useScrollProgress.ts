import { useEffect, useRef } from 'react';

export function useScrollProgressRef() {
  const progressRef = useRef<number>(0);

  useEffect(() => {
    const computeProgress = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        progressRef.current = 0;
        return;
      }
      const raw = window.scrollY / docHeight;
      progressRef.current = Math.min(1, Math.max(0, raw));
    };

    computeProgress();

    let rafId = 0;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        computeProgress();
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', computeProgress, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', computeProgress);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return progressRef;
}
