import { useState, useEffect } from 'react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      padding: isScrolled ? '14px 40px' : '24px 40px',
      backgroundColor: isScrolled ? 'rgba(255, 255, 255, 0.98)' : 'rgba(255, 255, 255, 0.9)',
      backdropFilter: 'blur(20px)',
      boxShadow: isScrolled ? '0 4px 30px rgba(0, 0, 0, 0.08)' : 'none',
      transition: 'all 0.3s ease'
    }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <a href="/" style={{ textDecoration: 'none' }}>
          <span style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '26px', fontWeight: 700, color: '#2D2D2D', letterSpacing: '0.05em' }}>
            INTERIOR<span style={{ color: '#C9A961' }}>STUDIO</span>
          </span>
        </a>

        <nav style={{ display: 'flex', gap: '40px' }}>
          {['Projects', 'Services', 'Process', 'About', 'Contact'].map((link) => (
            <a 
              key={link} 
              href={`#${link.toLowerCase()}`} 
              style={{
                fontSize: '14px',
                fontWeight: 600,
                color: '#2D2D2D',
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                textDecoration: 'none',
                position: 'relative',
                transition: 'color 0.3s ease'
              }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#C9A961'}
              onMouseLeave={(e) => e.currentTarget.style.color = '#2D2D2D'}
            >
              {link}
            </a>
          ))}
        </nav>

        <button style={{
          padding: '14px 28px',
          backgroundColor: '#2D2D2D',
          color: 'white',
          border: 'none',
          fontSize: '13px',
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.05em',
          cursor: 'pointer',
          borderRadius: '8px',
          boxShadow: '0 4px 15px rgba(45, 45, 45, 0.2)',
          transition: 'all 0.3s ease'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#C9A961';
          e.currentTarget.style.transform = 'translateY(-2px)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = '#2D2D2D';
          e.currentTarget.style.transform = 'translateY(0)';
        }}
        >
          Book Consultation →
        </button>
      </div>
    </header>
  );
};

export default Header;
