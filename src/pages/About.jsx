// src/pages/About.js
import React from 'react';

import '../components/css/About.css';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1>About Us</h1>
          <p>ShimmerGlow Jewels - Where Tradition Meets Elegance</p>
        </div>
      </section>

      {/* Introduction Section */}
      <section className="intro-section">
        <div className="container">
          <div className="intro-content">
            <h2>Welcome to ShimmerGlow Jewels</h2>
            <p>
              Based in the vibrant city of Ahmedabad, India, we specialize in crafting exquisite imitation jewelry
              that reflects timeless beauty, contemporary style, and cultural richness. Every piece in our collection
              is thoughtfully designed and meticulously made to offer the charm of real jewelry—without the high cost.
            </p>
          </div>
          <div className="intro-image">
            <div className="jewelry-grid">
              <div className="grid-item item1"></div>
              <div className="grid-item item2"></div>
              <div className="grid-item item3"></div>
              <div className="grid-item item4"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="who-we-are">
        <div className="container">
          <div className="section-headerA">
            <h2>Who We Are</h2>
            <div className="divider"></div>
          </div>
          <div className="content">
            <p>
              We are a passionate team of artisans and designers with years of experience in the imitation jewelry industry.
              Our mission is to make elegant, affordable jewelry accessible to every woman around the world.
              Whether you're dressing up for a wedding, festival, party, or simply want to add a sparkle to your everyday
              outfit, ShimmerGlow Jewels has something perfect for you.
            </p>
          </div>
        </div>
      </section>

      {/* What Makes Us Unique */}
      <section className="unique-section">
        <div className="container">
          <div className="section-headerA">
            <h2>What Makes Us Unique</h2>
            <div className="divider"></div>
          </div>
          <div className="unique-features">
            <div className="feature">
              <div className="icon">💍</div>
              <h3>Authentic Indian Craftsmanship</h3>
              <p>Every item is handcrafted using traditional techniques combined with modern design trends.</p>
            </div>
            <div className="feature">
              <div className="icon">💎</div>
              <h3>Affordable Luxury</h3>
              <p>Get the look of gold, diamonds, and kundan without the expensive price tag.</p>
            </div>
            <div className="feature">
              <div className="icon">✨</div>
              <h3>Trend-Driven Collections</h3>
              <p>We keep our designs fresh and stylish—ideal for modern tastes and global buyers.</p>
            </div>
            <div className="feature">
              <div className="icon">🌱</div>
              <h3>Ethical & Quality Focused</h3>
              <p>We use skin-safe materials and focus on durability, so you can wear your favorites again and again.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Vision */}
      <section className="vision-section">
        <div className="container">
          <div className="vision-content">
            <div className="vision-text">
              <div className="section-headerA">
                <h2>Our Vision</h2>
                <div className="divider"></div>
              </div>
              <p>
                To be recognized as one of India's most trusted names in imitation jewelry,
                delivering beauty and value to customers worldwide.
              </p>
            </div>
            <div className="vision-image"></div>
          </div>
        </div>
      </section>

      {/* Global Export */}
      <section className="export-section">
        <div className="container">
          <div className="section-headerA">
            <h2>We Export Globally</h2>
            <div className="divider"></div>
          </div>
          <div className="export-content">
            <p>
              We are proud to export our products internationally and cater to B2B and wholesale buyers
              looking for high-quality, customizable imitation jewelry collections. From retailers and
              boutiques to event planners and bridal stylists—we're your trusted partner for bulk orders
              and long-term collaboration.
            </p>
            <div className="world-map">
              <div className="map-point india"></div>
              <div className="map-point usa"></div>
              <div className="map-point uk"></div>
              <div className="map-point uae"></div>
              <div className="map-point australia"></div>
              <div className="map-point canada"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Ahmedabad Location */}
      <section className="location-section">
        <div className="container">
          <div className="location-content">
            <div className="location-map">
              <div className="map-marker">
                <div className="marker-pin"></div>
                <div className="marker-label">Ahmedabad</div>
              </div>
            </div>
            <div className="location-text">
              <div className="section-headerA">
                <h2>Located in Ahmedabad</h2>
                <div className="divider"></div>
              </div>
              <p>
                Our studio and manufacturing unit is based in Ahmedabad, a city known for its rich heritage
                and creativity. With easy access to local markets and global shipping routes, we deliver fast
                and reliable service no matter where you are in the world.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="contact-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Let's Connect</h2>
            <p>
              Want to collaborate or order in bulk? Looking for custom designs or have questions about our catalog?
            </p>
            <p className="cta-highlight">
              Contact us anytime—we're excited to work with you and help your business shine.
            </p>
            <div className="cta-buttons">
              <a href="/contact" className="btn primary">Contact Us</a>
              <a href="tel:+1234567890" className="btn secondary">
                <span className="icon">📞</span> Call Now
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;