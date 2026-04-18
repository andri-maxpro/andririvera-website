// ARMark — italic bold "A" in white + "R" in mint. Used in nav + footer.
const ARMark = ({ size = 22 }) => (
  <a href="#top" aria-label="Andri Rivera" style={{
    display: 'inline-flex',
    alignItems: 'baseline',
    gap: 0,
    fontStyle: 'italic',
    fontWeight: 800,
    fontSize: size,
    letterSpacing: '-0.04em',
    lineHeight: 1,
    color: '#FFFFFF',
  }}>
    <span>A</span><span style={{ color: '#EEE8DF' }}>R</span>
  </a>
);

window.ARMark = ARMark;
