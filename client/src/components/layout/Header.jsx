import { NavLink } from 'react-router-dom';
import ThemeToggle from '../common/ThemeToggle.jsx';

const links = [
  { to: '/', label: 'Home' },
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/markets', label: 'Markets' },
  { to: '/p2p', label: 'P2P Desk' },
  { to: '/support', label: 'Support' },
  { to: '/admin', label: 'Admin' }
];

const Header = () => (
  <header
    style={{
      padding: '1.25rem clamp(1rem, 3vw, 4rem)',
      borderBottom: '1px solid rgba(15,23,42,0.08)',
      backdropFilter: 'blur(8px)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      background: 'rgba(255,255,255,0.9)'
    }}
  >
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem' }}>
      <div style={{ fontWeight: 700, fontSize: '1.1rem', letterSpacing: '0.08em' }}>WALL STREET PRO</div>
      <nav style={{ display: 'flex', gap: '1.25rem', flexWrap: 'wrap' }}>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            style={({ isActive }) => ({
              textDecoration: 'none',
              fontWeight: 600,
              color: isActive ? '#4338ca' : '#4b5563',
              borderBottom: isActive ? '2px solid #4338ca' : '2px solid transparent',
              paddingBottom: '0.2rem'
            })}
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
      <ThemeToggle />
    </div>
  </header>
);

export default Header;

