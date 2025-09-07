// src/pages/Contact.js
import React, { useState } from 'react';
import '../components/css/Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [formStatus, setFormStatus] = useState({
    loading: false,
    error: false,
    success: false
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ loading: true, error: false, success: false });

    try {
      const response = await fetch('https://bj08q60v-5000.inc1.devtunnels.ms/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Failed to submit form');
      }

      setFormStatus({ loading: false, error: false, success: true });
      setFormData({ name: '', email: '', subject: '', message: '' });

      // Hide success message after 5s
      setTimeout(() => {
        setFormStatus(prev => ({ ...prev, success: false }));
      }, 5000);
    } catch (error) {
      console.error('Error:', error);
      setFormStatus({ loading: false, error: true, success: false });
    }
  };


  return (
    <div className="contact-page">
      {/* Contact Hero Section */}
      <section className="contact-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>Get In Touch</h1>
          <p>We'd love to hear from you! Reach out for collaborations, inquiries, or just to say hello.</p>
        </div>
      </section>

      {/* Contact Content */}
      <div className="contact-container">


        <div className="contact-form-section">
          <div className="form-header">
            <h2>Send Us a Message</h2>
            <p>Have questions about our jewelry? Want to place a bulk order? We're here to help!</p>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Your Name</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Enter your full name"
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Your Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="Enter your email address"
              />
            </div>

            <div className="form-group">
              <label htmlFor="subject">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                required
                placeholder="What is this regarding?"
              />
            </div>

            <div className="form-group">
              <label htmlFor="message">Your Message</label>
              <textarea
                id="message"
                name="message"
                rows="6"
                value={formData.message}
                onChange={handleChange}
                required
                placeholder="Tell us how we can help..."
              ></textarea>
            </div>

            <button type="submit" className="submit-btn" disabled={formStatus.loading}>
              {formStatus.loading ? 'Sending...' : 'Send Message'}
            </button>

            {formStatus.error && (
              <div className="form-message error">
                There was an error sending your message. Please try again.
              </div>
            )}

            {formStatus.success && (
              <div className="form-message success">
                Your message has been sent successfully! We'll get back to you soon.
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Map Section */}
      <div className="map-section">
        <div className="map-container">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117763.48455113673!2d72.4161303!3d22.9988311!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e844f0e9d0a2d%3A0x9a6a4d8f1b4b1d1!2sAhmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1659871234567!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="ShimmerGlow Jewels Location"
          ></iframe>
        </div>
      </div>
    </div>

  );
};

export default Contact;