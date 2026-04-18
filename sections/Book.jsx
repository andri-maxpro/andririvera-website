// CTA pill — white bg, dark text. "Book a call" is the only CTA copy on buttons;
// the optional `label` prop is only used for specialised cases (e.g. "Notify me").
const CALENDLY = 'https://calendly.com/contact-andririvera';

const Book = ({ size = 'md', onClick, label = 'Book a call', withArrow = false, href = CALENDLY }) => {
  const pad = size === 'lg' ? '20px 34px' : size === 'sm' ? '11px 20px' : '15px 26px';
  const fs  = size === 'lg' ? 17         : size === 'sm' ? 14         : 15;
  const isExternal = href.startsWith('http');
  return (
    <a
      href={href}
      onClick={onClick}
      className="btn-book"
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      style={{
        padding: pad,
        fontSize: fs,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        background: '#EEE8DF',
        color: '#2C365A',
      }}
    >
      {label}{withArrow && <span aria-hidden="true" style={{ fontWeight: 400 }}>→</span>}
    </a>
  );
};

window.Book = Book;
