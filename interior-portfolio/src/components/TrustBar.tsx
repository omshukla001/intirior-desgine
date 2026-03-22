import { motion } from 'framer-motion';

const TrustBar = () => {
  const logos = [
    { name: 'Architectural Digest', icon: 'AD', color: '#2D2D2D' },
    { name: 'Vogue Living', icon: 'VL', color: '#C9A961' },
    { name: 'Elle Decor', icon: 'ED', color: '#FF6B6B' },
    { name: 'House Beautiful', icon: 'HB', color: '#4ECDC4' },
    { name: 'Dwell', icon: 'DW', color: '#95E1D3' },
    { name: 'Interior Design', icon: 'ID', color: '#FFD700' }
  ];

  return (
    <section style={{ padding: '60px 40px', background: 'linear-gradient(135deg, #FFFFFF 0%, #F9F7F2 100%)', borderTop: '1px solid #E8E6E1', borderBottom: '1px solid #E8E6E1' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          style={{
            textAlign: 'center',
            fontSize: '12px',
            fontWeight: 600,
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: '#9CA3AF',
            marginBottom: '40px'
          }}
        >
          ✨ AS SEEN IN
        </motion.p>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '60px', flexWrap: 'wrap', alignItems: 'center' }}>
          {logos.map((logo, index) => (
            <motion.div 
              key={logo.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
              style={{ textAlign: 'center', cursor: 'pointer' }}
            >
              <div style={{
                width: '70px',
                height: '70px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: 'white',
                border: '2px solid ' + logo.color,
                fontFamily: 'Playfair Display, Georgia, serif',
                fontSize: '24px',
                fontWeight: 700,
                color: logo.color,
                borderRadius: '50%',
                marginBottom: '12px',
                boxShadow: '0 4px 15px rgba(0, 0, 0, 0.08)',
                transition: 'all 0.3s ease'
              }}>
                {logo.icon}
              </div>
              <span style={{ fontSize: '10px', color: '#9CA3AF', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 600 }}>
                {logo.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;
