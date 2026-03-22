import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BudgetSlider = () => {
  const [budgetLevel, setBudgetLevel] = useState(1);

  const packages = [
    {
      name: 'Standard',
      price: '$5,000 - $15,000',
      description: 'Perfect for single rooms or small updates',
      features: ['Initial consultation', 'Basic space planning', 'Mood board creation', 'Shopping list', '2 revision rounds'],
      bestFor: 'First-time clients',
      color: '#FF6B6B',
      icon: '🏠'
    },
    {
      name: 'Premium',
      price: '$15,000 - $50,000',
      description: 'Ideal for multi-room renovations',
      features: ['Everything in Standard', '3D renderings', 'Custom furniture plans', 'Material sourcing', 'Contractor referrals', 'Project management'],
      bestFor: 'Growing families',
      popular: true,
      color: '#C9A961',
      icon: '✨'
    },
    {
      name: 'Luxury',
      price: '$50,000+',
      description: 'Complete home transformation',
      features: ['Everything in Premium', 'Full-home design', 'Custom millwork design', 'Art curation', 'White-glove service', 'Exclusive vendor access'],
      bestFor: 'Luxury properties',
      color: '#4ECDC4',
      icon: '👑'
    }
  ];

  return (
    <section style={{ 
      padding: '120px 40px', 
      background: 'linear-gradient(180deg, #FFFFFF 0%, #F9F7F2 100%)'
    }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '60px' }}
        >
          <p style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9A961', marginBottom: '24px' }}>
            INVESTMENT
          </p>
          <h2 style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: 'clamp(36px, 4vw, 56px)', color: '#2D2D2D', marginBottom: '16px' }}>
            Find Your Perfect Package
          </h2>
          <p style={{ fontSize: '18px', color: '#6B6B6B' }}>
            Slide to explore our tailored design packages
          </p>
        </motion.div>

        {/* Progress Indicator with Tick Marks */}
        <div style={{ maxWidth: '600px', margin: '0 auto 60px' }}>
          {/* Gradient Bar with Tick Marks */}
          <div style={{ position: 'relative', marginBottom: '30px' }}>
            {/* Background gradient bar */}
            <div style={{
              height: '12px',
              borderRadius: '10px',
              background: 'linear-gradient(to right, #FF6B6B 0%, #C9A961 50%, #4ECDC4 100%)',
              boxShadow: '0 4px 15px rgba(0, 0, 0, 0.1)'
            }} />
            
            {/* Tick marks and circles */}
            <div style={{
              position: 'absolute',
              top: '-8px',
              left: 0,
              right: 0,
              display: 'flex',
              justifyContent: 'space-between'
            }}>
              {packages.map((pkg, index) => (
                <motion.div
                  key={pkg.name}
                  animate={{
                    scale: budgetLevel >= index ? 1.2 : 1,
                  }}
                  transition={{ duration: 0.3 }}
                  style={{
                    width: '32px',
                    height: '32px',
                    borderRadius: '50%',
                    backgroundColor: budgetLevel >= index ? pkg.color : '#E8E6E1',
                    border: '4px solid white',
                    boxShadow: budgetLevel >= index ? `0 4px 15px ${pkg.color}66` : '0 2px 8px rgba(0,0,0,0.1)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    zIndex: 2
                  }}
                  onClick={() => setBudgetLevel(index)}
                >
                  {budgetLevel >= index && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      style={{ 
                        color: index === 0 ? 'white' : index === 1 ? '#2D2D2D' : 'white',
                        fontSize: '18px',
                        fontWeight: 'bold'
                      }}
                    >
                      ✓
                    </motion.span>
                  )}
                </motion.div>
              ))}
            </div>
            
            {/* Connecting line behind */}
            <div style={{
              position: 'absolute',
              top: '10px',
              left: '16px',
              right: '16px',
              height: '4px',
              backgroundColor: '#E8E6E1',
              borderRadius: '2px',
              zIndex: 1
            }} />
          </div>
          
          {/* Labels */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px' }}>
            {packages.map((pkg, index) => (
              <motion.span 
                key={pkg.name}
                animate={{ 
                  scale: budgetLevel === index ? 1.1 : 1,
                  color: budgetLevel === index ? '#2D2D2D' : '#9CA3AF'
                }}
                style={{
                  fontSize: '14px',
                  fontWeight: budgetLevel === index ? 700 : 500,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px'
                }}
                onClick={() => setBudgetLevel(index)}
              >
                {pkg.icon} {pkg.name}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Package Cards */}
        <div style={{ maxWidth: '700px', margin: '0 auto', position: 'relative', minHeight: '650px' }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={budgetLevel}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              style={{
                position: 'absolute',
                inset: 0,
                padding: '60px 48px',
                backgroundColor: 'white',
                borderRadius: '32px',
                border: packages[budgetLevel].popular ? '3px solid ' + packages[budgetLevel].color : '2px solid #E8E6E1',
                boxShadow: packages[budgetLevel].popular ? '0 30px 80px rgba(' + packages[budgetLevel].color.replace('#', '') + ', 0.2)' : '0 20px 60px rgba(0, 0, 0, 0.08)',
                textAlign: 'center',
                overflow: 'hidden'
              }}
            >
              {/* Popular Badge */}
              {packages[budgetLevel].popular && (
                <motion.div 
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ 
                    display: 'inline-block', 
                    padding: '10px 28px', 
                    backgroundColor: packages[budgetLevel].color, 
                    color: 'white', 
                    fontSize: '12px', 
                    fontWeight: 700, 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.1em',
                    borderRadius: '20px',
                    marginBottom: '32px'
                  }}
                >
                  ⭐ Most Popular Choice
                </motion.div>
              )}
              
              {/* Icon */}
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                style={{ fontSize: '72px', marginBottom: '24px' }}
              >
                {packages[budgetLevel].icon}
              </motion.div>
              
              <h3 style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '42px', color: '#2D2D2D', marginBottom: '16px' }}>
                {packages[budgetLevel].name}
              </h3>
              <p style={{ fontSize: '28px', color: packages[budgetLevel].color, fontWeight: 700, marginBottom: '16px', fontFamily: 'Playfair Display, Georgia, serif' }}>
                {packages[budgetLevel].price}
              </p>
              <p style={{ fontSize: '16px', color: '#6B6B6B', marginBottom: '8px' }}>
                {packages[budgetLevel].description}
              </p>
              <p style={{ fontSize: '14px', color: '#9CA3AF', fontStyle: 'italic', marginBottom: '40px' }}>
                Perfect for: {packages[budgetLevel].bestFor}
              </p>
              
              <ul style={{ listStyle: 'none', margin: '0 0 48px', textAlign: 'left', backgroundColor: '#F9F7F2', borderRadius: '16px', padding: '32px' }}>
                {packages[budgetLevel].features.map((feature, i) => (
                  <motion.li 
                    key={feature}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    style={{ 
                      padding: '14px 0', 
                      borderBottom: i < packages[budgetLevel].features.length - 1 ? '1px solid #E8E6E1' : 'none',
                      fontSize: '15px', 
                      color: '#2D2D2D',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      fontWeight: 500
                    }}
                  >
                    <span style={{ 
                      width: '24px', 
                      height: '24px', 
                      borderRadius: '50%', 
                      backgroundColor: packages[budgetLevel].color,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: '12px',
                      flexShrink: 0
                    }}>✓</span> 
                    {feature}
                  </motion.li>
                ))}
              </ul>
              
              <motion.button 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                style={{
                  padding: '18px 48px',
                  backgroundColor: packages[budgetLevel].color,
                  color: 'white',
                  border: 'none',
                  fontSize: '14px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  cursor: 'pointer',
                  borderRadius: '12px',
                  boxShadow: '0 8px 30px rgba(0, 0, 0, 0.15)',
                  transition: 'all 0.3s ease'
                }}
              >
                Get Started →
              </motion.button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default BudgetSlider;
