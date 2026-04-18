// Intake — Chase-style 2-col layout. Left: info panel. Right: full form.
const Intake = () => {
  const [form, setForm] = React.useState({
    name: '', email: '', business: '',
    problem: '', tried: '', goal: '',
  });
  const [submitted, setSubmitted] = React.useState(false);

  const filledCount = [
    form.name, form.email, form.business,
    form.problem, form.tried, form.goal,
  ].filter(Boolean).length;

  const submit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.business) return;
    const body = new URLSearchParams({
      'form-name': 'intake',
      ...form,
    }).toString();
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
    })
      .then(() => setSubmitted(true))
      .catch(() => setSubmitted(true)); // still show success; email fallback exists
  };

  const inputStyle = {
    width: '100%', padding: '13px 16px',
    background: 'rgba(238,232,223,0.06)',
    border: '1px solid rgba(238,232,223,0.15)',
    borderRadius: 8, color: '#FFFFFF',
    fontSize: 15, fontFamily: 'inherit',
    outline: 'none', transition: 'border-color 150ms',
  };

  const expect = [
    'Free 30-minute call',
    'Response within 24 hours',
    'No commitment required',
    'Straight answer on whether it\'s a fit',
  ];

  return (
    <section
      id="intake"
      data-screen-label="08 Intake"
      style={{
        background: '#2C365A',
        color: '#FFFFFF',
        padding: '120px 32px 72px',
        borderTop: '1px solid rgba(238,232,223,0.08)',
      }}
    >
      <div className="wrap">
        {submitted ? (
          <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'center', padding: '60px 0' }}>
            <div style={{ fontSize: 52, lineHeight: 1 }}>✓</div>
            <h3 style={{ margin: 0, fontSize: 28, fontWeight: 800, letterSpacing: '-0.02em' }}>Got it.</h3>
            <p style={{ margin: 0, fontSize: 16, color: '#C4BCB0', lineHeight: 1.6, maxWidth: 400 }}>
              I'll be in touch within 24 hours with a short note on what happens next.
            </p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.5fr',
            gap: 64,
            alignItems: 'start',
          }}>

            {/* ── Left panel ─────────────────────────────────── */}
            <div className="reveal" style={{ display: 'flex', flexDirection: 'column', gap: 36 }}>
              <div>
                <div style={{
                  fontSize: 11, fontWeight: 700, letterSpacing: '0.22em',
                  textTransform: 'uppercase', color: '#C4BCB0', marginBottom: 20,
                }}>Get started</div>
                <h2 style={{
                  margin: '0 0 16px',
                  fontSize: 'clamp(32px, 3.5vw, 48px)',
                  fontWeight: 900, lineHeight: 1.06, letterSpacing: '-0.03em',
                }}>
                  Let's Talk About<br />Your Business
                </h2>
                <p style={{ margin: 0, fontSize: 16, color: '#C4BCB0', lineHeight: 1.65 }}>
                  Tell me what's not working. I'll tell you exactly what I'd build — and whether it's a fit.
                </p>
              </div>

              {/* Progress */}
              <div style={{
                padding: '20px 24px',
                background: 'rgba(238,232,223,0.05)',
                border: '1px solid rgba(238,232,223,0.1)',
                borderRadius: 10,
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 13, fontWeight: 600 }}>
                  <span style={{ color: '#C4BCB0' }}>Form Progress</span>
                  <span style={{ color: '#EEE8DF' }}>{filledCount}/6</span>
                </div>
                <div style={{ height: 4, background: 'rgba(238,232,223,0.12)', borderRadius: 99, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', borderRadius: 99,
                    background: '#EEE8DF',
                    width: `${(filledCount / 6) * 100}%`,
                    transition: 'width 300ms cubic-bezier(0.2,0.6,0.2,1)',
                  }} />
                </div>
              </div>

              {/* What to expect */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: '#C4BCB0', letterSpacing: '0.04em', textTransform: 'uppercase', marginBottom: 4 }}>
                  What to expect
                </div>
                {expect.map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, fontSize: 14, color: '#FFFFFF', lineHeight: 1.5 }}>
                    <div style={{
                      width: 20, height: 20, borderRadius: '50%', flexShrink: 0, marginTop: 1,
                      background: 'rgba(238,232,223,0.1)',
                      border: '1px solid rgba(238,232,223,0.2)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontSize: 10, color: '#EEE8DF',
                    }}>✓</div>
                    {item}
                  </div>
                ))}
              </div>

              {/* Email fallback */}
              <div style={{
                padding: '16px 20px',
                background: 'rgba(238,232,223,0.04)',
                border: '1px solid rgba(238,232,223,0.1)',
                borderRadius: 8,
              }}>
                <div style={{ fontSize: 12, color: '#C4BCB0', marginBottom: 6 }}>Prefer to email directly?</div>
                <a href="mailto:contact@andririvera.com" style={{
                  fontSize: 14, fontWeight: 600, color: '#EEE8DF',
                  display: 'flex', alignItems: 'center', gap: 6,
                }}>
                  contact@andririvera.com →
                </a>
              </div>
            </div>

            {/* ── Right form ─────────────────────────────────── */}
            <div className="reveal" style={{ transitionDelay: '0.1s' }}>
              <form onSubmit={submit} name="intake" data-netlify="true" style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(238,232,223,0.1)',
                borderRadius: 14,
                padding: '40px 36px',
                display: 'flex',
                flexDirection: 'column',
                gap: 24,
              }}>

                {/* Name + Email */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#C4BCB0', marginBottom: 8 }}>
                      Name <span style={{ color: '#EEE8DF' }}>*</span>
                    </label>
                    <input
                      type="text" required placeholder="Your full name"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = 'rgba(238,232,223,0.45)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(238,232,223,0.15)'}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#C4BCB0', marginBottom: 8 }}>
                      Email <span style={{ color: '#EEE8DF' }}>*</span>
                    </label>
                    <input
                      type="email" required placeholder="you@company.com"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      style={inputStyle}
                      onFocus={e => e.target.style.borderColor = 'rgba(238,232,223,0.45)'}
                      onBlur={e => e.target.style.borderColor = 'rgba(238,232,223,0.15)'}
                    />
                  </div>
                </div>

                {/* Business */}
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#C4BCB0', marginBottom: 8 }}>
                    What kind of business do you run? <span style={{ color: '#EEE8DF' }}>*</span>
                  </label>
                  <input
                    type="text" required placeholder="e.g. Electrical contractor, property management, landscaping..."
                    value={form.business}
                    onChange={e => setForm(f => ({ ...f, business: e.target.value }))}
                    style={inputStyle}
                    onFocus={e => e.target.style.borderColor = 'rgba(238,232,223,0.45)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(238,232,223,0.15)'}
                  />
                </div>

                {/* Biggest problem */}
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#C4BCB0', marginBottom: 8 }}>
                    What's the biggest problem in your business right now? <span style={{ color: '#EEE8DF' }}>*</span>
                  </label>
                  <textarea
                    rows={3} required
                    placeholder="Be as specific as you can — what's costing you the most time or money?"
                    value={form.problem}
                    onChange={e => setForm(f => ({ ...f, problem: e.target.value }))}
                    style={{ ...inputStyle, resize: 'vertical', minHeight: 88 }}
                    onFocus={e => e.target.style.borderColor = 'rgba(238,232,223,0.45)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(238,232,223,0.15)'}
                  />
                </div>

                {/* What they've tried */}
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#C4BCB0', marginBottom: 8 }}>
                    What have you already tried to fix it?
                    <span style={{ color: '#C4BCB0', fontWeight: 400 }}> (optional)</span>
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Software, processes, hiring — what's been tried and what happened?"
                    value={form.tried}
                    onChange={e => setForm(f => ({ ...f, tried: e.target.value }))}
                    style={{ ...inputStyle, resize: 'vertical', minHeight: 72 }}
                    onFocus={e => e.target.style.borderColor = 'rgba(238,232,223,0.45)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(238,232,223,0.15)'}
                  />
                </div>

                {/* Goal */}
                <div>
                  <label style={{ display: 'block', fontSize: 13, fontWeight: 600, color: '#C4BCB0', marginBottom: 8 }}>
                    What would fixing it mean for you personally?
                    <span style={{ color: '#C4BCB0', fontWeight: 400 }}> (optional)</span>
                  </label>
                  <textarea
                    rows={2}
                    placeholder="More time on the tools, less stress, faster growth — whatever it is..."
                    value={form.goal}
                    onChange={e => setForm(f => ({ ...f, goal: e.target.value }))}
                    style={{ ...inputStyle, resize: 'vertical', minHeight: 72 }}
                    onFocus={e => e.target.style.borderColor = 'rgba(238,232,223,0.45)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(238,232,223,0.15)'}
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  style={{
                    padding: '17px 28px',
                    background: '#EEE8DF', color: '#2C365A',
                    border: 'none', borderRadius: 8,
                    fontSize: 15, fontWeight: 700,
                    fontFamily: 'inherit', cursor: 'pointer',
                    transition: 'transform 200ms, box-shadow 200ms',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                  }}
                  onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(238,232,223,0.2)'; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = ''; }}
                >
                  Book a call →
                </button>

              </form>
            </div>

          </div>
        )}
      </div>
    </section>
  );
};

window.Intake = Intake;
