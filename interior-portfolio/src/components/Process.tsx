import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Process = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      number: '01',
      title: 'Concept & Moodboarding',
      description: 'We define the vision and palette',
      details: 'Through in-depth consultations, we understand your lifestyle and create comprehensive mood boards that capture your dream space.',
      image: 'https://images.unsplash.com/photo-1556912172-45b7abe8b7e1?w=800&h=600&fit=crop',
      icon: '💡'
    },
    {
      number: '02',
      title: 'Development & Sourcing',
      description: 'Selecting the finest materials',
      details: 'We source premium materials, custom furnishings, and exclusive pieces from our network of trusted artisans worldwide.',
      image: 'https://images.unsplash.com/photo-1617103996702-86ff895dbd7d?w=800&h=600&fit=crop',
      icon: '🎨'
    },
    {
      number: '03',
      title: 'Execution & Styling',
      description: 'Full project management',
      details: 'Our team handles every detail from contractor coordination to the final styling, ensuring a seamless experience.',
      image: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=600&fit=crop',
      icon: '✨'
    }
  ];

  return (
    <section style={{ padding: '120px 40px', background: 'linear-gradient(180deg, #F9F7F2 0%, #FFFFFF 100%)' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '80px' }}
        >
          <p style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9A961', marginBottom: '24px' }}>
            OUR PROCESS
          </p>
          <h2 style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: 'clamp(36px, 4vw, 56px)', color: '#2D2D2D', lineHeight: 1.2, marginBottom: '16px' }}>
            How We Bring Your Vision to Life
          </h2>
          <p style={{ fontSize: '18px', color: '#6B6B6B', maxWidth: '600px', margin: '0 auto' }}>
            A seamless journey from concept to completion
          </p>
        </motion.div>

        {/* Step Navigation */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', marginBottom: '60px', flexWrap: 'wrap' }}>
          {steps.map((step, index) => (
            <motion.button
              key={step.number}
              onClick={() => setActiveStep(index)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '16px',
                padding: '24px 32px',
                backgroundColor: activeStep === index ? '#2D2D2D' : 'white',
                border: '2px solid',
                borderColor: activeStep === index ? '#2D2D2D' : '#E8E6E1',
                cursor: 'pointer',
                borderRadius: '16px',
                boxShadow: activeStep === index ? '0 10px 40px rgba(45, 45, 45, 0.2)' : '0 4px 20px rgba(0, 0, 0, 0.05)',
                transition: 'all 0.3s ease'
              }}
            >
              <span style={{
                width: '56px',
                height: '56px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: activeStep === index ? '#C9A961' : '#F9F7F2',
                borderRadius: '12px',
                fontSize: '24px'
              }}>
                {step.icon}
              </span>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: '18px', fontWeight: 600, color: activeStep === index ? 'white' : '#2D2D2D' }}>
                  {step.title}
                </div>
                <div style={{ fontSize: '12px', color: activeStep === index ? 'rgba(255,255,255,0.8)' : '#9CA3AF', marginTop: '4px' }}>
                  Step {index + 1}
                </div>
              </div>
            </motion.button>
          ))}
        </div>

        {/* Content Area with Animation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '60px',
              alignItems: 'center',
              backgroundColor: 'white',
              borderRadius: '24px',
              padding: '60px',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.08)',
              border: '1px solid #F0EDE5'
            }}
          >
            <div style={{ padding: '20px' }}>
              <div style={{ fontSize: '64px', marginBottom: '16px' }}>{steps[activeStep].icon}</div>
              <h3 style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: 'clamp(28px, 3vw, 36px)', color: '#2D2D2D', marginBottom: '16px' }}>
                {steps[activeStep].title}
              </h3>
              <p style={{ fontSize: '18px', color: '#C9A961', fontWeight: 600, marginBottom: '24px' }}>
                {steps[activeStep].description}
              </p>
              <p style={{ fontSize: '16px', lineHeight: 1.8, color: '#4A4A4A', marginBottom: '32px' }}>
                {steps[activeStep].details}
              </p>
              <button style={{
                padding: '16px 32px',
                backgroundColor: '#C9A961',
                color: '#2D2D2D',
                border: 'none',
                fontSize: '14px',
                fontWeight: 600,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                cursor: 'pointer',
                borderRadius: '8px',
                boxShadow: '0 4px 20px rgba(201, 169, 97, 0.3)'
              }}>
                Learn More →
              </button>
            </div>
            <div style={{
              borderRadius: '20px',
              overflow: 'hidden',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.12)',
              height: '400px'
            }}>
              <img 
                src={steps[activeStep].image} 
                alt={steps[activeStep].title} 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Process;
