import React from 'react';

export default function ProductGrid() {
  const products = [
    {
      id: 1,
      name: "Micro-Fiber Luxurious Soft & Absorbent Towel ...",
      originalPrice: 1799,
      salePrice: 599,
      image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?w=500&h=400&fit=crop",
      badge: "Must Have😍",
      soldOut: true
    },
    {
      id: 2,
      name: "Cute Sheep Glass Water Bottle",
      originalPrice: 2399,
      salePrice: 999,
      image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=500&h=400&fit=crop",
      badge: "Best Seller🏆",
      discount: "58% OFF"
    },
    {
      id: 3,
      name: "Elegant Multi-Dome Glass Snack Tray with Woode...",
      originalPrice: 4999,
      salePrice: 2499,
      image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=500&h=400&fit=crop",
      badge: "New Launch🔥",
      discount: "50% OFF"
    },
    {
      id: 4,
      name: "Plastic Balcony Vegetable Planting Garden Bed wi...",
      originalPrice: 5999,
      salePrice: 2999,
      image: "https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?w=500&h=400&fit=crop",
      badge: "New Launch🔥",
      discount: "50% OFF"
    },
    {
      id: 5,
      name: "Nature Shield Bamboo Basket",
      originalPrice: 1999,
      salePrice: 699,
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop",
      badge: "Best Seller🏆",
      discount: "65% OFF"
    }
  ];

  const categories = [
    { name: "Best Sellers", active: true },
    { name: "Kitchen Chopping Boards", active: false },
    { name: "Cloth Drying Stands", active: false },
    { name: "Trash Cans", active: false }
  ];

  return (
    <>
      <style>{`
        .product-grid-container {
          min-height: 100vh;
          background: #f9fafb;
          padding: 2rem 0;
        }
        .container {
          max-width: 80rem;
          margin: 0 auto;
          padding: 0 1rem;
        }
        .banner-section {
          margin-bottom: 3rem;
        }
        .banner-container {
          position: relative;
          width: 100%;
          height: 400px;
          border-radius: 1rem;
          overflow: hidden;
        }
        .banner-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .banner-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(45deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 100%);
          display: flex;
          align-items: center;
          padding: 3rem;
        }
        .banner-content {
          max-width: 50%;
          color: white;
        }
        .banner-title {
          font-size: 3rem;
          font-weight: bold;
          margin-bottom: 1rem;
          line-height: 1.1;
        }
        .banner-subtitle {
          font-size: 1.25rem;
          margin-bottom: 2rem;
          opacity: 0.9;
        }
        .banner-button {
          background: #f59e0b;
          color: white;
          padding: 0.75rem 2rem;
          border: none;
          border-radius: 0.5rem;
          font-weight: 600;
          font-size: 1rem;
          cursor: pointer;
          transition: all 0.2s ease-in-out;
        }
        .banner-button:hover {
          background: #d97706;
          transform: translateY(-2px);
        }
        .categories-section {
          margin-bottom: 2rem;
        }
        .section-title {
          font-size: 1.5rem;
          font-weight: 600;
          text-align: center;
          margin-bottom: 1.5rem;
          color: #1f2937;
        }
        .categories-flex {
          display: flex;
          justify-content: center;
          gap: 0.75rem;
          flex-wrap: wrap;
        }
        .category-btn {
          padding: 0.75rem 1.5rem;
          border-radius: 9999px;
          font-weight: 500;
          transition: all 0.2s ease-in-out;
          border: none;
          cursor: pointer;
          font-size: 0.875rem;
        }
        .category-btn.active {
          background: #78350f;
          color: white;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }
        .category-btn:not(.active) {
          background: #e5e7eb;
          color: #374151;
        }
        .category-btn:not(.active):hover {
          background: #d1d5db;
        }
        .products-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 1rem;
        }
        @media (min-width: 640px) {
          .products-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .products-grid {
            grid-template-columns: repeat(5, 1fr);
          }
        }
        .product-card {
          background: white;
          border-radius: 0.5rem;
          overflow: hidden;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
          transition: box-shadow 0.3s ease-in-out;
          cursor: pointer;
        }
        .product-card:hover {
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
        .product-image-container {
          position: relative;
          aspect-ratio: 1 / 1;
          background: #f3f4f6;
        }
        .product-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .product-badge {
          position: absolute;
          top: 0.5rem;
          left: 0.5rem;
          background: white;
          padding: 0.25rem 0.75rem;
          border-radius: 9999px;
          font-size: 0.75rem;
          font-weight: 500;
          box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
        }
        .status-badge {
          position: absolute;
          bottom: 0.5rem;
          left: 0.5rem;
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 0.25rem;
          font-size: 0.75rem;
          font-weight: 600;
        }
        .status-sold-out {
          background: #1f2937;
        }
        .status-discount {
          background: #78350f;
        }
        .product-details {
          padding: 1rem;
        }
        .product-name {
          font-size: 0.875rem;
          font-weight: 500;
          color: #1f2937;
          margin-bottom: 0.5rem;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          height: 2.5rem;
        }
        .price-container {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 0.75rem;
        }
        .sale-price {
          font-size: 1.125rem;
          font-weight: bold;
          color: #111827;
        }
        .original-price {
          font-size: 0.875rem;
          color: #6b7280;
          text-decoration: line-through;
        }
        .add-to-cart-btn {
          width: 100%;
          padding: 0.625rem;
          border-radius: 0.5rem;
          font-weight: 500;
          border: none;
          cursor: pointer;
          transition: background-color 0.2s ease-in-out;
          font-size: 0.875rem;
        }
        .add-to-cart-btn:not(:disabled) {
          background: #fef3c7;
          color: #78350f;
        }
        .add-to-cart-btn:not(:disabled):hover {
          background: #fde68a;
        }
        .add-to-cart-btn:disabled {
          background: #d1d5db;
          color: #6b7280;
          cursor: not-allowed;
        }
        .view-more-container {
          display: flex;
          justify-content: center;
          margin-top: 2rem;
        }
        .view-more-btn {
          padding: 0.75rem 2rem;
          border: 2px solid #d1d5db;
          border-radius: 9999px;
          font-weight: 500;
          color: #374151;
          background: transparent;
          cursor: pointer;
          transition: all 0.2s ease-in-out;
          font-size: 0.875rem;
        }
        .view-more-btn:hover {
          border-color: #78350f;
          color: #78350f;
        }
        @media (max-width: 768px) {
          .banner-container {
            height: 300px;
          }
          .banner-title {
            font-size: 2rem;
          }
          .banner-subtitle {
            font-size: 1rem;
          }
          .banner-content {
            max-width: 70%;
          }
        }
        @media (max-width: 640px) {
          .banner-container {
            height: 250px;
          }
          .banner-title {
            font-size: 1.5rem;
          }
          .banner-content {
            max-width: 100%;
            padding: 1.5rem;
          }
        }
      `}</style>

      <div className="product-grid-container">
        <div className="container">
          {/* Banner Section */}
          <div className="banner-section">
            <div className="banner-container">
              <img 
                src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80"
                alt="Home Essentials Banner"
                className="banner-image"
              />
              <div className="banner-overlay">
                <div className="banner-content">
                  <h1 className="banner-title">
                    Premium Home Essentials
                  </h1>
                  <p className="banner-subtitle">
                    Discover quality products that transform your living space
                  </p>
                  <button className="banner-button">
                    Shop Collection
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Categories Section */}
          <div className="categories-section">
            <h2 className="section-title">Our Top Categories</h2>
            <div className="categories-flex">
              {categories.map((category, index) => (
                <button
                  key={index}
                  className={`category-btn ${category.active ? 'active' : ''}`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="products-grid">
            {products.map((product) => (
              <div
                key={product.id}
                className="product-card"
              >
                {/* Product Image */}
                <div className="product-image-container">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                  />
                  
                  {/* Badge */}
                  <div className="product-badge">
                    {product.badge}
                  </div>

                  {/* Discount or Sold Out Badge */}
                  {product.soldOut ? (
                    <div className="status-badge status-sold-out">
                      Sold out
                    </div>
                  ) : product.discount ? (
                    <div className="status-badge status-discount">
                      {product.discount}
                    </div>
                  ) : null}
                </div>

                {/* Product Details */}
                <div className="product-details">
                  <h3 className="product-name">
                    {product.name}
                  </h3>
                  
                  <div className="price-container">
                    <span className="sale-price">
                      ₹ {product.salePrice.toLocaleString()}
                    </span>
                    <span className="original-price">
                      ₹ {product.originalPrice.toLocaleString()}
                    </span>
                  </div>

                  {/* Add to Cart Button */}
                  {product.soldOut ? (
                    <button
                      disabled
                      className="add-to-cart-btn"
                    >
                      Sold out
                    </button>
                  ) : (
                    <button className="add-to-cart-btn">
                      Add to cart
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* View More Button */}
          <div className="view-more-container">
            <button className="view-more-btn">
              View More →
            </button>
          </div>
        </div>
      </div>
    </>
  );
}