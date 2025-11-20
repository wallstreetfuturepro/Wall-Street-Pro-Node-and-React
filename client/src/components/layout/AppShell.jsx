import { Outlet } from 'react-router-dom';
import { useEffect } from 'react';
import Header from './Header.jsx';
import Footer from './Footer.jsx';
import { useThemeStore } from '../../store/themeStore.js';

const AppShell = () => {
  const mode = useThemeStore((state) => state.mode);

  useEffect(() => {
    document.body.dataset.theme = mode;
  }, [mode]);

  return (
    <div className="app" data-theme={mode}>
      <Header />
      <main className="app-content">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default AppShell;

