// What I Build — broad service cards + link to trades detail page.
const WhatIBuild = () => {

  const [hovered, setHovered] = React.useState(null);

  const cardStyle = (key) => ({
    background: '#FFFFFF',
    border: '1px solid rgba(44,54,90,0.09)',
    borderRadius: 14,
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    cursor: 'default',
    transition: 'transform 240ms cubic-bezier(0.2,0.6,0.2,1), box-shadow 240ms cubic-bezier(0.2,0.6,0.2,1)',
    transform: hovered === key ? 'translateY(-5px)' : 'translateY(0)',
    boxShadow: hovered === key
      ? '0 16px 40px rgba(44,54,90,0.13)'
      : '0 2px 8px rgba(44,54,90,0.06)',
  });

  /* ── Mock UIs ─────────────────────────────────────────────── */

  // Featured card: generic ops workflow code
  const codeLines = [
    { type: 'comment', text: '// ops-workflow.ts' },
    { type: 'kv',      key: 'trigger', val: '"new_request"' },
    { type: 'blank' },
    { type: 'arrow', text: '→ ', rest: 'validate_and_route()' },
    { type: 'arrow', text: '→ ', rest: 'assign_owner()' },
    { type: 'arrow', text: '→ ', rest: 'notify_team()' },
    { type: 'arrow', text: '→ ', rest: 'track_to_close()' },
    { type: 'blank' },
    { type: 'result', text: '// ✓ Running. Zero manual steps.' },
  ];

  // Card 1: Workflow Automation — node graph
  const WorkflowMock = () => {
    const nodes = [
      { label: 'Trigger',   color: '#5A7ABE' },
      { label: 'Filter',    color: '#8892A4' },
      { label: 'Action',    color: '#4A7A5A' },
      { label: 'Notify',    color: '#2C365A' },
    ];
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 0 }}>
          {nodes.map((n, i) => (
            <React.Fragment key={i}>
              <div style={{
                padding: '8px 14px', borderRadius: 8,
                background: `${n.color}15`,
                border: `1.5px solid ${n.color}40`,
                fontSize: 12, fontWeight: 700, color: n.color,
                whiteSpace: 'nowrap',
              }}>{n.label}</div>
              {i < nodes.length - 1 && (
                <div style={{
                  flex: 1, height: 1.5,
                  background: 'rgba(44,54,90,0.15)',
                  position: 'relative', minWidth: 16,
                }}>
                  <div style={{
                    position: 'absolute', right: -5, top: '50%',
                    transform: 'translateY(-50%)',
                    fontSize: 10, color: 'rgba(44,54,90,0.3)',
                  }}>▶</div>
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 4 }}>
          {[
            { label: 'New inquiry received',      status: 'done' },
            { label: 'Routed to right workflow',   status: 'done' },
            { label: 'Owner assigned + notified',  status: 'done' },
            { label: 'Follow-up scheduled',        status: 'active' },
          ].map((row, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <div style={{
                width: 18, height: 18, borderRadius: '50%', flexShrink: 0,
                background: row.status === 'done' ? 'rgba(44,54,90,0.12)' : '#5A7ABE22',
                border: row.status === 'active' ? '1.5px solid #5A7ABE' : 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 9, color: '#2C365A', fontWeight: 700,
              }}>
                {row.status === 'done' ? '✓' : ''}
              </div>
              <div style={{ fontSize: 12, color: '#2C365A', opacity: row.status === 'active' ? 1 : 0.55, fontWeight: row.status === 'active' ? 600 : 400 }}>
                {row.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  // Card 2: Strategy — implementation roadmap (Chase-style phases)
  const StrategyMock = () => {
    const phases = [
      { label: 'Phase 1 — Audit',   weeks: 'Week 1–2',  pct: 100 },
      { label: 'Phase 2 — Build',   weeks: 'Week 3–6',  pct: 75  },
      { label: 'Phase 3 — Launch',  weeks: 'Week 7–8',  pct: 45  },
      { label: 'Phase 4 — Scale',   weeks: 'Ongoing',   pct: 20  },
    ];
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '0.14em',
          textTransform: 'uppercase', color: '#4A7A5A', marginBottom: 10,
        }}>Implementation Roadmap</div>
        {phases.map((p, i) => (
          <div key={i} style={{ marginBottom: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
              <span style={{ fontSize: 12.5, fontWeight: 600, color: '#2C365A' }}>{p.label}</span>
              <span style={{ fontSize: 11, color: '#C4BCB0' }}>{p.weeks}</span>
            </div>
            <div style={{
              height: 6, borderRadius: 99,
              background: 'rgba(44,54,90,0.08)',
              overflow: 'hidden',
            }}>
              <div style={{
                width: `${p.pct}%`, height: '100%',
                background: '#4A7A5A',
                borderRadius: 99,
              }} />
            </div>
          </div>
        ))}
      </div>
    );
  };

  // Card 3: Systems Integration — tool connectors
  const IntegrationsMock = () => {
    const tools = [
      { name: 'CRM',       color: '#5A7ABE' },
      { name: 'Invoicing', color: '#B47A3A' },
      { name: 'Calendar',  color: '#4A7A5A' },
      { name: 'Email/SMS', color: '#8892A4' },
      { name: 'Reports',   color: '#2C365A' },
      { name: 'Your ops',  color: '#5A7ABE', center: true },
    ];
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {/* Center hub */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 4 }}>
          <div style={{
            padding: '10px 20px', borderRadius: 10,
            background: '#2C365A', color: '#EEE8DF',
            fontSize: 13, fontWeight: 800, letterSpacing: '-0.01em',
          }}>Your Operations</div>
        </div>
        {/* Spokes */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, justifyContent: 'center' }}>
          {[
            { name: 'CRM',        color: '#5A7ABE' },
            { name: 'Invoicing',  color: '#B47A3A' },
            { name: 'Calendar',   color: '#4A7A5A' },
            { name: 'Email/SMS',  color: '#8892A4' },
            { name: 'Reports',    color: '#6A5A9A' },
            { name: 'Any tool',   color: '#2C365A' },
          ].map((t, i) => (
            <div key={i} style={{
              padding: '6px 12px', borderRadius: 7,
              background: `${t.color}12`,
              border: `1.5px solid ${t.color}35`,
              fontSize: 11.5, fontWeight: 600, color: t.color,
            }}>
              ↔ {t.name}
            </div>
          ))}
        </div>
        <div style={{
          marginTop: 6, fontSize: 11.5, color: '#2C365A', opacity: 0.45,
          textAlign: 'center',
        }}>
          Everything connected. One source of truth.
        </div>
      </div>
    );
  };

  const smallCards = [
    {
      key: 'workflow',
      label: 'Workflow Automation',
      body: 'The tasks eating your time every week — handled automatically, without you touching it.',
      Mock: WorkflowMock,
    },
    {
      key: 'strategy',
      label: 'Operations Strategy',
      body: "I audit what's broken, map what needs to be built, and give you a clear plan before we spend a dollar.",
      Mock: StrategyMock,
    },
    {
      key: 'integrations',
      label: 'Systems Integration',
      body: 'Your tools — CRM, invoicing, calendar, comms — connected and working together. One source of truth.',
      Mock: IntegrationsMock,
    },
  ];

  return (
    <section
      id="what-i-build"
      data-screen-label="02 What I Build"
      className="bg-grid"
      style={{
        backgroundColor: '#EEE8DF',
        color: '#2C365A',
        padding: '120px 32px',
      }}
    >
      <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

        {/* Header */}
        <div className="reveal" style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          textAlign: 'center', gap: 20, marginBottom: 24,
        }}>
          <div style={{
            fontSize: 11, fontWeight: 700, letterSpacing: '0.22em',
            textTransform: 'uppercase', color: '#C4BCB0',
          }}>What I build</div>
          <h2 style={{
            margin: 0,
            fontSize: 'clamp(40px, 5.5vw, 72px)',
            fontWeight: 900,
            lineHeight: 1.04,
            letterSpacing: '-0.03em',
            color: '#2C365A',
          }}>
            The Back Office,<br />Built and Run for You
          </h2>
          <p style={{
            margin: 0, maxWidth: 540,
            fontSize: 18, fontWeight: 400, lineHeight: 1.6,
            color: '#2C365A', opacity: 0.55,
          }}>
            Most businesses lose time and money to admin work that should just happen automatically. I build the systems that make that true — then I run them so you never have to think about it again.
          </p>
        </div>

        {/* ── Wide hero card ─────────────────────────────────────── */}
        <div
          className="reveal"
          style={cardStyle('hero')}
          onMouseEnter={() => setHovered('hero')}
          onMouseLeave={() => setHovered(null)}
        >
          <div style={{
            display: 'grid',
            gridTemplateColumns: '42% 58%',
            minHeight: 400,
          }}>
            <div style={{
              padding: '52px 48px',
              display: 'flex', flexDirection: 'column',
              justifyContent: 'space-between', gap: 24,
            }}>
              <div>
                <div style={{
                  fontSize: 11, fontWeight: 700, letterSpacing: '0.18em',
                  textTransform: 'uppercase', color: '#C4BCB0', marginBottom: 20,
                }}>Operations</div>
                <h3 style={{
                  margin: '0 0 16px',
                  fontSize: 'clamp(24px, 2.4vw, 32px)',
                  fontWeight: 800, letterSpacing: '-0.02em',
                  lineHeight: 1.12, color: '#2C365A',
                }}>
                  Back Office Systems
                </h3>
                <p style={{
                  margin: 0, fontSize: 16, fontWeight: 400,
                  lineHeight: 1.65, color: '#2C365A', opacity: 0.6,
                }}>
                  Your back office — quoting, follow-up, invoicing, scheduling — built for your specific operation and run monthly. Not a template. Not a tool to learn. Done.
                </p>
              </div>
              <a href="#intake" style={{
                fontSize: 14, fontWeight: 700, color: '#2C365A',
                display: 'inline-flex', alignItems: 'center', gap: 6, textDecoration: 'none',
              }}>
                Get started <span aria-hidden="true">→</span>
              </a>
            </div>

            {/* IDE mockup */}
            <div style={{
              background: '#1C2540',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '32px 28px',
            }}>
              <div style={{
                width: '100%',
                borderRadius: 10,
                overflow: 'hidden',
                boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 4px 16px rgba(0,0,0,0.3)',
                border: '1px solid rgba(238,232,223,0.1)',
                fontFamily: '"SF Mono", "Fira Code", "Consolas", monospace',
                fontSize: 11.5,
                lineHeight: 1.6,
              }}>
                {/* Title bar */}
                <div style={{
                  background: '#151D35',
                  padding: '8px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  borderBottom: '1px solid rgba(238,232,223,0.07)',
                }}>
                  <div style={{ display: 'flex', gap: 5 }}>
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FF5F57' }} />
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#FFBD2E' }} />
                    <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#28C840' }} />
                  </div>
                  <div style={{ flex: 1, textAlign: 'center', fontSize: 10.5, color: 'rgba(196,188,176,0.5)', letterSpacing: '0.02em' }}>
                    ess-electric / workflows / estimate-follow-up.ts
                  </div>
                </div>

                {/* Editor body */}
                <div style={{ display: 'flex', background: '#151D35' }}>
                  {/* File tree */}
                  <div style={{
                    width: 148,
                    background: '#1C2540',
                    borderRight: '1px solid rgba(238,232,223,0.07)',
                    padding: '12px 0',
                    flexShrink: 0,
                  }}>
                    {[
                      { indent: 0, icon: '▾', label: 'ess-electric', dim: false },
                      { indent: 1, icon: '▾', label: 'workflows', dim: false },
                      { indent: 2, icon: ' ', label: 'estimate-follow-up.ts', dim: false, active: true },
                      { indent: 2, icon: ' ', label: 'invoice-chase.ts', dim: true },
                      { indent: 2, icon: ' ', label: 'job-scheduler.ts', dim: true },
                      { indent: 1, icon: '▸', label: 'integrations', dim: true },
                    ].map((item, i) => (
                      <div key={i} style={{
                        padding: `2px 10px 2px ${10 + item.indent * 12}px`,
                        fontSize: 11,
                        color: item.active ? '#EEE8DF' : item.dim ? 'rgba(196,188,176,0.3)' : 'rgba(196,188,176,0.65)',
                        background: item.active ? 'rgba(238,232,223,0.07)' : 'transparent',
                        display: 'flex', gap: 5, alignItems: 'center',
                        whiteSpace: 'nowrap', overflow: 'hidden',
                      }}>
                        <span style={{ color: 'rgba(196,188,176,0.4)', fontSize: 9, flexShrink: 0 }}>{item.icon}</span>
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.label}</span>
                      </div>
                    ))}
                  </div>

                  {/* Code */}
                  <div style={{ flex: 1, padding: '16px 18px', overflow: 'hidden' }}>
                    {[
                      { ln: '01', tokens: [{ t: 'import', c: '#C792EA' }, { t: ' { n8n } ', c: '#C4BCB0' }, { t: 'from', c: '#C792EA' }, { t: " 'ess-electric/core'", c: '#C3E88D' }] },
                      { ln: '02', tokens: [] },
                      { ln: '03', tokens: [{ t: 'export const ', c: '#C792EA' }, { t: 'estimateFollowUp', c: '#82AAFF' }, { t: ' = n8n.workflow({', c: '#C4BCB0' }] },
                      { ln: '04', tokens: [{ t: '  trigger', c: '#C4BCB0' }, { t: ': ', c: '#89DDFF' }, { t: "'schedule'", c: '#C3E88D' }, { t: ',  // 24h', c: 'rgba(196,188,176,0.35)' }] },
                      { ln: '05', tokens: [] },
                      { ln: '06', tokens: [{ t: '  steps', c: '#C4BCB0' }, { t: ': [', c: '#89DDFF' }] },
                      { ln: '07', tokens: [{ t: '    getUnsent(', c: '#82AAFF' }, { t: 'ServiceTitan', c: '#FFCB6B' }, { t: '),', c: '#C4BCB0' }] },
                      { ln: '08', tokens: [{ t: '    filter(', c: '#82AAFF' }, { t: 'e => e.age', c: '#C4BCB0' }, { t: ' > ', c: '#89DDFF' }, { t: '3', c: '#F78C6C' }, { t: '),', c: '#C4BCB0' }] },
                      { ln: '09', tokens: [{ t: '    sendSMS(', c: '#82AAFF' }, { t: "'followUp'", c: '#C3E88D' }, { t: '),', c: '#C4BCB0' }] },
                      { ln: '10', tokens: [{ t: '    logToSheet(', c: '#82AAFF' }, { t: 'Google', c: '#FFCB6B' }, { t: '),', c: '#C4BCB0' }] },
                      { ln: '11', tokens: [{ t: '  ],', c: '#C4BCB0' }] },
                      { ln: '12', tokens: [{ t: '});', c: '#C4BCB0' }] },
                    ].map((row, i) => (
                      <div key={i} style={{ display: 'flex', gap: 14, minHeight: '1.6em' }}>
                        <span style={{ color: 'rgba(196,188,176,0.22)', minWidth: 16, textAlign: 'right', flexShrink: 0, fontSize: 10 }}>{row.ln}</span>
                        <span style={{ whiteSpace: 'nowrap' }}>
                          {row.tokens.map((tok, j) => (
                            <span key={j} style={{ color: tok.c }}>{tok.t}</span>
                          ))}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Status bar */}
                <div style={{
                  background: '#151D35',
                  borderTop: '1px solid rgba(238,232,223,0.07)',
                  padding: '4px 14px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: 10,
                  color: 'rgba(196,188,176,0.4)',
                }}>
                  <span>TypeScript · ESS Electric</span>
                  <span>✓ 3 workflows active</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── 3 broad cards ──────────────────────────────────────── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          {smallCards.map(({ key, label, body, Mock }) => (
            <div
              key={key}
              className="reveal"
              style={cardStyle(key)}
              onMouseEnter={() => setHovered(key)}
              onMouseLeave={() => setHovered(null)}
            >
              <div style={{
                padding: '28px 26px 24px',
                borderBottom: '1px solid rgba(44,54,90,0.07)',
                background: 'rgba(238,232,223,0.5)',
                minHeight: 220,
                display: 'flex', flexDirection: 'column', justifyContent: 'center',
              }}>
                <Mock />
              </div>
              <div style={{ padding: '22px 26px 26px' }}>
                <div style={{
                  fontSize: 17, fontWeight: 800, color: '#2C365A',
                  letterSpacing: '-0.02em', marginBottom: 6,
                }}>{label}</div>
                <div style={{ fontSize: 14, color: '#2C365A', opacity: 0.55, lineHeight: 1.55 }}>
                  {body}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trades callout */}
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 16, marginTop: 8,
          padding: '20px 28px',
          background: 'rgba(44,54,90,0.05)',
          border: '1px solid rgba(44,54,90,0.1)',
          borderRadius: 12,
        }}>
          <div style={{ fontSize: 14, color: '#2C365A', opacity: 0.7 }}>
            In the trades? I've built this specifically for electrical, plumbing, and general contracting.
          </div>
          <a href="/trades.html" style={{
            fontSize: 14, fontWeight: 700, color: '#2C365A',
            whiteSpace: 'nowrap', textDecoration: 'none',
            display: 'inline-flex', alignItems: 'center', gap: 5,
            flexShrink: 0,
          }}>
            See how it works for trades →
          </a>
        </div>

      </div>
    </section>
  );
};

window.WhatIBuild = WhatIBuild;
