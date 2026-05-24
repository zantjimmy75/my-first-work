import React from 'react';

const Footer = () => (
  <footer className="footer">
    <div className="container footer-content">
      <div><h3>KLINCUTZ.</h3><p>23 Yandoka Street, Second Floor<br />Bauchi State, BH 68001</p></div>
      <div><h3>Hours</h3><p>Mon–Fri: 9AM – 8PM<br />Sat: 10AM – 6PM<br />Sun: Closed</p></div>
      <div><h3>Contact</h3><p>hello@klincutz.com<br />(+234) 906-421-7171</p></div>
    </div>
    <div className="footer-bottom">© {new Date().getFullYear()} KLINCUTZ. All rights reserved.</div>
  </footer>
);

export default Footer;