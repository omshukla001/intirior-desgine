import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'What is the typical timeline for a project?',
      answer: 'Timeline varies based on scope. Residential projects typically take 3-6 months from concept to completion. Larger commercial spaces may require 6-12 months. We provide a detailed timeline during our initial consultation.',
      icon: '⏱️'
    },
    {
      question: 'Do you handle commercial projects?',
      answer: 'Yes, we specialize in both residential and commercial interior design. Our commercial portfolio includes offices, restaurants, retail spaces, and hospitality venues. Each project receives the same attention to detail.',
      icon: '🏢'
    },
    {
      question: 'How do you determine the design fee?',
      answer: 'Our fees are based on project scope, square footage, and complexity. We offer transparent pricing with detailed proposals. Options include flat-rate packages, hourly consultations, or percentage-based arrangements.',
      icon: '💰'
    },
    {
      question: 'Can you work with my existing furniture?',
      answer: 'Absolutely! We love incorporating meaningful pieces into new designs. During our assessment, we\'ll identify items that complement your vision and suggest creative ways to integrate them seamlessly.',
      icon: '🛋️'
    },
    {
      question: 'Do you manage contractors and renovations?',
      answer: 'Yes, our full-service packages include complete project management. We coordinate with trusted contractors, oversee construction, and ensure every detail meets our exacting standards before the final reveal.',
      icon: '🔨'
    },
    {
      question: 'What is your design process like?',
      answer: 'Our process begins with understanding your lifestyle and vision. We then create concepts, source materials, and present a cohesive design plan. Throughout execution, we manage all details, keeping you informed at every milestone.',
      icon: '✨'
    }
  ];

  return (
    <section style={{ padding: '120px 40px', background: 'linear-gradient(180deg, #F9F7F2 0%, #FFFFFF 100%)' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '80px' }}
        >
          <p style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9A961', marginBottom: '24px' }}>
            FAQ
          </p>
          <h2 style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: 'clamp(36px, 4vw, 56px)', color: '#2D2D2D', marginBottom: '16px' }}>
            Common Questions
          </h2>
          <p style={{ fontSize: '18px', color: '#6B6B6B' }}>
            Everything you need to know about working with us
          </p>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              style={{
                backgroundColor: 'white',
                border: openIndex === index ? '2px solid #C9A961' : '2px solid #E8E6E1',
                borderRadius: '16px',
                overflow: 'hidden',
                boxShadow: openIndex === index ? '0 8px 30px rgba(201, 169, 97, 0.15)' : '0 4px 15px rgba(0, 0, 0, 0.05)',
                transition: 'all 0.3s ease'
              }}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '20px',
                  padding: '28px 32px',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  textAlign: 'left'
                }}
              >
                <span style={{ fontSize: '28px' }}>{faq.icon}</span>
                <span style={{ flex: 1, fontSize: '17px', fontWeight: 600, color: '#2D2D2D', fontFamily: 'Playfair Display, Georgia, serif' }}>
                  {faq.question}
                </span>
                <motion.span 
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  style={{ fontSize: '24px', color: openIndex === index ? '#C9A961' : '#9CA3AF' }}
                >
                  ▼
                </motion.span>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div style={{ padding: '0 32px 32px 92px', fontSize: '16px', lineHeight: 1.8, color: '#4A4A4A' }}>
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
