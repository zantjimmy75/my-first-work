import React from 'react';

const Services = () => {
  const services = [
    { id: 1, title: 'Classic Haircut', price: '₦2500', duration: '30 min' },
    { id: 2, title: 'Beard Trim & Shape', price: '₦1500', duration: '20 min' },
    { id: 3, title: 'Hot Towel Shave', price: '₦3000', duration: '40 min' },
    { id: 4, title: 'Haircut + Beard Combo', price: '₦3500', duration: '50 min' },
    { id: 5, title: 'Kids Cut', price: '₦1500', duration: '25 min' },
    { id: 6, title: 'Scalp Treatment', price: '₦2000', duration: '30 min' },
    { id: 7, title: 'Home Service', price: '₦7000', duration: '1 hr' },
    { id: 8, title: 'Dye Service', price: '₦4000', duration: '1 hr 30min' }
  ];

  return (
    <section className="section services">
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <div className="services-grid">
          {services.map(service => (
            <div key={service.id} className="service-card">
              <h3>{service.title}</h3>
              <div className="service-meta">
                <span>{service.duration}</span>
                <span className="price">{service.price}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;