import React from 'react';

export default function ProductDeal() {
  const products = [
    {
      id: 1,
      name: "PU Leather Multi-Purpose Soft Padded Stool with...",
      originalPrice: 3199,
      salePrice: 699,
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=500&h=400&fit=crop",
      badge: "Must Have😍",
      discount: "49% OFF",
      soldOut: false
    },
    {
      id: 2,
      name: "Multi-Purpose Plastic Princess Castle Doll...",
      originalPrice: 2899,
      salePrice: null,
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&h=400&fit=crop",
      badge: "New Launch🔥",
      discount: null,
      soldOut: true
    },
    {
      id: 3,
      name: "Compact Flex Space Utility Rack Space",
      originalPrice: 2699,
      salePrice: 599,
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=400&fit=crop",
      badge: "Best Seller🏆",
      discount: "55% OFF",
      soldOut: false
    },
    {
      id: 4,
      name: "Glass Sealed Fresh-Keeping Box fresh",
      originalPrice: 399,
      salePrice: 99,
      image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=400&fit=crop",
      badge: "Must Have😍",
      discount: "80% OFF",
      soldOut: false
    }
  ];

  return (
    <>
      <style>{`
        .deals-section {
          background: #f9fafb;
          padding: 2rem 0;
        }
        .deals-container {
          max-width: 80rem;
          margin: 0 auto;
          padding: 0 1rem;
        }
        .deals-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .deals-title {
          font-size: 1.75rem;
          font-weight: 600;
          color: #1f2937;
          margin: 0;
        }
        .deals-subtitle {
          font-size: 1rem;
          color: #6b7280;
          margin: 0 0 0.5rem 0;
        }
        .view-more-btn {
          background: transparent;
          border: 1px solid #d1d5db;
          color: #374151;
          padding: 0.5rem 1rem;
          border-radius: 0.5rem;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease-in-out;
          font-size: 0.875rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .view-more-btn:hover {
          border-color: #f59e0b;
          color: #f59e0b;
        }
        .products-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1rem;
        }
        @media (max-width: 1024px) {
          .products-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .products-grid {
            grid-template-columns: 1fr;
          }
          .deals-header {
            justify-content: center;
            text-align: center;
          }
        }
        .product-card {
          background: white;
          border-radius: 0.75rem;
          overflow: hidden;
          box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
          transition: box-shadow 0.3s ease-in-out;
          cursor: pointer;
          position: relative;
        }
        .product-card:hover {
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
        }
        .product-image-container {
          position: relative;
          aspect-ratio: 1 / 1;
          background: #f3f4f6;
          overflow: hidden;
        }
        .product-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease-in-out;
        }
        .product-card:hover .product-image {
          transform: scale(1.05);
        }
        .product-badge {
          position: absolute;
          top: 0.75rem;
          left: 0.75rem;
          background: #fef3c7;
          color: #92400e;
          padding: 0.25rem 0.75rem;
          border-radius: 9999px;
          font-size: 0.75rem;
          font-weight: 600;
          box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
        }
        .status-badge {
          position: absolute;
          bottom: 0.75rem;
          left: 0.75rem;
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 0.25rem;
          font-size: 0.75rem;
          font-weight: 600;
        }
        .status-sold-out {
          background: #6b7280;
        }
        .status-discount {
          background: #f59e0b;
        }
        .product-details {
          padding: 1rem;
        }
        .product-name {
          font-size: 0.875rem;
          font-weight: 500;
          color: #1f2937;
          margin-bottom: 0.75rem;
          line-height: 1.4;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .price-container {
          display: flex;
          align-items: baseline;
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
          transition: all 0.2s ease-in-out;
          font-size: 0.875rem;
        }
        .add-to-cart-btn:not(:disabled) {
          background: #fef3c7;
          color: #92400e;
        }
        .add-to-cart-btn:not(:disabled):hover {
          background: #fde68a;
        }
        .add-to-cart-btn:disabled {
          background: #d1d5db;
          color: #6b7280;
          cursor: not-allowed;
        }
      `}</style>

      <div className="deals-section">
        <div className="deals-container">
          <div className="deals-header">
            <div>
              <h2 className="deals-title">Deals of the Day</h2>
              <p className="deals-subtitle">
                Browse the best of our favorite sale styles and brands.
              </p>
            </div>
            <button className="view-more-btn">
              View More →
            </button>
          </div>

          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image-container">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image"
                  />
                  <div className="product-badge">{product.badge}</div>
                  {product.soldOut ? (
                    <div className="status-badge status-sold-out">Sold out</div>
                  ) : product.discount ? (
                    <div className="status-badge status-discount">
                      {product.discount}
                    </div>
                  ) : null}
                </div>
                <div className="product-details">
                  <h3 className="product-name">{product.name}</h3>
                  <div className="price-container">
                    {product.salePrice && (
                      <>
                        <span className="sale-price">
                          ₹{product.salePrice.toLocaleString()}
                        </span>
                        <span className="original-price">
                          ₹{product.originalPrice.toLocaleString()}
                        </span>
                      </>
                    )}
                  </div>
                  {product.soldOut ? (
                    <button disabled className="add-to-cart-btn">
                      Sold out
                    </button>
                  ) : (
                    <button className="add-to-cart-btn">Add to cart</button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}