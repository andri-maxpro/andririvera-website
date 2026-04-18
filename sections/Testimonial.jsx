// Testimonial — Pull quote after stats. Dark bg, centered, large type.
const Testimonial = () => {
  return (
    <section
      id="testimonial"
      data-screen-label="04 Testimonial"
      style={{
        background: '#2C365A',
        color: '#FFFFFF',
        padding: '56px 32px 120px',
      }}
    >
      <div className="wrap" style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        maxWidth: 840,
        margin: '0 auto',
        gap: 40,
      }}>
        {/* Opening quote mark */}
        <div className="reveal" style={{
          fontSize: 96,
          lineHeight: 0.6,
          fontWeight: 800,
          color: '#EEE8DF',
          opacity: 0.4,
          userSelect: 'none',
          fontFamily: 'Georgia, serif',
        }}>
          "
        </div>

        <blockquote className="reveal-scale" style={{
          margin: 0,
          fontSize: 'clamp(22px, 2.8vw, 36px)',
          fontWeight: 700,
          lineHeight: 1.25,
          letterSpacing: '-0.015em',
          color: '#FFFFFF',
          fontStyle: 'italic',
        }}>
          Before this, I was running everything in my head. Quotes went out late, invoices sat unpaid, and I had no idea what was coming in. Now the whole back office runs without me touching it. It's a cleaner, more serious operation.
        </blockquote>

        <div className="reveal" style={{ transitionDelay: '0.2s' }}>
          <span style={{
            fontSize: 13,
            fontWeight: 700,
            color: '#C4BCB0',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}>
            ESS Electric
          </span>
        </div>
      </div>
    </section>
  );
};

window.Testimonial = Testimonial;
