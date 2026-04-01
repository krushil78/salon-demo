import { createContext, useContext, useEffect, useMemo } from 'react';
import Lenis from 'lenis';

const SmoothScrollContext = createContext(null);

export function SmoothScrollProvider({ children }) {
  const lenis = useMemo(() => new Lenis({
    duration: 1.1,
    smoothWheel: true,
    gestureOrientation: 'vertical',
  }), []);

  useEffect(() => {
    let frameId;

    const raf = (time) => {
      lenis.raf(time);
      frameId = requestAnimationFrame(raf);
    };

    frameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frameId);
      lenis.destroy();
    };
  }, [lenis]);

  return (
    <SmoothScrollContext.Provider value={lenis}>
      {children}
    </SmoothScrollContext.Provider>
  );
}

export const useSmoothScroll = () => useContext(SmoothScrollContext);
