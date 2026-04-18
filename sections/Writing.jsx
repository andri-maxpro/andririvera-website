// Writing — Deep Ocean dark section. Header, subhead, email capture (placeholder only).
const Writing = () => {
  const [email, setEmail] = React.useState('');
  const [submitted, setSubmitted] = React.useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="writing"
      data-screen-label="05 Writing"
      style={{
        background: '#2C365A',
        color: '#FFFFFF',
        padding: '72px 32px 120px',
      }}
    >
      <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 44, maxWidth: 820 }}>
        <div className="t-caption reveal" style={{ color: '#C4BCB0' }}>
          Writing
        </div>
        <h2 className="reveal" style={{
          margin: 0,
          fontSize: 'clamp(36px, 4.6vw, 64px)',
          fontWeight: 800,
          lineHeight: 1.05,
          letterSpacing: '-0.02em',
          color: '#FFFFFF',
          textWrap: 'balance',
        }}>
          Notes on what it actually takes to run a business well — operations, systems, and the stuff nobody talks about.
        </h2>

        <form onSubmit={submit} className="reveal" style={{
          marginTop: 12,
          display: 'flex',
          gap: 12,
          flexWrap: 'wrap',
          alignItems: 'stretch',
        }}>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            required
            style={{
              flex: '1 1 280px',
              minWidth: 240,
              background: 'transparent',
              color: '#FFFFFF',
              border: '1px solid rgba(238,232,223,0.22)',
              borderRadius: 999,
              padding: '16px 24px',
              fontSize: 15,
              fontFamily: 'inherit',
              outline: 'none',
            }}
          />
          <button
            type="submit"
            className="btn-book"
            style={{
              padding: '16px 28px',
              fontSize: 15,
              background: '#EEE8DF',
              color: '#2C365A',
            }}
          >
            {submitted ? 'Added ✓' : 'Notify me'}
          </button>
        </form>

        <div style={{ fontSize: 13, color: '#C4BCB0' }}>
          No posts yet. You'll get the first one.
        </div>
      </div>
    </section>
  );
};

window.Writing = Writing;
