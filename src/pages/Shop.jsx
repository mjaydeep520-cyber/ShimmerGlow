// src/pages/Shop.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import '../components/css/Shop.css';

const Shop = () => {
    // Mock product data with image sources
    const products = [
        {
            id: 1,
            name: "Golden Pearl Necklace",
            price: 45.99,
            rating: 4.8,
            reviews: 142,
            description: "Handcrafted pearl necklace with gold plating",
            category: "necklaces",
            featured: true,
            imageSrc: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcTeF6URkw8RZyGpd28QCzWFq67iUII3pIzidxerxbSb8z3eGsNvtpCIbdnDvPVvyqQKZu3DuL2l0nInetW77qRgU9aYvIEI-hesOecosqUM"
        },
        {
            id: 2,
            name: "Emerald Kundan Set",
            price: 89.99,
            rating: 4.9,
            reviews: 98,
            description: "Kundan set with emerald stones",
            category: "sets",
            featured: true,
            imageSrc: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRqdGiBuxk98IFaKS8xPlY5wg4nNw350wS0I8eXkoUBWj9yqsimzLw6TdPI0YLGg2X1Fvo8k_0YM1rTSHHoQu5QiK9--zaGS5LMgNhvN-uGTiWP6Agax-e58w"
        },
        {
            id: 3,
            name: "Diamond Stud Earrings",
            price: 32.50,
            rating: 4.7,
            reviews: 210,
            description: "Elegant diamond-studded earrings",
            category: "earrings",
            featured: false,
            imageSrc: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcRFF4EP_Ctg4zf7fTwD1TX-O2R-cVKANUTylm67SEFUx2vuBGFC9xhdynLdkDT_d8BJrhgvQGNWi86UaN-UHVHhL0bZ_mkV-tk8zuE7lltqouA03AucaORXnEoR"
        },
        {
            id: 4,
            name: "Traditional Necklace with Gems",
            price: 39.99,
            rating: 4.6,
            reviews: 87,
            description: "Necklace set complementing traditional wear",
            category: "necklaces",
            featured: true,
            imageSrc: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRMje4ATlzy5tiiUA_Xmbel__2kkk3wS-dsfMUerE5qfGGIr5cbj0nuy6NojYdYfL9ril27vC2RDkwmrJhvoXEZ1fzgDAmSRw7you4yWzOXQ0jIxlvR4u2oNA"
        },
        {
            id: 5,
            name: "Fine Gold-Plated Necklace",
            price: 52.75,
            rating: 4.9,
            reviews: 64,
            description: "Delicate gold plated necklace for elegance",
            category: "necklaces",
            featured: false,
            imageSrc: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTgX9ohvDUH26u8ivv30OBjWIDgzPMbhLWMVk04u82f-xBAzY8zwcChbL6uEdCdHwg6jb8Q-UMGtkKE77V1YvX0Q7et4GGrWZ1Xx2OBxqsyAbHCfO-ajJJO"
        },
        {
            id: 6,
            name: "Royal Pearl Earrings",
            price: 67.99,
            rating: 5.0,
            reviews: 45,
            description: "Pearl earrings with royal finish",
            category: "earrings",
            featured: true,
            imageSrc: "https://www.siyasilver.in/wp-content/uploads/2025/06/1000333361-scaled.jpg"
        },
        {
            id: 7,
            name: "Elegant Indian Set",
            price: 28.99,
            rating: 4.5,
            reviews: 120,
            description: "Traditional set with bangles & necklace",
            category: "sets",
            featured: false,
            imageSrc: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRKScbK4FP8ub_VPzhbP2nphMm-_i2WNGeOPQvIj-zOTpzfxTfuI9rm36FB9W1SieGUp_zIooJgoOrc3WD9uUTKtTFIUo0QlVCRLStt4Yg"
        },
        {
            id: 8,
            name: "Oxidized Silver Bangles",
            price: 24.99,
            rating: 4.3,
            reviews: 95,
            description: "Oxidized silver bangles with tribal patterns",
            category: "bracelets",
            featured: false,
            imageSrc: "https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcQ51ibhmQkvpSAGmK0qvOCjnKhfcpNFGhmhwUDIIeBkKtCCvQxBCj6bNwNLYe-fRSRsnA0HFmfjZrQcetHAS8FAFyoZKLhqL7EcjkJADTsAKNRydL_4WYIq"
        },
        {
            id: 9,
            name: "Ruby Statement Ring",
            price: 78.50,
            rating: 4.8,
            reviews: 76,
            description: "Bold ruby ring with intricate metalwork",
            category: "rings",
            featured: true,
            imageSrc: "https://gemsetlove.com/cdn/shop/products/r8071-belle-epoque-ruby-dinner-ring-1_800x.jpg?v=1679005890"
        },
        {
            id: 10,
            name: "Temple Jewelry Set",
            price: 95.99,
            rating: 4.9,
            reviews: 53,
            description: "South Indian temple motifs set",
            category: "sets",
            featured: true,
            imageSrc: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSK8B7Rvfp_EFg8GEXnZ8H7JnW7SpmNdOcOaBSG5CwmBzvE1QHxPJgY1AT_9l1uCoqph5k1Wf9d_cuwyN-BcFpb76IRX8ybQQ-pocwkK4BG-P_L-xM70r4ukw"
        },
        {
            id: 11,
            name: "Rose Gold Anklet",
            price: 22.99,
            rating: 4.4,
            reviews: 68,
            description: "Rose gold anklet with delicate charms",
            category: "anklets",
            featured: false,
            imageSrc: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcR2zfAYPSbonIixGUrbiOUytZqiAgmOIOiiN6P5GmWW13KXcxMCJwGzAVuoIvlJB-Kk4HKkOBC5kINecWAER6tKB66NTjboBUxwPtezBxqk03_QKzy5yVAn"
        },
        {
            id: 12,
            name: "Sapphire Pendant Set",
            price: 52.50,
            rating: 4.7,
            reviews: 89,
            description: "Synthetic sapphire pendant with earrings",
            category: "sets",
            featured: false,
            imageSrc: "https://www.mysticflavia.com/cdn/shop/products/Sapphire_Blue_Dew-Drop_Silver-Necklace_Set_1_720x.webp?v=1659630936"
        }
    ];

    // State variables
    const [filteredProducts, setFilteredProducts] = useState(products);
    const [sortOption, setSortOption] = useState('featured');
    const [priceRange, setPriceRange] = useState([0, 100]);
    const [selectedCategories, setSelectedCategories] = useState([]);
    const [cartItems, setCartItems] = useState([]);
    const [showCartNotification, setShowCartNotification] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [productsPerPage] = useState(9);
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [quantity, setQuantity] = useState(1);

    // Filter and sort products
    useEffect(() => {
        let result = [...products];

        // Apply category filter
        if (selectedCategories.length > 0) {
            result = result.filter(product => selectedCategories.includes(product.category));
        }

        // Apply price filter
        result = result.filter(product =>
            product.price >= priceRange[0] && product.price <= priceRange[1]
        );

        // Apply sorting
        switch (sortOption) {
            case 'price-low':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-high':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                result.sort((a, b) => b.rating - a.rating);
                break;
            case 'newest':
                // Since we don't have dates, we'll sort by ID
                result.sort((a, b) => b.id - a.id);
                break;
            default:
                // Featured (default)
                result.sort((a, b) => b.featured - a.featured);
        }

        setFilteredProducts(result);
        setCurrentPage(1); // Reset to first page when filters change
    }, [sortOption, priceRange, selectedCategories]);

    // Add to cart function
    const addToCart = (product) => {
        const existingItem = cartItems.find(item => item.id === product.id);

        if (existingItem) {
            setCartItems(cartItems.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + quantity }
                    : item
            ));
        } else {
            setCartItems([...cartItems, { ...product, quantity }]);
        }

        setShowCartNotification(true);
        setQuantity(1);

        // Hide notification after 3 seconds
        setTimeout(() => {
            setShowCartNotification(false);
        }, 3000);
    };

    // Handle category selection
    const toggleCategory = (category) => {
        if (selectedCategories.includes(category)) {
            setSelectedCategories(selectedCategories.filter(cat => cat !== category));
        } else {
            setSelectedCategories([...selectedCategories, category]);
        }
    };

    // Handle price range change
    const handlePriceChange = (e, index) => {
        const newRange = [...priceRange];
        newRange[index] = parseInt(e.target.value);
        setPriceRange(newRange);
    };

    // Pagination logic
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
    const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

    // Open quick view
    const openQuickView = (product) => {
        setSelectedProduct(product);
        setQuantity(1);
    };

    // Close quick view
    const closeQuickView = () => {
        setSelectedProduct(null);
    };

    // Get unique categories
    const categories = [...new Set(products.map(product => product.category))];

    return (
        <div className="shop-page">
            {/* Hero Section */}
            <div className="shop-hero">
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <h1>Exquisite Necklace Collection</h1>
                    <p>Discover handcrafted pieces that complement your elegance</p>
                </div>
            </div>

            {/* Shop Content */}
            <div className="shop-container">
                {/* Mobile Filters Button */}
                <button
                    className="mobile-filters-btn"
                    onClick={() => setMobileFiltersOpen(true)}
                >
                    Filter & Sort
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z" />
                    </svg>
                </button>

                {/* Filters Sidebar */}
                <div className={`filters-sidebar ${mobileFiltersOpen ? 'open' : ''}`}>
                    <div className="sidebar-header">
                        <h3>Filters</h3>
                        <button
                            className="close-filters"
                            onClick={() => setMobileFiltersOpen(false)}
                        >
                            &times;
                        </button>
                    </div>

                    {/* Categories Filter */}
                    <div className="filter-section">
                        <h4>Categories</h4>
                        <div className="category-filters">
                            {categories.map(category => (
                                <button
                                    key={category}
                                    className={`category-btn ${selectedCategories.includes(category) ? 'active' : ''}`}
                                    onClick={() => toggleCategory(category)}
                                >
                                    {category.charAt(0).toUpperCase() + category.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Price Filter */}
                    <div className="filter-section">
                        <h4>Price Range</h4>
                        <div className="price-range">
                            <div className="range-inputs">
                                <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={priceRange[0]}
                                    onChange={(e) => handlePriceChange(e, 0)}
                                />
                                <span>-</span>
                                <input
                                    type="number"
                                    min="0"
                                    max="100"
                                    value={priceRange[1]}
                                    onChange={(e) => handlePriceChange(e, 1)}
                                />
                            </div>
                            <input
                                type="range"
                                min="0"
                                max="100"
                                value={priceRange[0]}
                                onChange={(e) => handlePriceChange(e, 0)}
                                className="range-slider"
                            />
                            <input
                                type="range"
                                min="0"
                                max="100"
                                value={priceRange[1]}
                                onChange={(e) => handlePriceChange(e, 1)}
                                className="range-slider"
                            />
                            <div className="price-labels">
                                <span>$0</span>
                                <span>$100</span>
                            </div>
                        </div>
                    </div>

                    {/* Material Filter */}
                    <div className="filter-section">
                        <h4>Material</h4>
                        <div className="checkbox-group">
                            <label className="checkbox-label">
                                <input type="checkbox" />
                                <span className="checkmark"></span>
                                Gold-plated
                            </label>
                            <label className="checkbox-label">
                                <input type="checkbox" />
                                <span className="checkmark"></span>
                                Silver
                            </label>
                            <label className="checkbox-label">
                                <input type="checkbox" />
                                <span className="checkmark"></span>
                                Brass
                            </label>
                            <label className="checkbox-label">
                                <input type="checkbox" />
                                <span className="checkmark"></span>
                                Oxidized
                            </label>
                        </div>
                    </div>

                    {/* Rating Filter */}
                    <div className="filter-section">
                        <h4>Customer Rating</h4>
                        <div className="rating-filters">
                            {[4, 3, 2].map(rating => (
                                <button key={rating} className="rating-btn">
                                    {rating}+
                                    <div className="stars">
                                        {[...Array(5)].map((_, i) => (
                                            <svg
                                                key={i}
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill={i < rating ? "#795F26" : "#ddd"}
                                            >
                                                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                            </svg>
                                        ))}
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        className="apply-filters-btn"
                        onClick={() => setMobileFiltersOpen(false)}
                    >
                        Apply Filters
                    </button>
                </div>

                {/* Main Shop Content */}
                <div className="shop-main">
                    {/* Sorting and Results Info */}
                    <div className="shop-header">
                        <div className="results-info">
                            Showing {filteredProducts.length} of {products.length} products
                        </div>
                        <div className="sorting-options">
                            <label>Sort by:</label>
                            <select
                                value={sortOption}
                                onChange={(e) => setSortOption(e.target.value)}
                            >
                                <option value="featured">Featured</option>
                                <option value="price-low">Price: Low to High</option>
                                <option value="price-high">Price: High to Low</option>
                                <option value="rating">Top Rated</option>
                                <option value="newest">Newest</option>
                            </select>
                        </div>
                    </div>

                    {/* Products Grid */}
                    <div className="products-grid">
                        {currentProducts.map(product => (
                            <div className="product-card" key={product.id}>
                                <div className="product-image">
                                    <img
                                        src={product.imageSrc}
                                        alt={product.name}
                                        className="product-img"
                                    />
                                    <div className="product-actions">
                                        <button
                                            className="quick-view-btn"
                                            onClick={() => openQuickView(product)}
                                        >
                                            Quick View
                                        </button>
                                        <button
                                            className="add-to-cart-btn"
                                            onClick={() => addToCart(product)}
                                        >
                                            Add to Cart
                                        </button>
                                    </div>
                                    {product.featured && (
                                        <div className="featured-badge">Featured</div>
                                    )}
                                </div>
                                <div className="product-info">
                                    <h3 className="product-name">{product.name}</h3>
                                    <div className="product-rating">
                                        <div className="stars">
                                            {[...Array(5)].map((_, i) => (
                                                <svg
                                                    key={i}
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    viewBox="0 0 24 24"
                                                    fill={i < Math.floor(product.rating) ? "#795F26" : "#ddd"}
                                                >
                                                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                                </svg>
                                            ))}
                                        </div>
                                        <span>({product.reviews})</span>
                                    </div>
                                    <div className="product-price">${product.price.toFixed(2)}</div>
                                    <p className="product-description">{product.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="pagination">
                            <button
                                className={`pagination-btn ${currentPage === 1 ? 'disabled' : ''}`}
                                onClick={() => setCurrentPage(currentPage - 1)}
                                disabled={currentPage === 1}
                            >
                                Previous
                            </button>

                            {[...Array(totalPages)].map((_, i) => (
                                <button
                                    key={i}
                                    className={`pagination-btn ${currentPage === i + 1 ? 'active' : ''}`}
                                    onClick={() => setCurrentPage(i + 1)}
                                >
                                    {i + 1}
                                </button>
                            ))}

                            <button
                                className={`pagination-btn ${currentPage === totalPages ? 'disabled' : ''}`}
                                onClick={() => setCurrentPage(currentPage + 1)}
                                disabled={currentPage === totalPages}
                            >
                                Next
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Quick View Modal */}
            {selectedProduct && (
                <div className="quick-view-modal">
                    <div className="modal-overlay" onClick={closeQuickView}></div>
                    <div className="modal-content">
                        <button className="close-modal" onClick={closeQuickView}>
                            &times;
                        </button>
                        <div className="modal-product">
                            <div className="product-image">
                                <img
                                    src={selectedProduct.imageSrc}
                                    alt={selectedProduct.name}
                                    className="product-img"
                                />
                            </div>
                            <div className="product-details">
                                <h2>{selectedProduct.name}</h2>
                                <div className="product-price">${selectedProduct.price.toFixed(2)}</div>
                                <div className="product-rating">
                                    <div className="stars">
                                        {[...Array(5)].map((_, i) => (
                                            <svg
                                                key={i}
                                                xmlns="http://www.w3.org/2000/svg"
                                                viewBox="0 0 24 24"
                                                fill={i < Math.floor(selectedProduct.rating) ? "#795F26" : "#ddd"}
                                            >
                                                <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                                            </svg>
                                        ))}
                                    </div>
                                    <span>{selectedProduct.rating} ({selectedProduct.reviews} reviews)</span>
                                </div>
                                <p className="product-description">{selectedProduct.description}</p>

                                <div className="product-specs">
                                    <h4>Specifications</h4>
                                    <ul>
                                        <li><strong>Material:</strong> {selectedProduct.material}</li>
                                        {selectedProduct.length && <li><strong>Length:</strong> {selectedProduct.length}</li>}
                                        <li><strong>Category:</strong> {selectedProduct.category}</li>
                                    </ul>
                                </div>

                                <div className="add-to-cart-form">
                                    <div className="quantity-selector">
                                        <button
                                            className="quantity-btn"
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                        >
                                            -
                                        </button>
                                        <span className="quantity">{quantity}</span>
                                        <button
                                            className="quantity-btn"
                                            onClick={() => setQuantity(quantity + 1)}
                                        >
                                            +
                                        </button>
                                    </div>
                                    <button
                                        className="add-to-cart-btn"
                                        onClick={() => {
                                            addToCart(selectedProduct);
                                            closeQuickView();
                                        }}
                                    >
                                        Add to Cart - ${(selectedProduct.price * quantity).toFixed(2)}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Cart Notification */}
            {showCartNotification && (
                <div className="cart-notification">
                    <div className="notification-content">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                        </svg>
                        <span>Item added to your cart!</span>
                        <Link to="/cart" className="view-cart-btn">View Cart</Link>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Shop;