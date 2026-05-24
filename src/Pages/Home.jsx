import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => (
  <section className="hero">
    <div className="container hero-content">
      <h2>Precision Cuts. Timeless Style.</h2>
      <p>Experience the art of grooming in a space designed for clarity, craftsmanship, and confidence.</p>
      <Link to="/booking" className="btn-primary">Book Now</Link>
    </div>
  </section>
);

export default Home;