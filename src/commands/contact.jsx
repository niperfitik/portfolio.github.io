import React from 'react';

const Contact = () => (
  <div className="contact-list fade-in-up">
    <p>Get in touch:</p>
    <div className="contact-links">
      <a href="mailto:hello@example.com" className="contact-link">📧 Email</a>
      <a href="https://github.com/user" target="_blank" rel="noopener noreferrer" className="contact-link">🐙 GitHub</a>
      <a href="https://linkedin.com/in/user" target="_blank" rel="noopener noreferrer" className="contact-link">💼 LinkedIn</a>
      <a href="https://twitter.com/user" target="_blank" rel="noopener noreferrer" className="contact-link">🐦 Twitter</a>
    </div>
  </div>
);

export default () => <Contact />;