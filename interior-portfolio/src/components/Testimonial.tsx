const Testimonial = () => {
  return (
    <section style={{ 
      padding: '100px 40px', 
      backgroundColor: '#2D2D2D',
      color: 'white'
    }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', textAlign: 'center' }}>
        <p style={{
          fontSize: '13px',
          fontWeight: 600,
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: '#C9A961',
          marginBottom: '32px'
        }}>
          ⭐ CLIENT TESTIMONIALS
        </p>
        
        <h2 style={{
          fontFamily: 'Playfair Display, Georgia, serif',
          fontSize: '48px',
          color: 'white',
          marginBottom: '48px',
          lineHeight: 1.2
        }}>
          Hear from our clients living in their dream spaces.
        </h2>
        
        <blockquote style={{
          fontFamily: 'Playfair Display, Georgia, serif',
          fontSize: '28px',
          lineHeight: 1.6,
          color: 'white',
          marginBottom: '48px',
          fontStyle: 'italic',
          padding: '0 40px'
        }}>
          "They didn't just design a house; they curated an experience. Every corner reflects our personality perfectly."
        </blockquote>
        
        <div style={{
          paddingTop: '40px',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '20px'
        }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '50%', backgroundColor: '#C9A961', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 700, color: '#2D2D2D' }}>
            S&M
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: '18px', fontWeight: 600, color: 'white' }}>
              Sarah & Michael Thompson
            </div>
            <div style={{ fontSize: '14px', color: '#9CA3AF' }}>
              Greenwich, Connecticut
            </div>
          </div>
        </div>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '80px', marginTop: '60px', paddingTop: '60px', borderTop: '1px solid rgba(255, 255, 255, 0.1)' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '56px', color: '#C9A961', lineHeight: 1, fontWeight: 700 }}>98%</div>
            <div style={{ fontSize: '13px', color: '#9CA3AF', textTransform: 'uppercase', marginTop: '12px', fontWeight: 600 }}>Client Satisfaction</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '56px', color: '#C9A961', lineHeight: 1, fontWeight: 700 }}>150+</div>
            <div style={{ fontSize: '13px', color: '#9CA3AF', textTransform: 'uppercase', marginTop: '12px', fontWeight: 600 }}>Happy Families</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '56px', color: '#C9A961', lineHeight: 1, fontWeight: 700 }}>5.0★</div>
            <div style={{ fontSize: '13px', color: '#9CA3AF', textTransform: 'uppercase', marginTop: '12px', fontWeight: 600 }}>Average Rating</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
