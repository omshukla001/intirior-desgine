import { motion } from 'framer-motion';

const ServiceTiers = () => {
  const services = [
    { 
      title: 'Space Planning', 
      description: '2D/3D layouts for optimal flow', 
      icon: '📐',
      color: '#FF6B6B',
      features: ['Floor plan optimization', 'Traffic flow analysis', 'Furniture placement', '3D visualization']
    },
    { 
      title: 'Furniture Procurement', 
      description: 'Custom sourcing and designer access', 
      icon: '🛋️',
      color: '#C9A961',
      featured: true,
      features: ['Exclusive vendor network', 'Custom furniture design', 'Premium materials', 'Trade pricing']
    },
    { 
      title: 'Renovation Management', 
      description: 'Handling contractors for you', 
      icon: '🔨',
      color: '#4ECDC4',
      features: ['Contractor coordination', 'Timeline management', 'Quality control', 'Budget oversight']
    },
    { 
      title: 'Final Styling', 
      description: 'Finishing touches that make it home', 
      icon: '✨',
      color: '#95E1D3',
      features: ['Art curation', 'Accessory selection', 'Textile layering', 'Styling consultation']
    }
  ];

  return (
    <section style={{ padding: '120px 40px', backgroundColor: 'white' }}>
      <div style={{ maxWidth: '1440px', margin: '0 auto' }}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '80px' }}
        >
          <p style={{ fontSize: '13px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: '#C9A961', marginBottom: '24px' }}>
            OUR SERVICES
          </p>
          <h2 style={{ fontFamily: 'Playfair Display, Georgia, serif', fontSize: 'clamp(36px, 4vw, 56px)', color: '#2D2D2D', marginBottom: '16px' }}>
            Full-Service Interior Design
          </h2>
          <p style={{ fontSize: '18px', color: '#6B6B6B', maxWidth: '600px', margin: '0 auto' }}>
            Comprehensive design solutions tailored to your unique needs
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }}>
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              style={{
                padding: '40px 28px',
                backgroundColor: service.featured ? '#2D2D2D' : 'white',
                border: '2px solid',
                borderColor: service.featured ? '#2D2D2D' : '#F0EDE5',
                borderRadius: '20px',
                boxShadow: service.featured ? '0 20px 60px rgba(45, 45, 45, 0.2)' : '0 8px 30px rgba(0, 0, 0, 0.06)',
                transition: 'all 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Color accent bar */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '4px',
                backgroundColor: service.color
              }} />
              
              <div style={{
                width: '72px',
                height: '72px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                backgroundColor: service.featured ? 'rgba(201, 169, 97, 0.2)' : service.color + '20',
                borderRadius: '20px',
                fontSize: '36px',
                marginBottom: '24px'
              }}>
                {service.icon}
              </div>
              
              <h3 style={{ fontSize: '20px', fontWeight: 700, color: service.featured ? 'white' : '#2D2D2D', marginBottom: '12px' }}>
                {service.title}
              </h3>
              
              <p style={{ fontSize: '14px', color: service.featured ? 'rgba(255,255,255,0.8)' : '#6B6B6B', marginBottom: '24px', lineHeight: 1.6 }}>
                {service.description}
              </p>
              
              <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 32px' }}>
                {service.features.map((feature, i) => (
                  <li key={i} style={{ 
                    padding: '10px 0', 
                    borderBottom: '1px solid ' + (service.featured ? 'rgba(255,255,255,0.1)' : '#F0EDE5'),
                    fontSize: '14px', 
                    color: service.featured ? 'rgba(255,255,255,0.9)' : '#4A4A4A',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}>
                    <span style={{ color: service.color }}>•</span> {feature}
                  </li>
                ))}
              </ul>
              
              <button style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '14px 24px',
                backgroundColor: service.featured ? '#C9A961' : 'transparent',
                border: '2px solid ' + (service.featured ? '#C9A961' : '#2D2D2D'),
                color: service.featured ? '#2D2D2D' : '#2D2D2D',
                fontSize: '13px',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                cursor: 'pointer',
                borderRadius: '8px',
                width: '100%',
                transition: 'all 0.3s ease'
              }}>
                Learn More
                <span>→</span>
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServiceTiers;
