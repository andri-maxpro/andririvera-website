// CTABlock — simple centered CTA between Testimonial and How It Works.
const CTABlock = () => (
  <section
    data-screen-label="CTA Block"
    style={{
      background: '#2C365A',
      padding: '80px 32px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 28,
      borderTop: '1px solid rgba(238,232,223,0.08)',
    }}
  >
    <p className="reveal" style={{
      margin: 0,
      fontSize: 'clamp(20px, 2.2vw, 28px)',
      fontWeight: 600,
      color: '#FFFFFF',
      letterSpacing: '-0.01em',
      textAlign: 'center',
    }}>
      Ready to stop losing time to admin?
    </p>
    <div className="reveal" style={{ transitionDelay: '0.1s' }}>
      <Book size="lg" withArrow />
    </div>
  </section>
);

window.CTABlock = CTABlock;
