// The Work — stats count up on scroll. Dark bg.
const TheWork = () => {
  const stats = [
    { target: 42,  prefix: '',  suffix: '',     label: 'Estimates sent in 30 days' },
    { target: 47,  prefix: '$', suffix: 'K',    label: 'Recovered in unpaid invoices' },
    { target: 6,   prefix: '',  suffix: ' hrs',  label: 'Saved per week on admin' },
  ];

  const [counts, setCounts] = React.useState(stats.map(() => 0));
  const sectionRef = React.useRef(null);
  const rafRef = React.useRef(null);

  React.useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        // Cancel any in-progress animation
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        const duration = 1800;
        const startTime = performance.now();
        const animate = (now) => {
          const elapsed = now - startTime;
          const p = Math.min(elapsed / duration, 1);
          const eased = p === 1 ? 1 : 1 - Math.pow(2, -10 * p);
          setCounts(stats.map(s => Math.round(s.target * eased)));
          if (p < 1) rafRef.current = requestAnimationFrame(animate);
        };
        rafRef.current = requestAnimationFrame(animate);
      } else {
        // Reset when scrolled out so it replays next time
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
        setCounts(stats.map(() => 0));
      }
    }, { threshold: 0.35 });
    observer.observe(section);
    return () => { observer.disconnect(); if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="the-work"
      data-screen-label="03 The Work"
      style={{
        background: '#2C365A',
        color: '#FFFFFF',
        padding: '120px 32px',
      }}
    >
      <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 72 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 760 }}>
          <div className="t-caption reveal-left" style={{ color: '#C4BCB0' }}>
            The work
          </div>
          <h2 className="reveal" style={{
            margin: 0,
            fontSize: 'clamp(36px, 4.2vw, 56px)',
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: '-0.02em',
            color: '#FFFFFF',
            transitionDelay: '0.1s',
          }}>
            What a month looks like.
          </h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 48,
          borderBottom: '1px solid rgba(238,232,223,0.14)',
          padding: '64px 0',
        }}>
          {stats.map((s, i) => (
            <div key={s.label} className="reveal" style={{ transitionDelay: `${i * 0.12}s` }}>
              <div style={{
                fontSize: 'clamp(64px, 8vw, 112px)',
                fontWeight: 800,
                lineHeight: 0.95,
                letterSpacing: '-0.03em',
                color: '#EEE8DF',
                fontVariantNumeric: 'tabular-nums',
              }}>
                {s.prefix}{counts[i]}{s.suffix}
              </div>
              <div style={{
                marginTop: 20,
                fontSize: 15,
                fontWeight: 400,
                color: '#FFFFFF',
                lineHeight: 1.4,
                maxWidth: 260,
              }}>{s.label}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

window.TheWork = TheWork;
