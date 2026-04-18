// Hero — orbital SVG backdrop with animated nodes travelling each ellipse.
const OrbitBackdrop = () => {
  const orbits = [
    { rx: 820, ry: 220, rot:  -8, nodes: [ 35, 210 ], dur: 28 },
    { rx: 620, ry: 380, rot:  22, nodes: [ 70, 255 ], dur: 22 },
    { rx: 480, ry: 480, rot:   0, nodes: [ 18, 142, 300 ], dur: 18 },
    { rx: 300, ry: 640, rot: -34, nodes: [  5, 190 ], dur: 34 },
  ];
  const stroke = 'rgba(238,232,223,0.13)';
  const fill   = 'rgba(238,232,223,0.25)';

  return (
    <svg
      viewBox="-1000 -600 2000 1200"
      preserveAspectRatio="xMidYMid slice"
      style={{
        position: 'absolute', inset: 0,
        width: '100%', height: '100%',
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      {orbits.map((o, i) => {
        // Full ellipse path in local (pre-rotation) coordinates
        const motionPath = `M ${o.rx},0 A ${o.rx},${o.ry} 0 1 1 ${-o.rx},0 A ${o.rx},${o.ry} 0 1 1 ${o.rx},0`;
        return (
          <g key={i} transform={`rotate(${o.rot})`}>
            <ellipse cx="0" cy="0" rx={o.rx} ry={o.ry}
              fill="none" stroke={stroke} strokeWidth="1"
              vectorEffect="non-scaling-stroke" />
            {o.nodes.map((deg, j) => {
              // Negative begin = start partway through the animation at the right position
              const beginOffset = -((deg / 360) * o.dur);
              return (
                <circle key={j} r="5" fill={fill}>
                  <animateMotion
                    dur={`${o.dur}s`}
                    repeatCount="indefinite"
                    begin={`${beginOffset.toFixed(2)}s`}
                    rotate="none"
                    path={motionPath}
                  />
                </circle>
              );
            })}
          </g>
        );
      })}
    </svg>
  );
};

const Hero = () => {
  return (
    <section
      id="top"
      data-screen-label="01 Hero"
      style={{
        position: 'relative',
        minHeight: '100vh',
        background: '#2C365A',
        color: '#FFFFFF',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <OrbitBackdrop />
      <Nav />

      <div style={{
        position: 'relative',
        zIndex: 2,
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '120px 32px 96px',
        textAlign: 'center',
      }}>
        {/* Eyebrow */}
        <div className="reveal is-in" style={{
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color: '#C4BCB0',
          marginBottom: 32,
        }}>
          Operations&nbsp;·&nbsp;AI&nbsp;·&nbsp;Systems
        </div>

        {/* H1 */}
        <h1 className="t-hero reveal is-in" style={{
          marginBottom: 36,
          color: '#FFFFFF',
        }}>
          Andri Rivera
        </h1>

        {/* Subhead */}
        <p className="reveal is-in" style={{
          fontSize: 'clamp(22px, 2.2vw, 28px)',
          fontWeight: 400,
          letterSpacing: '-0.01em',
          lineHeight: 1.35,
          maxWidth: 780,
          margin: '0 0 20px',
          color: '#FFFFFF',
          textWrap: 'balance',
        }}>
          I build the back office. You run the business.
        </p>

        {/* Body */}
        <p className="reveal is-in" style={{
          fontSize: 18,
          fontWeight: 400,
          lineHeight: 1.55,
          maxWidth: 680,
          margin: '0 0 44px',
          color: '#C4BCB0',
          textWrap: 'balance',
        }}>
          I design and run the systems that keep your business moving — quoting, invoicing, scheduling, follow-up. You stay on the work. I handle everything behind it.
        </p>

        <div className="reveal is-in">
          <Book size="lg" withArrow />
        </div>

      </div>
    </section>
  );
};

window.Hero = Hero;
