import { AnimationProvider } from './AnimationProvider';
import { SmoothScrollProvider } from './SmoothScrollProvider';

export function AppProviders({ children }) {
  return (
    <SmoothScrollProvider>
      <AnimationProvider>{children}</AnimationProvider>
    </SmoothScrollProvider>
  );
}
