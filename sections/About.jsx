// About — Light bg. Personal, direct. "Who's behind this."
const About = () => {
  return (
    <section
      id="about"
      data-screen-label="06 About"
      className="bg-grid"
      style={{
        backgroundColor: '#EEE8DF',
        color: '#2C365A',
        padding: '80px 32px 120px',
        borderTop: '1px solid rgba(44,54,90,0.08)',
      }}
    >
      <div className="wrap" style={{
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 640px)',
        gap: 32,
      }}>
        <div className="t-caption reveal-left" style={{ color: '#C4BCB0' }}>
          About
        </div>

        <h2 className="reveal" style={{
          margin: 0,
          fontSize: 'clamp(32px, 4vw, 52px)',
          fontWeight: 800,
          lineHeight: 1.08,
          letterSpacing: '-0.02em',
          color: '#2C365A',
          transitionDelay: '0.1s',
        }}>
          Who's behind this.
        </h2>

        <p className="reveal" style={{
          margin: 0,
          fontSize: 'clamp(17px, 1.4vw, 20px)',
          fontWeight: 400,
          lineHeight: 1.65,
          color: '#2C365A',
          opacity: 0.82,
          transitionDelay: '0.22s',
        }}>
          I'm Andri Rivera — 20, based in New York. I built my first back office system for a real electrical contractor. Designed it from scratch, ran it month to month, and watched it change how the business operated. Quotes went out faster, invoices got paid, the owner stopped doing admin at midnight. I do that for other businesses now. I'm not a consultant who hands you a document. I build the system and I run it.
        </p>
      </div>
    </section>
  );
};

window.About = About;
