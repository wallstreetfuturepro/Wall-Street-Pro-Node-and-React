import { create } from 'zustand';

const prefersDark = () => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches;
};

export const useThemeStore = create((set) => ({
  mode: prefersDark() ? 'dark' : 'light',
  toggle: () =>
    set((state) => {
      const nextMode = state.mode === 'light' ? 'dark' : 'light';
      if (typeof document !== 'undefined') {
        document.body.dataset.theme = nextMode;
      }
      return { mode: nextMode };
    })
}));

