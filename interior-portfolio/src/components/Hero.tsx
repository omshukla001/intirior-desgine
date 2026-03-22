import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section style={{
      minHeight: '100vh',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Background with gradient */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'linear-gradient(135deg, #F9F7F2 0%, #E8E4D9 50%, #D4C5B0 100%)'
      }} />
      
      {/* Decorative circles */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        right: '-5%',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, rgba(201, 169, 97, 0.1) 0%, rgba(201, 169, 97, 0.05) 100%)',
        zIndex: 1
      }} />
      
      <div style={{
        position: 'absolute',
        bottom: '-15%',
        left: '-10%',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'linear-gradient(135deg, rgba(45, 45, 45, 0.05) 0%, transparent 100%)',
        zIndex: 1
      }} />

      <div style={{
        position: 'relative',
        zIndex: 2,
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        alignItems: 'center',
        padding: '120px 40px 80px',
        maxWidth: '1440px',
        margin: '0 auto'
      }}>
        {/* Left Side - Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{
              fontSize: '13px',
              fontWeight: 600,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: '#C9A961',
              marginBottom: '24px'
            }}
          >
            ✨ INTERIOR DESIGN STUDIO
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{
              fontFamily: 'Playfair Display, Georgia, serif',
              fontSize: 'clamp(48px, 5vw, 72px)',
              lineHeight: 1.1,
              marginBottom: '24px',
              color: '#2D2D2D'
            }}
          >
            Spaces that tell your story. <span style={{ color: '#C9A961', fontStyle: 'italic' }}>Design that defines your life.</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            style={{
              fontSize: '18px',
              lineHeight: 1.8,
              color: '#4A4A4A',
              marginBottom: '40px',
              maxWidth: '540px'
            }}
          >
            Bespoke residential and commercial interior design tailored to your aesthetic and lifestyle. We create spaces that inspire.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            style={{ display: 'flex', gap: '16px', marginBottom: '60px' }}
          >
            <button style={{
              padding: '18px 36px',
              backgroundColor: '#2D2D2D',
              color: 'white',
              border: 'none',
              fontSize: '14px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              cursor: 'pointer',
              borderRadius: '8px',
              boxShadow: '0 4px 20px rgba(45, 45, 45, 0.3)',
              transition: 'transform 0.3s ease'
            }} onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}>
              View Projects
            </button>
            <button style={{
              padding: '18px 36px',
              backgroundColor: 'white',
              color: '#2D2D2D',
              border: '2px solid #2D2D2D',
              fontSize: '14px',
              fontWeight: 600,
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              cursor: 'pointer',
              borderRadius: '8px',
              transition: 'all 0.3s ease'
            }} onMouseEnter={(e) => {e.currentTarget.style.backgroundColor = '#2D2D2D'; e.currentTarget.style.color = 'white'}} onMouseLeave={(e) => {e.currentTarget.style.backgroundColor = 'white'; e.currentTarget.style.color = '#2D2D2D'}}>
              Book a Consultation
            </button>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            style={{ display: 'flex', gap: '40px' }}
          >
            <div>
              <div style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '48px', color: '#C9A961', lineHeight: 1 }}>150+</div>
              <div style={{ fontSize: '13px', color: '#6B6B6B', textTransform: 'uppercase', marginTop: '8px', fontWeight: 500 }}>Projects Completed</div>
            </div>
            <div style={{ width: '1px', backgroundColor: '#D4C5B0' }} />
            <div>
              <div style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '48px', color: '#C9A961', lineHeight: 1 }}>10</div>
              <div style={{ fontSize: '13px', color: '#6B6B6B', textTransform: 'uppercase', marginTop: '8px', fontWeight: 500 }}>Years Experience</div>
            </div>
            <div style={{ width: '1px', backgroundColor: '#D4C5B0' }} />
            <div>
              <div style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '48px', color: '#C9A961', lineHeight: 1 }}>25+</div>
              <div style={{ fontSize: '13px', color: '#6B6B6B', textTransform: 'uppercase', marginTop: '8px', fontWeight: 500 }}>Awards Won</div>
            </div>
          </motion.div>
        </motion.div>
        
        {/* Right Side - Image Gallery */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          style={{ position: 'relative', height: '600px' }}
        >
          {/* Main Image */}
          <div style={{
            position: 'absolute',
            top: '0',
            right: '0',
            width: '70%',
            height: '85%',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)',
            zIndex: 2
          }}>
            <img 
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&h=1000&fit=crop" 
              alt="Luxury living room" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          
          {/* Secondary Image - Top Left */}
          <div style={{
            position: 'absolute',
            top: '0',
            left: '0',
            width: '65%',
            height: '45%',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
            zIndex: 1
          }}>
            <img 
              src="https://images.unsplash.com/photo-1618220179428-22790b461013?w=600&h=500&fit=crop" 
              alt="Modern furniture" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          
          {/* Tertiary Image - Bottom Left */}
          <div style={{
            position: 'absolute',
            bottom: '0',
            left: '0',
            width: '55%',
            height: '40%',
            borderRadius: '20px',
            overflow: 'hidden',
            boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
            zIndex: 3
          }}>
            <img 
              src="https://images.unsplash.com/photo-1567016432779-094069958ea5?w=500&h=400&fit=crop" 
              alt="Designer sofa" 
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          
          {/* Floating Badge */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1 }}
            style={{
              position: 'absolute',
              bottom: '10%',
              right: '5%',
              backgroundColor: 'white',
              padding: '20px 28px',
              borderRadius: '16px',
              boxShadow: '0 10px 40px rgba(0, 0, 0, 0.1)',
              zIndex: 4
            }}
          >
            <div style={{ fontSize: '32px', marginBottom: '4px' }}>🏆</div>
            <div style={{ fontSize: '12px', fontWeight: 600, color: '#2D2D2D' }}>Best Design Studio 2024</div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
