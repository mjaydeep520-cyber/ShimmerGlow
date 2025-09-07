// src/pages/Gallery.js
import React, { useState } from 'react';
import '../components/css/Gallery.css';

const Gallery = () => {
  const [filter, setFilter] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImage, setCurrentImage] = useState(null);

  // Sample gallery data
  const galleryItems = [
    { id: 1, title: 'Golden Pearl Necklace', category: 'necklaces', description: 'Handcrafted pearl necklace with gold plating' },
    { id: 2, title: 'Emerald Kundan Set', category: 'sets', description: 'Traditional kundan jewelry set with emerald stones' },
    { id: 3, title: 'Diamond Stud Earrings', category: 'earrings', description: 'Elegant diamond-studded earrings for daily wear' },
    { id: 4, title: 'Ruby Statement Ring', category: 'rings', description: 'Bold ruby ring with intricate metalwork' },
    { id: 5, title: 'Pearl & Diamond Bracelet', category: 'bracelets', description: 'Delicate bracelet combining pearls and diamonds' },
    { id: 6, title: 'Bridal Maang Tikka', category: 'hair', description: 'Traditional bridal hair accessory with pearls' },
    { id: 7, title: 'Silver Oxidized Bangles', category: 'bracelets', description: 'Set of oxidized silver bangles with tribal patterns' },
    { id: 8, title: 'Gold Plated Hoops', category: 'earrings', description: 'Minimalist gold-plated hoop earrings' },
    { id: 9, title: 'Sapphire Pendant Set', category: 'necklaces', description: 'Royal blue sapphire pendant with matching earrings' },
    { id: 10, title: 'Rose Gold Anklet', category: 'anklets', description: 'Dainty rose gold anklet with tiny charms' },
    { id: 11, title: 'Temple Jewelry Set', category: 'sets', description: 'Traditional South Indian temple jewelry collection' },
    { id: 12, title: 'Diamond Nose Pin', category: 'nose', description: 'Elegant diamond nose pin with gold setting' },
  ];

  // Filter items based on category
  const filteredItems = filter === 'all' 
    ? galleryItems 
    : galleryItems.filter(item => item.category === filter);

  // Open lightbox with selected image
  const openLightbox = (item) => {
    setCurrentImage(item);
    setLightboxOpen(true);
  };

  // Close lightbox
  const closeLightbox = () => {
    setLightboxOpen(false);
  };

  // Navigation in lightbox
  const navigate = (direction) => {
    const currentIndex = filteredItems.findIndex(item => item.id === currentImage.id);
    let newIndex;
    
    if (direction === 'prev') {
      newIndex = currentIndex === 0 ? filteredItems.length - 1 : currentIndex - 1;
    } else {
      newIndex = currentIndex === filteredItems.length - 1 ? 0 : currentIndex + 1;
    }
    
    setCurrentImage(filteredItems[newIndex]);
  };

  return (
    <div className="gallery-page">
      {/* Gallery Header */}
      <div className="gallery-header">
        <div className="header-overlay"></div>
        <div className="header-content">
          <h1>Our Collection</h1>
          <p>Discover Exquisite Handcrafted Jewelry</p>
        </div>
      </div>

      {/* Gallery Content */}
      <div className="gallery-container">
        {/* Category Filters */}
        <div className="category-filters">
          <button 
            className={filter === 'all' ? 'active' : ''} 
            onClick={() => setFilter('all')}
          >
            All Collections
          </button>
          <button 
            className={filter === 'necklaces' ? 'active' : ''} 
            onClick={() => setFilter('necklaces')}
          >
            Necklaces
          </button>
          <button 
            className={filter === 'earrings' ? 'active' : ''} 
            onClick={() => setFilter('earrings')}
          >
            Earrings
          </button>
          <button 
            className={filter === 'bracelets' ? 'active' : ''} 
            onClick={() => setFilter('bracelets')}
          >
            Bracelets
          </button>
          <button 
            className={filter === 'rings' ? 'active' : ''} 
            onClick={() => setFilter('rings')}
          >
            Rings
          </button>
          <button 
            className={filter === 'sets' ? 'active' : ''} 
            onClick={() => setFilter('sets')}
          >
            Sets
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="gallery-grid">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className="gallery-item"
              onClick={() => openLightbox(item)}
            >
              <div className="item-image">
                {/* In a real app, you'd use your actual image URLs */}
                <div className={`placeholder-image ${item.category}`}></div>
                <div className="item-overlay">
                  <span>View Details</span>
                </div>
              </div>
              <div className="item-info">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && (
        <div className="lightbox" onClick={closeLightbox}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-btn" onClick={closeLightbox}>
              &times;
            </button>
            
            <div className="lightbox-image">
              {/* In a real app, you'd use your actual image URLs */}
              <div className={`placeholder-image ${currentImage.category}`}></div>
            </div>
            
            <div className="lightbox-info">
              <h2>{currentImage.title}</h2>
              <p>{currentImage.description}</p>
              <div className="lightbox-actions">
                <button className="btn">Add to Cart</button>
                <button className="btn outline">View Similar</button>
              </div>
            </div>
            
            <button className="nav-btn prev" onClick={(e) => { e.stopPropagation(); navigate('prev'); }}>
              &lt;
            </button>
            <button className="nav-btn next" onClick={(e) => { e.stopPropagation(); navigate('next'); }}>
              &gt;
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Gallery;