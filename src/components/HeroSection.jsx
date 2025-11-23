import React from 'react';
import { ArrowRight, Star, Shield, Truck, Clock, Zap, Play, Pause, Volume2, VolumeX } from 'lucide-react';

// Import local video - adjust the path according to your project structure
import cookingVideo from '../assets/cooking.mp4';

export default function HomeEssentialsHero() {
  const [isVideoPlaying, setIsVideoPlaying] = React.useState(false);
  const [isMuted, setIsMuted] = React.useState(true);
  const [hasVideoError, setHasVideoError] = React.useState(false);
  const [videoLoaded, setVideoLoaded] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const videoRef = React.useRef(null);

  const categories = [
    {
      title: "Kitchen Tools",
      price: "Starting @ ₹699/-",
      image: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80",
      items: ["Cookware", "Utensils", "Storage", "Appliances"],
      gradient: "from-orange-500 to-amber-500",
      rating: 4.8
    },
    {
      title: "Chic Living",
      price: "Starting @ ₹1,499/-",
      image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80",
      items: ["Sofas", "Decor", "Lighting", "Furniture"],
      gradient: "from-purple-500 to-pink-500",
      rating: 4.9
    },
    {
      title: "Bathroom Glam",
      price: "Starting @ ₹699/-",
      image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=800&q=80",
      items: ["Accessories", "Storage", "Organizers", "Fixtures"],
      gradient: "from-blue-500 to-cyan-500",
      rating: 4.7
    },
    {
      title: "Sort & Store Deals",
      price: "Starting @ ₹499/-",
      image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
      items: ["Baskets", "Boxes", "Shelves", "Organizers"],
      gradient: "from-green-500 to-emerald-500",
      rating: 4.6
    },
    {
      title: "Joyful Essentials",
      price: "Starting @ ₹799/-",
      image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=800&q=80",
      items: ["Toys", "Games", "Decor", "Gifts"],
      gradient: "from-red-500 to-orange-500",
      rating: 4.8
    },
    {
      title: "Outdoor Living",
      price: "Starting @ ₹899/-",
      image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=800&q=80",
      items: ["Garden", "Patio", "BBQ", "Decor"],
      gradient: "from-teal-500 to-green-500",
      rating: 4.5
    }
  ];

  const features = [
    { icon: <Truck size={24} />, text: "Free Shipping", subtext: "Above ₹999" },
    { icon: <Shield size={24} />, text: "2 Year Warranty", subtext: "On all products" },
    { icon: <Clock size={24} />, text: "24/7 Support", subtext: "Quick response" },
    { icon: <Zap size={24} />, text: "Fast Delivery", subtext: "2-3 days" }
  ];

  React.useEffect(() => {
    if (videoRef.current && !hasVideoError) {
      videoRef.current.muted = isMuted;
    }
  }, [hasVideoError, isMuted]);

  const toggleVideoPlayback = async () => {
    if (!videoRef.current) return;

    try {
      if (isVideoPlaying) {
        videoRef.current.pause();
        setIsVideoPlaying(false);
      } else {
        setIsLoading(true);
        await videoRef.current.play();
        setIsVideoPlaying(true);
        setIsLoading(false);
      }
    } catch (error) {
      console.error("Error with video playback:", error);
      setHasVideoError(true);
      setIsLoading(false);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleVideoError = () => {
    console.error("Local video failed to load");
    setHasVideoError(true);
  };

  const handleVideoLoad = () => {
    setVideoLoaded(true);
    setHasVideoError(false);
    setIsLoading(false);
  };

  const handleVideoLoadStart = () => {
    setIsLoading(true);
  };

  return (
    <>
      <style>{`
        .home-essentials-hero {
          min-height: 100vh;
          background: linear-gradient(135deg, #fffbeb 0%, #fed7aa 50%, #fdba74 100%);
          position: relative;
          overflow: hidden;
        }
        .container {
          max-width: 80rem;
          margin: 0 auto;
          padding: 0 1rem;
        }
        .hero-content {
          padding: 0 0 3rem;
        }
       
        /* Video Banner Section */
        .video-banner {
          position: relative;
          width: 100%;
          height: 70vh;
          min-height: 500px;
          overflow: hidden;
          margin-bottom: 4rem;
          border-radius: 0 0 2rem 2rem;
          box-shadow: 0 20px 40px rgba(0,0,0,0.2);
        }
        .video-background {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }
        .video-fallback {
          width: 100%;
          height: 100%;
          background: linear-gradient(45deg, #1a1a1a, #2d2d2d);
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1.5rem;
          text-align: center;
          padding: 2rem;
        }
        .video-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(45deg, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.3) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .video-content {
          text-align: center;
          color: white;
          max-width: 800px;
          padding: 2rem;
          position: relative;
          z-index: 2;
        }
        .video-title {
          font-size: 4rem;
          font-weight: 800;
          margin-bottom: 1rem;
          line-height: 1.1;
          text-shadow: 2px 2px 8px rgba(0,0,0,0.5);
          animation: fadeInUp 0.8s ease-out;
        }
        .video-subtitle {
          font-size: 1.5rem;
          margin-bottom: 2rem;
          opacity: 0.9;
          text-shadow: 1px 1px 4px rgba(0,0,0,0.5);
          animation: fadeInUp 0.8s ease-out 0.2s both;
        }
        .video-cta-button {
          background: linear-gradient(45deg, #dc2626, #d97706);
          color: white;
          border: none;
          padding: 1rem 2.5rem;
          border-radius: 3rem;
          font-size: 1.125rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 8px 25px rgba(220, 38, 38, 0.3);
          animation: fadeInUp 0.8s ease-out 0.4s both;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin: 0 auto;
        }
        .video-cta-button:hover {
          transform: translateY(-3px) scale(1.05);
          box-shadow: 0 15px 35px rgba(220, 38, 38, 0.4);
        }
        .video-cta-button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
          transform: none;
        }
        .video-controls {
          position: absolute;
          bottom: 2rem;
          right: 2rem;
          display: flex;
          gap: 1rem;
          z-index: 3;
        }
        .video-control-btn {
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255,255,255,0.3);
          color: white;
          width: 3rem;
          height: 3rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .video-control-btn:hover {
          background: rgba(255, 255, 255, 0.3);
          transform: scale(1.1);
        }
        .video-control-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
       
        /* Loading State */
        .video-loading {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          color: white;
          font-size: 1.2rem;
          z-index: 2;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .loading-spinner {
          width: 20px;
          height: 20px;
          border: 2px solid transparent;
          border-top: 2px solid white;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
       
        /* Animated Title Section */
        .title-section {
          text-align: center;
          margin-bottom: 4rem;
          position: relative;
        }
        .main-title {
          font-size: 3rem;
          font-weight: 800;
          color: #1f2937;
          margin-bottom: 1rem;
          line-height: 1.1;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
          animation: fadeInUp 0.8s ease-out;
        }
        .gradient-title {
          font-size: 2.5rem;
          font-weight: 800;
          background: linear-gradient(45deg, #dc2626, #ea580c, #d97706);
          background-size: 200% 200%;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: gradientShift 3s ease-in-out infinite;
          margin-bottom: 1.5rem;
        }
        @keyframes gradientShift {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .subtitle {
          font-size: 1.25rem;
          color: #6b7280;
          max-width: 42rem;
          margin: 0 auto 2rem;
          animation: fadeInUp 0.8s ease-out 0.2s both;
        }
       
        /* Features Grid */
        .features-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
          max-width: 48rem;
          margin: 0 auto 4rem;
          animation: fadeInUp 0.8s ease-out 0.4s both;
        }
        @media (min-width: 640px) {
          .features-grid {
            grid-template-columns: repeat(4, 1fr);
          }
        }
        .feature-card {
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          padding: 1.5rem 1rem;
          border-radius: 1rem;
          text-align: center;
          box-shadow: 0 8px 25px rgba(0,0,0,0.1);
          border: 1px solid rgba(255,255,255,0.3);
          transition: all 0.3s ease;
        }
        .feature-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 35px rgba(0,0,0,0.15);
        }
        .feature-icon {
          color: #d97706;
          margin-bottom: 0.75rem;
        }
        .feature-text {
          font-weight: 600;
          color: #1f2937;
          margin-bottom: 0.25rem;
        }
        .feature-subtext {
          font-size: 0.875rem;
          color: #6b7280;
        }
       
        /* Enhanced Categories Grid */
        .categories-grid {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 2rem;
        }
        @media (min-width: 768px) {
          .categories-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (min-width: 1024px) {
          .categories-grid {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .category-card {
          position: relative;
          background: white;
          border-radius: 1.5rem;
          box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          border: 1px solid rgba(255,255,255,0.2);
        }
        .category-card:hover {
          box-shadow: 0 32px 50px -12px rgba(0, 0, 0, 0.25);
          transform: translateY(-8px) scale(1.02);
        }
        .category-image-container {
          position: relative;
          height: 18rem;
          overflow: hidden;
        }
        .category-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .category-card:hover .category-image {
          transform: scale(1.15);
        }
        .image-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.3) 50%, transparent 100%);
          opacity: 0.8;
          transition: opacity 0.3s ease;
        }
        .category-card:hover .image-overlay {
          opacity: 0.9;
        }
        .category-content {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 2rem;
          color: white;
          z-index: 2;
        }
        .category-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
        }
        .category-title {
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          flex: 1;
        }
        .rating-badge {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          background: rgba(255,255,255,0.2);
          backdrop-filter: blur(10px);
          padding: 0.375rem 0.75rem;
          border-radius: 2rem;
          font-size: 0.875rem;
          font-weight: 600;
        }
        .star-icon {
          color: #fbbf24;
          width: 1rem;
          height: 1rem;
        }
        .category-price {
          font-size: 1.25rem;
          font-weight: 700;
          color: #fbbf24;
          margin-bottom: 1rem;
        }
        .category-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }
        .tag {
          font-size: 0.75rem;
          background: rgba(255, 255, 255, 0.25);
          backdrop-filter: blur(10px);
          padding: 0.375rem 0.75rem;
          border-radius: 1rem;
          border: 1px solid rgba(255,255,255,0.3);
          transition: all 0.3s ease;
        }
        .category-card:hover .tag {
          background: rgba(255, 255, 255, 0.4);
          transform: translateY(-2px);
        }
        .shop-now-section {
          background: linear-gradient(45deg, #dc2626, #d97706);
          padding: 1.25rem;
          position: relative;
          overflow: hidden;
        }
        .shop-now-btn {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.75rem;
          color: white;
          font-weight: 700;
          font-size: 1rem;
          border: none;
          background: transparent;
          cursor: pointer;
          transition: all 0.3s ease;
          position: relative;
          z-index: 2;
        }
        .shop-now-btn:hover {
          gap: 1.25rem;
          transform: scale(1.05);
        }
        .arrow-icon {
          transition: all 0.3s ease;
        }
        .shop-now-btn:hover .arrow-icon {
          transform: translateX(6px) rotate(-5deg);
        }
        .shop-now-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          transition: left 0.6s ease;
        }
        .shop-now-section:hover::before {
          left: 100%;
        }
       
        /* Enhanced CTA Section */
        .cta-section {
          margin-top: 5rem;
          text-align: center;
        }
        .cta-banner {
          display: inline-flex;
          align-items: center;
          gap: 1.5rem;
          background: linear-gradient(45deg, #1f2937, #374151);
          color: white;
          border-radius: 2rem;
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
          padding: 1.5rem 3rem;
          position: relative;
          overflow: hidden;
        }
        .cta-banner::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(251,191,36,0.1) 0%, transparent 70%);
          animation: rotate 10s linear infinite;
        }
        @keyframes rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .cta-text {
          font-weight: 600;
          font-size: 1.125rem;
          position: relative;
          z-index: 2;
        }
        .cta-emoji {
          font-size: 1.5rem;
          position: relative;
          z-index: 2;
          animation: bounce 2s infinite;
        }
        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-10px); }
          60% { transform: translateY(-5px); }
        }
       
        /* Enhanced Decorative Elements */
        .decorative-circle {
          position: fixed;
          border-radius: 50%;
          filter: blur(60px);
          opacity: 0.4;
          pointer-events: none;
          animation: float 6s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-20px) scale(1.05); }
        }
        .circle-1 {
          top: 10%;
          right: 10%;
          width: 12rem;
          height: 12rem;
          background: #f59e0b;
          animation-delay: 0s;
        }
        .circle-2 {
          bottom: 15%;
          left: 5%;
          width: 15rem;
          height: 15rem;
          background: #dc2626;
          animation-delay: 2s;
        }
        .circle-3 {
          top: 50%;
          right: 20%;
          width: 8rem;
          height: 8rem;
          background: #fbbf24;
          animation-delay: 4s;
        }
       
        /* Responsive Design */
        @media (max-width: 768px) {
          .video-banner {
            height: 50vh;
            min-height: 400px;
          }
          .video-title {
            font-size: 2.5rem;
          }
          .video-subtitle {
            font-size: 1.25rem;
          }
          .main-title {
            font-size: 2.5rem;
          }
          .gradient-title {
            font-size: 2.25rem;
          }
          .subtitle {
            font-size: 1.125rem;
          }
          .category-image-container {
            height: 16rem;
          }
          .cta-banner {
            padding: 1.25rem 2rem;
            gap: 1rem;
          }
          .features-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
          }
          .video-controls {
            bottom: 1rem;
            right: 1rem;
          }
        }
        @media (max-width: 640px) {
          .video-banner {
            height: 40vh;
            min-height: 300px;
          }
          .video-title {
            font-size: 2rem;
          }
          .video-subtitle {
            font-size: 1rem;
          }
          .main-title {
            font-size: 2rem;
          }
          .gradient-title {
            fontSize: 1.75rem;
          }
          .hero-content {
            padding: 0 0 2rem;
          }
          .category-content {
            padding: 1.5rem;
          }
          .cta-banner {
            flex-direction: column;
            gap: 0.75rem;
            border-radius: 1rem;
          }
        }
      `}</style>
      <div className="home-essentials-hero">
        {/* Enhanced Decorative Elements */}
        <div className="decorative-circle circle-1"></div>
        <div className="decorative-circle circle-2"></div>
        <div className="decorative-circle circle-3"></div>
        
        {/* Video Banner Section */}
        <div className="video-banner">
          {hasVideoError ? (
            <div className="video-fallback">
              <div>
                <h2>Premium Home Essentials</h2>
                <p>Transform your living space with our curated collection</p>
                <p style={{ fontSize: '1rem', marginTop: '1rem', opacity: 0.8 }}>
                  Video unavailable - browse our collections below
                </p>
              </div>
            </div>
          ) : (
            <>
              {(isLoading || !videoLoaded) && (
                <div className="video-loading">
                  <div className="loading-spinner"></div>
                  Loading video...
                </div>
              )}
              <video
                ref={videoRef}
                muted={isMuted}
                loop
                playsInline
                className="video-background"
                onError={handleVideoError}
                onLoadedData={handleVideoLoad}
                onLoadStart={handleVideoLoadStart}
                preload="metadata"
                poster="https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=80"
              >
                <source
                  src={cookingVideo}
                  type="video/mp4"
                />
                Your browser does not support the video tag.
              </video>
            </>
          )}
          
          <div className="video-overlay">
            <div className="video-content">
              <h1 className="video-title">
                Transform Your Home
              </h1>
              <p className="video-subtitle">
                Premium home essentials that blend style, functionality, and comfort
              </p>
              <button 
                className="video-cta-button" 
                onClick={toggleVideoPlayback}
                disabled={isLoading || hasVideoError}
              >
                {isLoading ? (
                  <>
                    <div className="loading-spinner" style={{ width: '16px', height: '16px' }}></div>
                    Loading...
                  </>
                ) : isVideoPlaying ? (
                  'Pause Video'
                ) : (
                  'Play Video'
                )}
              </button>
            </div>
          </div>
          
          {!hasVideoError && videoLoaded && (
            <div className="video-controls">
              <button
                className="video-control-btn"
                onClick={toggleVideoPlayback}
                disabled={isLoading}
              >
                {isVideoPlaying ? <Pause size={20} /> : <Play size={20} />}
              </button>
              <button
                className="video-control-btn"
                onClick={toggleMute}
              >
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </button>
            </div>
          )}
        </div>

        <div className="container">
          <div className="hero-content">
            {/* Enhanced Title Section */}
            <div className="title-section">
              <h1 className="main-title">
                Discover Our Collections
              </h1>
              <h2 className="gradient-title">
                Curated Home Essentials
              </h2>
              <p className="subtitle">
                High-quality products that transform every corner of your home with style and functionality
              </p>
            </div>

            {/* Features Grid */}
            <div className="features-grid">
              {features.map((feature, index) => (
                <div key={index} className="feature-card">
                  <div className="feature-icon">
                    {feature.icon}
                  </div>
                  <div className="feature-text">{feature.text}</div>
                  <div className="feature-subtext">{feature.subtext}</div>
                </div>
              ))}
            </div>

            {/* Enhanced Categories Grid */}
            <div className="categories-grid">
              {categories.map((category, index) => (
                <div
                  key={index}
                  className="category-card"
                  style={{
                    animation: `fadeInUp 0.8s ease-out ${0.6 + index * 0.1}s both`
                  }}
                >
                  {/* Image Section */}
                  <div className="category-image-container">
                    <img
                      src={category.image}
                      alt={category.title}
                      className="category-image"
                    />
                    <div className="image-overlay" />
                   
                    {/* Enhanced Content Overlay */}
                    <div className="category-content">
                      <div className="category-header">
                        <h3 className="category-title">{category.title}</h3>
                        <div className="rating-badge">
                          <Star size={16} className="star-icon" />
                          <span>{category.rating}</span>
                        </div>
                      </div>
                      <p className="category-price">
                        {category.price}
                      </p>
                      <div className="category-tags">
                        {category.items.map((item, i) => (
                          <span
                            key={i}
                            className="tag"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  {/* Enhanced Shop Now Button */}
                  <div className="shop-now-section">
                    <button className="shop-now-btn">
                      <span>Explore Collection</span>
                      <ArrowRight size={20} className="arrow-icon" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Enhanced Bottom CTA */}
            <div className="cta-section">
              <div className="cta-banner">
                <span className="cta-emoji">🎉</span>
                <p className="cta-text">
                  Free shipping on all orders above ₹999 • 30-day money-back guarantee
                </p>
                <span className="cta-emoji">🚚</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}