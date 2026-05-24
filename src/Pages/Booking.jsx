import React, { useState } from 'react';

const Booking = () => {
  const [formData, setFormData] = useState({ name: '', phone: '', date: '', service: '' });
  const services = [
    'Classic Haircut (₦2500)',
    'Beard Trim & Shape (₦1500)', 
    'Hot Towel Shave (₦3000)', 
    'Haircut + Beard Combo (₦3500)', 
    'Kids Cut (₦1500)', 
    'Scalp Treatment (₦2000)',
    'Home Service (₦7000)',
    'Dye Service (₦4000)'
  ];

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Booking confirmed for ${formData.name}!\nService: ${formData.service}\nDate: ${formData.date}`);
    setFormData({ name: '', phone: '', date: '', service: '' });
  };

  return (
    <section className="section booking">
      <div className="container">
        <h2 className="section-title">Book an Appointment</h2>
        <form onSubmit={handleSubmit} className="booking-form">
          <div className="form-group"><label>Name</label><input type="text" name="name" value={formData.name} onChange={handleChange} required /></div>
          <div className="form-group"><label>Phone</label><input type="tel" name="phone" value={formData.phone} onChange={handleChange} required /></div>
          <div className="form-group"><label>Preferred Date</label><input type="date" name="date" value={formData.date} onChange={handleChange} required /></div>
          <div className="form-group"><label>Service</label>
            <select name="service" value={formData.service} onChange={handleChange} required>
              <option value="">Select a service</option>
              {services.map((s, i) => <option key={i} value={s}>{s}</option>)}
            </select>
          </div>
          <button type="submit" className="btn-primary">Confirm Booking</button>
        </form>
      </div>
    </section>
  );
};

export default Booking;