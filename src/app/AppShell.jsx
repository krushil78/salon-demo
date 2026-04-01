import { AppProviders } from './providers/AppProviders';
import { HomePage } from '../features/home/HomePage';

export function AppShell() {
  return (
    <AppProviders>
      <HomePage />
    </AppProviders>
  );
}
