// Nav — AR mark left; Work / Book a call right. Writing hidden until content published.
const Nav = () => {
  const linkStyle = {
    fontSize: 14,
    fontWeight: 500,
    letterSpacing: '0.01em',
    color: '#FFFFFF',
  };
  return (
    <header style={{
      position: 'absolute',
      top: 0, left: 0, right: 0,
      zIndex: 3,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '28px 32px',
    }}>
      <ARMark size={22} />

      <nav style={{
        display: 'flex',
        alignItems: 'center',
        gap: 32,
      }}>
        <a href="#what-i-build" style={linkStyle}>Work</a>
        <Book size="sm" withArrow={false} />
      </nav>
    </header>
  );
};

window.Nav = Nav;
