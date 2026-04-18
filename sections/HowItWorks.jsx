// How It Works — Chase AI style: 4-step zigzag timeline on grid bg.
const HowItWorks = () => {
  const steps = [
    {
      n: '01',
      label: 'Discovery',
      tag: 'TYPICAL: 1–2 CALLS',
      body: 'I learn your operation inside and out — your team, your tools, and exactly where time and money is leaking.',
    },
    {
      n: '02',
      label: 'Strategy',
      tag: 'DELIVERABLE: SCOPE + ROADMAP',
      body: "I map the exact systems to build and set a clear timeline, so you know what's coming and what to expect.",
    },
    {
      n: '03',
      label: 'Build',
      tag: 'WEEKS 1–3',
      body: 'I design and build everything — automations, workflows, integrations — around your specific operation. Nothing generic.',
    },
    {
      n: '04',
      label: 'Run',
      tag: 'ONGOING RETAINER',
      body: 'I operate it monthly. No handoff, no training required. It just runs — and gets better over time.',
    },
  ];

  return (
    <section
      id="how-it-works"
      data-screen-label="04 How It Works"
      className="bg-grid"
      style={{
        backgroundColor: '#EEE8DF',
        color: '#2C365A',
        padding: '120px 32px 100px',
      }}
    >
      <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 72 }}>

        {/* Header — centered like Chase */}
        <div className="reveal" style={{
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', textAlign: 'center', gap: 16,
        }}>
          <div className="t-caption" style={{ color: '#C4BCB0' }}>How it works</div>
          <h2 style={{
            margin: 0,
            fontSize: 'clamp(36px, 5vw, 64px)',
            fontWeight: 900,
            lineHeight: 1.04,
            letterSpacing: '-0.03em',
            color: '#2C365A',
          }}>
            From Discovery to Results<br />in 4 Steps
          </h2>
        </div>

        {/* Timeline */}
        <div style={{ position: 'relative' }}>

          {/* Center vertical line */}
          <div style={{
            position: 'absolute',
            left: '50%',
            top: 0,
            bottom: 0,
            width: 1,
            background: 'rgba(44,54,90,0.18)',
            transform: 'translateX(-50%)',
          }} />

          {/* Steps */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {steps.map((s, i) => {
              const isLeft = i % 2 === 0;
              return (
                <div key={s.n} style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 80px 1fr',
                  alignItems: 'start',
                  marginBottom: i < steps.length - 1 ? 56 : 0,
                }}>
                  {/* Left slot */}
                  {isLeft ? (
                    <div className="reveal-left" style={{ paddingRight: 40, transitionDelay: `${i * 0.1}s` }}>
                      <StepCard4 s={s} />
                    </div>
                  ) : (
                    <div />
                  )}

                  {/* Center node */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'center',
                    paddingTop: 40,
                    position: 'relative',
                    zIndex: 1,
                  }}>
                    <div style={{
                      width: 18,
                      height: 18,
                      borderRadius: '50%',
                      background: '#2C365A',
                      border: '4px solid #EEE8DF',
                      boxShadow: '0 0 0 1.5px rgba(44,54,90,0.25)',
                    }} />
                  </div>

                  {/* Right slot */}
                  {!isLeft ? (
                    <div className="reveal-right" style={{ paddingLeft: 40, transitionDelay: `${i * 0.1}s` }}>
                      <StepCard4 s={s} />
                    </div>
                  ) : (
                    <div />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

const StepCard4 = ({ s }) => (
  <div style={{
    background: '#FFFFFF',
    border: '1px solid rgba(44,54,90,0.08)',
    borderTop: '2px solid #2C365A',
    borderRadius: 12,
    padding: '36px 32px 40px',
    display: 'flex',
    flexDirection: 'column',
    gap: 14,
    transition: 'box-shadow 240ms cubic-bezier(0.2,0.6,0.2,1)',
  }}
  onMouseEnter={e => e.currentTarget.style.boxShadow = '0 12px 32px rgba(44,54,90,0.1)'}
  onMouseLeave={e => e.currentTarget.style.boxShadow = ''}
  >
    <div style={{
      fontSize: 13,
      fontWeight: 800,
      color: '#2C365A',
      opacity: 0.4,
      letterSpacing: '0.04em',
    }}>
      {s.n}
    </div>
    <h3 style={{
      margin: 0,
      fontSize: 'clamp(22px, 2.4vw, 28px)',
      fontWeight: 800,
      letterSpacing: '-0.02em',
      color: '#2C365A',
      lineHeight: 1.1,
    }}>
      {s.label}
    </h3>
    <p style={{
      margin: 0,
      fontSize: 15,
      lineHeight: 1.65,
      color: '#2C365A',
      opacity: 0.6,
    }}>
      {s.body}
    </p>
    <div style={{
      display: 'inline-block',
      fontSize: 10.5,
      fontWeight: 700,
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: '#2C365A',
      opacity: 0.45,
      border: '1px solid rgba(44,54,90,0.2)',
      borderRadius: 999,
      padding: '5px 13px',
      alignSelf: 'flex-start',
    }}>
      {s.tag}
    </div>
  </div>
);

window.StepCard4 = StepCard4;
window.HowItWorks = HowItWorks;
