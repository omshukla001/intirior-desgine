import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer style={{ 
      background: 'linear-gradient(135deg, #2D2D2D 0%, #1a1a2e 50%, #16213e 100%)',
      color: 'white',
      padding: '100px 40px 40px'
    }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '80px', paddingBottom: '80px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}
        >
          <div style={{ maxWidth: '450px' }}>
            <h3 style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '32px', color: 'white', marginBottom: '24px' }}>
              INTERIOR<span style={{ color: '#C9A961' }}>STUDIO</span>
            </h3>
            <p style={{ fontSize: '16px', lineHeight: 1.8, color: 'rgba(255,255,255,0.7)', marginBottom: '32px' }}>
              Creating spaces that tell your story and define your life through thoughtful, bespoke interior design. We transform houses into homes.
            </p>
            <div style={{ display: 'flex', gap: '16px' }}>
              {['📷 Instagram', '📌 Pinterest', '🏠 Houzz', '💼 LinkedIn'].map((social) => (
                <a 
                  key={social} 
                  href="#" 
                  style={{ 
                    fontSize: '20px',
                    width: '44px',
                    height: '44px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: 'rgba(255,255,255,0.1)',
                    borderRadius: '50%',
                    transition: 'all 0.3s ease'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = '#C9A961';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {social.split(' ')[0]}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'white', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '28px' }}>
              Quick Links
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {['Projects', 'Services', 'About Us', 'Contact', 'Careers', 'Press'].map((link) => (
                <li key={link}>
                  <a href="#" style={{ 
                    fontSize: '15px', 
                    color: 'rgba(255,255,255,0.7)', 
                    textDecoration: 'none',
                    transition: 'color 0.3s ease',
                    display: 'inline-block'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#C9A961'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.7)'}
                  >
                    → {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '14px', fontWeight: 700, color: 'white', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '28px' }}>
              Contact
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '18px' }}>
              <li style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span>📧</span> hello@interiorstudio.com
              </li>
              <li style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <span>📞</span> +1 (555) 123-4567
              </li>
              <li style={{ fontSize: '15px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6, display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <span>📍</span> 
                <span>123 Design Avenue<br/>New York, NY 10001</span>
              </li>
            </ul>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{ paddingTop: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
        >
          <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)' }}>
            © 2024 Interior Studio. All rights reserved.
          </p>
          <div style={{ display: 'flex', gap: '32px' }}>
            <a href="#" style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', textDecoration: 'none', transition: 'color 0.3s ease' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#C9A961'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
            >
              Privacy Policy
            </a>
            <a href="#" style={{ fontSize: '14px', color: 'rgba(255,255,255,0.5)', textDecoration: 'none', transition: 'color 0.3s ease' }}
              onMouseEnter={(e) => e.currentTarget.style.color = '#C9A961'}
              onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
            >
              Terms of Service
            </a>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
