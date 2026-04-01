import { createContext, useContext } from 'react';
import { MotionConfig } from 'framer-motion';

const AnimationContext = createContext({
  transition: { duration: 0.5, ease: 'easeOut' },
});

export function AnimationProvider({ children }) {
  const transition = { duration: 0.5, ease: 'easeOut' };

  return (
    <AnimationContext.Provider value={{ transition }}>
      <MotionConfig transition={transition}>{children}</MotionConfig>
    </AnimationContext.Provider>
  );
}

export const useAnimationConfig = () => useContext(AnimationContext);
