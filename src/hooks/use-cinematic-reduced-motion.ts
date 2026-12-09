import { useHydrated } from '@tanstack/react-router';
import { useReducedMotion } from 'framer-motion';

// Keep SSR and the first client render identical, then honor the visitor's preference.
export function useCinematicReducedMotion() {
  const hydrated = useHydrated();
  const reduced = useReducedMotion();
  return hydrated && Boolean(reduced);
}
