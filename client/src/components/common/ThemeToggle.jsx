import { useThemeStore } from '../../store/themeStore.js';

const ThemeToggle = () => {
  const { mode, toggle } = useThemeStore();

  return (
    <button
      type="button"
      onClick={toggle}
      className="btn btn-ghost"
      style={{ minWidth: 140, display: 'flex', justifyContent: 'center', gap: '0.4rem' }}
    >
      {mode === 'light' ? 'Dark mode' : 'Light mode'}
    </button>
  );
};

export default ThemeToggle;

