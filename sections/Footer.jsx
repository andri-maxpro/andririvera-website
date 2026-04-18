// Footer — Chase-style: 4-col grid + bottom bar.
const Footer = () => {
  const col = {
    display: 'flex', flexDirection: 'column', gap: 16,
  };
  const heading = {
    fontSize: 13, fontWeight: 700, color: '#FFFFFF',
    letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 4,
  };
  const link = {
    fontSize: 14, color: '#C4BCB0', fontWeight: 400,
    transition: 'color 150ms',
  };

  const services = ['Back Office Systems', 'Workflow Automation', 'Operations Strategy', 'Systems Integration'];
  const company  = ['How It Works', 'About', 'Trades', 'Book a Call'];

  const socials = [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/andri-rivera-587102404/',
      icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg> },
    { label: 'X / Twitter', href: 'https://x.com/ar_operations',
      icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg> },
    { label: 'YouTube', href: '#',
      icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg> },
    { label: 'Instagram', href: 'https://www.instagram.com/ar_operations/',
      icon: <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg> },
  ];

  const hoverLink = (e, enter) => {
    e.currentTarget.style.color = enter ? '#FFFFFF' : '#C4BCB0';
  };

  return (
    <footer
      data-screen-label="07 Footer"
      style={{
        background: '#1C2540',
        color: '#FFFFFF',
        padding: '80px 32px 0',
        borderTop: '1px solid rgba(238,232,223,0.08)',
      }}
    >
      <div className="wrap">

        {/* Main grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1.6fr 1fr 1fr 1fr',
          gap: 48,
          paddingBottom: 64,
        }}>

          {/* Brand col */}
          <div style={{ ...col, gap: 20 }}>
            <ARMark size={28} />
            <div style={{ fontSize: 14, color: '#C4BCB0', lineHeight: 1.6, maxWidth: 260 }}>
              I build the back office. You run the business.
            </div>
            <a href="mailto:contact@andririvera.com" style={{ fontSize: 14, color: '#C4BCB0', transition: 'color 150ms' }}
              onMouseEnter={e => e.currentTarget.style.color='#FFFFFF'}
              onMouseLeave={e => e.currentTarget.style.color='#C4BCB0'}>
              contact@andririvera.com
            </a>
            <div style={{ display: 'flex', gap: 16, marginTop: 4 }}>
              {socials.map(s => (
                <a key={s.label} href={s.href} aria-label={s.label}
                  target="_blank" rel="noopener noreferrer"
                  style={{ color: '#C4BCB0', transition: 'color 150ms' }}
                  onMouseEnter={e => e.currentTarget.style.color='#FFFFFF'}
                  onMouseLeave={e => e.currentTarget.style.color='#C4BCB0'}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div style={col}>
            <div style={heading}>Services</div>
            {services.map(s => (
              <a key={s} href="#what-i-build" style={link}
                onMouseEnter={e => hoverLink(e, true)}
                onMouseLeave={e => hoverLink(e, false)}>
                {s}
              </a>
            ))}
          </div>

          {/* Company */}
          <div style={col}>
            <div style={heading}>Company</div>
            {[
              { label: 'How It Works',  href: '#how-it-works' },
              { label: 'About',         href: '#about' },
              { label: 'Trades',        href: '/trades.html' },
              { label: 'Book a Call',   href: '#intake' },
            ].map(item => (
              <a key={item.label} href={item.href} style={link}
                onMouseEnter={e => hoverLink(e, true)}
                onMouseLeave={e => hoverLink(e, false)}>
                {item.label}
              </a>
            ))}
          </div>

          {/* Connect */}
          <div style={col}>
            <div style={heading}>Connect</div>
            {socials.map(s => (
              <a key={s.label} href={s.href} style={link}
                target="_blank" rel="noopener noreferrer"
                onMouseEnter={e => hoverLink(e, true)}
                onMouseLeave={e => hoverLink(e, false)}>
                {s.label}
              </a>
            ))}
          </div>

        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(238,232,223,0.08)',
          padding: '24px 0',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 13,
          color: '#C4BCB0',
        }}>
          <span>© 2026 Andri Rivera. All rights reserved.</span>
          <div style={{ display: 'flex', gap: 24 }}>
            <a href="#" style={{ color: '#C4BCB0', transition: 'color 150ms' }}
              onMouseEnter={e => e.currentTarget.style.color='#FFFFFF'}
              onMouseLeave={e => e.currentTarget.style.color='#C4BCB0'}>
              Privacy Policy
            </a>
            <a href="#" style={{ color: '#C4BCB0', transition: 'color 150ms' }}
              onMouseEnter={e => e.currentTarget.style.color='#FFFFFF'}
              onMouseLeave={e => e.currentTarget.style.color='#C4BCB0'}>
              Terms of Service
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

window.Footer = Footer;
