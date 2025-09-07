import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../components/css/Home.css'

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [topPicksSlide, setTopPicksSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const navigate = useNavigate();

  // Hero carousel auto-scroll
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isPaused) {
        setCurrentSlide(prev => (prev + 1) % 3);
      }
    }, 5000);
    return () => clearInterval(timer);
  }, [isPaused]);

  // Top picks carousel auto-scroll
  useEffect(() => {
    const timer = setInterval(() => {
      if (!isPaused) {
        setTopPicksSlide(prev => (prev + 1) % 4);
      }
    }, 4000);
    return () => clearInterval(timer);
  }, [isPaused]);

  // Hero images
  const heroImages = [
    "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1800&q=80",
    "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1800&q=80",
    "https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1800&q=80"
  ];

  // Top picks products
  const topPicks = [
    {
      id: 1,
      name: "Elegant Pearl Necklace",
      price: "₹2,499",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&crop=center"
    },
    {
      id: 2,
      name: "Golden Drop Earrings",
      price: "₹1,899",
      image: "https://images.unsplash.com/photo-1606760227091-3dd870d97f1d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&crop=center"
    },
    {
      id: 3,
      name: "Silver Chain Bracelet",
      price: "₹1,599",
      image: "https://images.unsplash.com/photo-1611652022419-a9419f74343d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&crop=center"
    },
    {
      id: 4,
      name: "Crystal Statement Ring",
      price: "₹999",
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&crop=center"
    },
    {
      id: 5,
      name: "Rose Gold Pendant",
      price: "₹1,299",
      image: "https://images.unsplash.com/photo-1596703264022-56c6a5e6b7d3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&crop=center"
    },
    {
      id: 6,
      name: "Diamond Stud Earrings",
      price: "₹3,499",
      image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&h=600&crop=center"
    }
  ];

  return (
    <div className="jewelry-homepage"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}>

      {/* Hero Carousel Section */}
      <section className="hero-carousel">
        <div className="carousel-container">
          <div
            className="carousel-track"
            style={{ transform: `translateX(-${currentSlide * 100}%)` }}
          >
            {heroImages.map((image, index) => (
              <div className="carousel-slide" key={index}>
                <img
                  src={image}
                  alt={`Jewelry Collection ${index + 1}`}
                  className="hero-image"
                />
                <div className="hero-overlay"></div>
                <div className="hero-content">
                  <h1 className="hero-title">FIND YOUR SPARK</h1>
                  <p className="hero-subtitle">Explore our unique imitation jewelry collection.</p>
                  <button className="hero-cta" onClick={() => navigate('/Gallery')}>
                    Shop Now
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Carousel Indicators */}
          <div className="carousel-indicators">
            {heroImages.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentSlide ? 'active' : ''}`}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Top Picks Section with Carousel */}
      <section className="top-picks-section">
        <div className="section-container">
          <div className="section-header">
            <h2 className="section-title">TOP PICKS</h2>
            <button className="view-all-btn" onClick={() => navigate('/Gallery')}>View All</button>
          </div>

          {/* Top Picks Carousel */}
          <div className="top-picks-carousel">
            <div className="carousel-container">
              <div
                className="carousel-track"
                style={{ transform: `translateX(-${topPicksSlide * 100}%)` }}
              >
                {[0, 1, 2, 3].map((slideIndex) => (
                  <div className="carousel-slide" key={slideIndex}>
                    <div className="product-grid">
                      {topPicks.slice(slideIndex * 3, slideIndex * 3 + 3).map(product => (
                        <div className="product-card" key={product.id}>
                          <div className="product-image">
                            <img
                              src={product.image}
                              alt={product.name}
                            />
                            <button
                              className="quick-view-btn"
                              onClick={() => navigate(`/product/${product.id}`)}
                            >
                              Quick View
                            </button>
                          </div>
                          <div className="product-info">
                            <h3>{product.name}</h3>
                            <p className="product-price">{product.price}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Top Picks Indicators */}
          <div className="carousel-indicators top-picks-indicators">
            {[0, 1, 2, 3].map((index) => (
              <button
                key={index}
                className={`indicator ${index === topPicksSlide ? 'active' : ''}`}
                onClick={() => setTopPicksSlide(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="promo-banner">
        <div className="promo-content">
          <div className="promo-text">
            <h3>Enjoy Free Delivery Nationwide!</h3>
            <p className="promo-subtitle">Limited Time Offer</p>
          </div>
          <button className="promo-cta" onClick={() => navigate('/Gallery')}>Shop Now</button>
        </div>
      </section>

      {/* Our Journey Section */}
      <section className="journey-section">
        <div className="section-container">
          <div className="journey-content">
            <div className="journey-text">
              <div className="journey-badge">
                <div className="badge-icon">🚚</div>
                <span>Free Shipping</span>
              </div>
              <h2 className="journey-title">Our Journey</h2>
              <p className="journey-description">
                ShimmerGlow Jewels crafts exquisite imitation jewelry, blending tradition and modern aesthetics,
                ensuring everyone can adorn themselves with elegance, backed by swift dispatch and affordable prices.
              </p>
              <button className="journey-cta" onClick={() => navigate('/about')}>
                Learn More
              </button>
            </div>
            <div className="journey-images">
              <div className="image-stack">
                <img
                  src="https://images.unsplash.com/photo-1588449668365-d15e397f6787?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=900&q=80"
                  alt="Jewelry Making Process"
                  className="journey-image main-image"
                />
                <img
                  src="https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80"
                  alt="Finished Jewelry"
                  className="journey-image overlay-image"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter-section">
        <div className="newsletter-content">
          <h3>Join Our Community</h3>
          <p>Subscribe to receive exclusive offers and updates</p>
          <form className="newsletter-form">
            <input type="email" placeholder="Your email address" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </section>
    </div>
  );
}