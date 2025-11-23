import React, { useState, useRef } from 'react';
import { Search, ShoppingCart, User, ChevronDown, Menu, X, Layers, Package, ShoppingBag, Shirt, Baby } from 'lucide-react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const scrollRef = useRef(null);

  const homeStorageCategories = [
    {
      name: 'Yogurt Strainers',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
      name: 'Food Storage Containers',
      image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
      name: 'Lunch Boxes',
      image: 'https://images.unsplash.com/photo-1560963689-4bc6f02c5f1b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
      name: 'Rice Containers',
      image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
      name: 'Seasoning Boxes & Jars',
      image: 'https://images.unsplash.com/photo-1546548970-71785318a17b?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
      name: 'Microwave Racks',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
      name: 'Kitchen Storage Containers',
      image: 'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
      name: 'Metal Racks',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
      name: 'Kitchen Tools',
      image: 'https://images.unsplash.com/photo-1594736797933-d0d69e1e6f53?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
      name: 'Plastic Racks',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
      name: 'Baskets',
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    },
    {
      name: 'Kitchen Aprons',
      image: 'https://images.unsplash.com/photo-1594736797933-d0d69e1e6f53?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60'
    }
  ];

  const menuItems = [
    {
      name: 'Cookware',
      submenu: ['Pots & Pans', 'Utensils', 'Bakeware', 'Cookware Sets'],
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      featured: ['Non-stick Pans', 'Cast Iron', 'Cookware Sets', 'Specialty Cookware']
    },
    {
      name: 'Home Storage',
      submenu: ['Stackable Organisers', 'Storage Trolleys', 'Laundry Baskets & Boxes', 'Wardrobe Organisers', 'Kids Toy Storage'],
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      featured: [],
      categories: homeStorageCategories
    },
    {
      name: 'Kitchen Essentials',
      submenu: ['Cutlery', 'Kitchen Tools', 'Appliances', 'Dinnerware'],
      image: 'https://images.unsplash.com/photo-1594736797933-d0d69e1e6f53?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      featured: ['Knife Sets', 'Small Appliances', 'Kitchen Gadgets', 'Servingware']
    },
    {
      name: 'Bathroom Essentials',
      submenu: ['Towels', 'Bath Mats', 'Accessories', 'Storage'],
      image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      featured: ['Bath Towels', 'Shower Curtains', 'Bathroom Sets', 'Organization']
    },
    {
      name: 'Home Furnishing',
      submenu: ['Curtains', 'Cushions', 'Bedding', 'Rugs'],
      image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      featured: ['Bed Sheets', 'Curtains', 'Cushion Covers', 'Decorative Pillows']
    },
    {
      name: 'Wooden Furniture',
      submenu: ['Tables', 'Chairs', 'Cabinets', 'Shelves'],
      image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      featured: ['Dining Tables', 'Coffee Tables', 'Bookshelves', 'Sideboards']
    },
    {
      name: 'Kids',
      submenu: ['Toys', 'Furniture', 'Storage', 'Decor'],
      image: 'https://images.unsplash.com/photo-1578909913355-27d90cb12e78?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
      featured: ['Kids Furniture', 'Toy Storage', 'Kids Decor', 'Learning Tools']
    }
  ];

  const toggleDropdown = (index) => {
    setOpenDropdown(openDropdown === index ? null : index);
  };

  const getStorageIcon = (name) => {
    switch (name) {
      case 'Stackable Organisers': return <Layers size={20} className="text-gray-600" />;
      case 'Storage Trolleys': return <Package size={20} className="text-gray-600" />;
      case 'Laundry Baskets & Boxes': return <ShoppingBag size={20} className="text-gray-600" />;
      case 'Wardrobe Organisers': return <Shirt size={20} className="text-gray-600" />;
      case 'Kids Toy Storage': return <Baby size={20} className="text-gray-600" />;
      default: return <Package size={20} className="text-gray-600" />;
    }
  };

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -200, behavior: 'smooth' });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: 200, behavior: 'smooth' });
  };

  return (
    <>
      <style>{`
        .header {
          width: 100%;
        }
        .promo-banner {
          background: linear-gradient(to right, #b45309, #d97706);
          color: white;
          text-align: center;
          padding: 0.5rem 1rem;
          font-size: 0.875rem;
          font-weight: 500;
        }
        .main-header {
          background: white;
          box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
        }
        .header-container {
          max-width: 80rem;
          margin: 0 auto;
          padding: 1rem;
        }
        .header-flex {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }
        .logo-container {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .logo-icon {
          width: 2.5rem;
          height: 2.5rem;
          background: linear-gradient(to bottom right, #b45309, #f59e0b);
          border-radius: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .logo-text {
          display: flex;
          flex-direction: column;
          line-height: 1.2;
        }
        .brand-name {
          font-size: 1.25rem;
          font-weight: bold;
          color: #1f2937;
        }
        .brand-light {
          font-weight: 300;
        }
        .subtitle {
          font-size: 0.75rem;
          color: #6b7280;
          letter-spacing: 0.05em;
        }
        .desktop-nav {
          display: none;
          align-items: center;
          gap: 1.5rem;
        }
        @media (min-width: 1024px) {
          .desktop-nav {
            display: flex;
          }
        }
        .nav-item {
          position: relative;
        }
        .nav-button {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          color: #374151;
          background: none;
          border: none;
          padding: 0.5rem 0;
          font-size: 0.875rem;
          font-weight: 500;
          cursor: pointer;
          transition: color 0.2s ease-in-out;
        }
        .nav-button:hover {
          color: #b45309;
        }
        .dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          margin-top: 0.25rem;
          width: 42rem;
          background: white;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          border-radius: 0.5rem;
          padding: 1.5rem;
          z-index: 50;
          border: 1px solid #f3f4f6;
        }
        .dropdown-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }
        .submenu-section {
          display: flex;
          flex-direction: column;
        }
        .submenu-title {
          font-size: 0.875rem;
          font-weight: 600;
          color: #374151;
          margin-bottom: 1rem;
          padding-bottom: 0.5rem;
          border-bottom: 2px solid #f59e0b;
        }
        .sub-link {
          display: block;
          padding: 0.5rem 0;
          font-size: 0.875rem;
          color: #4b5563;
          text-decoration: none;
          transition: all 0.2s ease-in-out;
          border-bottom: 1px solid #f9fafb;
        }
        .sub-link:hover {
          color: #b45309;
          padding-left: 0.5rem;
          border-bottom-color: #fef3c7;
        }
        .sub-link:last-child {
          border-bottom: none;
        }
        .dropdown-image {
          width: 100%;
          height: 12rem;
          border-radius: 0.375rem;
          object-fit: cover;
          margin-bottom: 1rem;
        }
        .featured-section {
          margin-top: 1rem;
        }
        .featured-title {
          font-size: 0.875rem;
          font-weight: 600;
          color: #374151;
          margin-bottom: 0.75rem;
        }
        .featured-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.5rem;
        }
        .featured-item {
          font-size: 0.75rem;
          color: #6b7280;
          padding: 0.25rem 0;
          transition: color 0.2s ease-in-out;
        }
        .featured-item:hover {
          color: #b45309;
        }
        .image-section {
          display: flex;
          flex-direction: column;
        }
        .promo-text {
          margin-top: 1rem;
        }
        .promo-text p:first-child {
          font-size: 0.875rem;
          font-weight: 600;
          color: #374151;
        }
        .promo-text p:last-child {
          font-size: 0.75rem;
          color: #6b7280;
          margin-bottom: 0.75rem;
        }
        .horizontal-scroll-container {
          position: relative;
          width: 100%;
        }
        .scroll-controls {
          display: flex;
          justify-content: space-between;
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          transform: translateY(-50%);
          z-index: 10;
          pointer-events: none;
        }
        .arrow {
          background: white;
          border: 1px solid #e5e7eb;
          width: 2rem;
          height: 2rem;
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1rem;
          color: #374151;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
          pointer-events: all;
          transition: all 0.2s ease-in-out;
        }
        .arrow:hover {
          background: #f59e0b;
          color: white;
          border-color: #f59e0b;
        }
        .horizontal-scroll {
          display: flex;
          overflow-x: auto;
          gap: 1rem;
          padding: 1rem 0;
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .horizontal-scroll::-webkit-scrollbar {
          display: none;
        }
        .category-card {
          flex: 0 0 120px;
          text-align: center;
          cursor: pointer;
          border-radius: 0.5rem;
          transition: all 0.2s ease-in-out;
          border: 1px solid #f3f4f6;
          overflow: hidden;
        }
        .category-card:hover {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
          border-color: #f59e0b;
        }
        .category-image {
          width: 100%;
          height: 80px;
          object-fit: cover;
        }
        .category-label {
          font-size: 0.75rem;
          color: #374151;
          font-weight: 500;
          line-height: 1.2;
          display: block;
          padding: 0.5rem 0.25rem;
          background: white;
        }
        .storage-categories-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 2rem;
        }
        .storage-submenu {
          display: flex;
          flex-direction: column;
        }
        .storage-featured {
          display: flex;
          flex-direction: column;
        }
        .actions {
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .action-btn {
          padding: 0.5rem;
          background: none;
          border: none;
          border-radius: 9999px;
          transition: background-color 0.2s ease-in-out;
          cursor: pointer;
          position: relative;
        }
        .action-btn:hover {
          background: #f3f4f6;
        }
        .icon {
          width: 1.25rem;
          height: 1.25rem;
          color: #374151;
        }
        .menu-icon {
          width: 1.5rem;
          height: 1.5rem;
          color: #374151;
        }
        .cart-badge {
          position: absolute;
          top: -0.25rem;
          right: -0.25rem;
          background: #d97706;
          color: white;
          font-size: 0.75rem;
          width: 1.25rem;
          height: 1.25rem;
          border-radius: 9999px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 600;
        }
        .mobile-toggle {
          padding: 0.5rem;
          background: none;
          border: none;
          border-radius: 9999px;
          transition: background-color 0.2s ease-in-out;
          cursor: pointer;
        }
        .mobile-toggle:hover {
          background: #f3f4f6;
        }
        @media (min-width: 1024px) {
          .mobile-toggle {
            display: none;
          }
        }
        .mobile-menu {
          background: white;
          border-top: 1px solid #f3f4f6;
          box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1);
        }
        .mobile-nav-container {
          max-width: 80rem;
          margin: 0 auto;
          padding: 1rem;
        }
        .mobile-item {
          border-bottom: 1px solid #f3f4f6;
        }
        .mobile-item:last-child {
          border-bottom: none;
        }
        .mobile-item-button {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.75rem 0;
          background: none;
          border: none;
          color: #374151;
          font-weight: 500;
          cursor: pointer;
        }
        .chevron-mobile {
          transition: transform 0.2s ease-in-out;
        }
        .rotate-180 {
          transform: rotate(180deg);
        }
        .mobile-submenu {
          padding-left: 1rem;
          padding-bottom: 0.75rem;
        }
        .mobile-sub-link {
          display: block;
          padding: 0.5rem 0;
          font-size: 0.875rem;
          color: #4b5563;
          text-decoration: none;
        }
        .mobile-sub-link:hover {
          color: #b45309;
        }
        .search-container {
          position: relative;
          margin: 0 1rem;
        }
        .search-input {
          width: 100%;
          padding: 0.75rem 1rem 0.75rem 2.5rem;
          border: 1px solid #d1d5db;
          border-radius: 0.5rem;
          font-size: 0.875rem;
          transition: all 0.2s ease-in-out;
        }
        .search-input:focus {
          outline: none;
          border-color: #f59e0b;
          box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.1);
        }
        .search-icon {
          position: absolute;
          left: 0.75rem;
          top: 50%;
          transform: translateY(-50%);
          color: #6b7280;
        }
      `}</style>
      <header className="header">
        {/* Promo Banner */}
        <div className="promo-banner">
          Get 5% off all orders with code "RIDHI"
        </div>

        {/* Main Header */}
        <div className="main-header">
          <div className="header-container">
            <div className="header-flex">
              {/* Logo */}
              <div className="logo-container">
                <div className="logo-icon">
                  <span className="text-white font-bold text-xl">H</span>
                </div>
                <div className="logo-text">
                  <span className="brand-name">home<span className="brand-light">essentials</span></span>
                  <span className="subtitle">SHOP BEYOND BASICS</span>
                </div>
              </div>

              {/* Desktop Navigation */}
              <nav className="desktop-nav">
                {menuItems.map((item, index) => (
                  <div key={index} className="nav-item">
                    <button 
                      className="nav-button"
                      onMouseEnter={() => setOpenDropdown(index)}
                      onMouseLeave={() => setOpenDropdown(null)}
                    >
                      {item.name}
                      <ChevronDown size={16} />
                    </button>
                    
                    {/* Enhanced Dropdown */}
                    {openDropdown === index && (
                      <div 
                        className="dropdown"
                        onMouseEnter={() => setOpenDropdown(index)}
                        onMouseLeave={() => setOpenDropdown(null)}
                      >
                        {item.name === 'Home Storage' ? (
                          <div className="storage-categories-grid">
                            <div className="storage-submenu">
                              <h3 className="submenu-title">Shop {item.name}</h3>
                              {item.submenu.map((subitem, subindex) => (
                                <a
                                  key={subindex}
                                  href="#"
                                  className="sub-link"
                                >
                                  {subitem}
                                </a>
                              ))}
                            </div>
                            
                            <div className="storage-featured">
                              <h3 className="submenu-title">Popular Categories</h3>
                              <div className="horizontal-scroll-container">
                                <div className="scroll-controls">
                                  <button className="arrow" onClick={scrollLeft}>←</button>
                                  <button className="arrow" onClick={scrollRight}>→</button>
                                </div>
                                <div ref={scrollRef} className="horizontal-scroll">
                                  {item.categories.map((category, catIndex) => (
                                    <div key={catIndex} className="category-card">
                                      <img 
                                        src={category.image} 
                                        alt={category.name}
                                        className="category-image"
                                      />
                                      <span className="category-label">{category.name}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="dropdown-grid">
                            <div className="submenu-section">
                              <h3 className="submenu-title">Shop {item.name}</h3>
                              {item.submenu.map((subitem, subindex) => (
                                <a
                                  key={subindex}
                                  href="#"
                                  className="sub-link"
                                >
                                  {subitem}
                                </a>
                              ))}
                              
                              {item.featured.length > 0 && (
                                <div className="featured-section">
                                  <h4 className="featured-title">Featured Categories</h4>
                                  <div className="featured-grid">
                                    {item.featured.map((featuredItem, featuredIndex) => (
                                      <a
                                        key={featuredIndex}
                                        href="#"
                                        className="featured-item"
                                      >
                                        {featuredItem}
                                      </a>
                                    ))}
                                  </div>
                                </div>
                              )}
                            </div>
                            
                            <div className="image-section">
                              <img 
                                src={item.image} 
                                alt={item.name}
                                className="dropdown-image"
                              />
                              <div className="promo-text">
                                <p>Premium Quality {item.name}</p>
                                <p>Shop our curated collection of the finest {item.name.toLowerCase()} for your home</p>
                                <button className="mt-2 px-4 py-2 bg-amber-500 text-white text-xs font-medium rounded-md hover:bg-amber-600 transition-colors">
                                  Shop Now
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </nav>

              {/* Action Buttons */}
              <div className="actions">
                <button className="action-btn">
                  <Search size={20} className="icon" />
                </button>
                <button className="action-btn">
                  <ShoppingCart size={20} className="icon" />
                  <span className="cart-badge">
                    1
                  </span>
                </button>
                <button className="action-btn">
                  <User size={20} className="icon" />
                </button>
                
                {/* Mobile Menu Toggle */}
                <button 
                  className="mobile-toggle"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? <X size={24} className="menu-icon" /> : <Menu size={24} className="menu-icon" />}
                </button>
              </div>
            </div>
            
            {/* Search Bar for Mobile */}
            <div className="mt-4 lg:hidden">
              <div className="search-container">
                <Search size={18} className="search-icon" />
                <input
                  type="text"
                  placeholder="Search for products, brands and more..."
                  className="search-input"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="mobile-menu">
            <nav className="mobile-nav-container">
              {menuItems.map((item, index) => (
                <div key={index} className="mobile-item">
                  <button
                    className="mobile-item-button"
                    onClick={() => toggleDropdown(index)}
                  >
                    {item.name}
                    <ChevronDown 
                      size={16} 
                      className={`chevron-mobile ${openDropdown === index ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {openDropdown === index && (
                    <div className="mobile-submenu">
                      {item.submenu.map((subitem, subindex) => (
                        <a
                          key={subindex}
                          href="#"
                          className="mobile-sub-link"
                        >
                          {subitem}
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}