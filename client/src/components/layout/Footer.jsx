const Footer = () => (
  <footer
    style={{
      padding: '2rem clamp(1rem, 3vw, 4rem)',
      borderTop: '1px solid rgba(15,23,42,0.08)',
      background: '#fff'
    }}
  >
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'space-between' }}>
      <span>&copy; {new Date().getFullYear()} Wall Street Pro. All rights reserved.</span>
      <div style={{ display: 'flex', gap: '1rem', fontWeight: 600, color: '#4b5563' }}>
        <span>Docs</span>
        <span>Status</span>
        <span>Security</span>
      </div>
    </div>
  </footer>
);

export default Footer;

