import React from 'react';

export default function ReelSection() {
  const [activeReel, setActiveReel] = React.useState(0);
  const [isPlaying, setIsPlaying] = React.useState(false);
  const videoRefs = React.useRef([]);
  const scrollContainerRef = React.useRef(null);

  const reels = [
    {
      id: 1,
      title: "Easy Morning Breakfast",
      subtitle: "Start your day with delicious vibes",
      video: "https://res.cloudinary.com/dfzwhnmkf/video/upload/v1763884314/7963243-uhd_2160_3840_25fps_ndiizj.mp4"
    },
    {
      id: 2,
      title: "Healthy Lunch Ideas",
      subtitle: "Nutritious and tasty in under 30 mins",
      video: "https://res.cloudinary.com/dfzwhnmkf/video/upload/v1763884308/6162038-hd_1080_1920_30fps_uohzwx.mp4"
    },
    {
      id: 3,
      title: "Quick Dinner Recipes",
      subtitle: "Family favorites made simple",
      video: "https://res.cloudinary.com/dfzwhnmkf/video/upload/v1763884216/6289320-hd_1080_1920_25fps_rmaobx.mp4"
    },
    {
      id: 4,
      title: "Dessert Delights",
      subtitle: "Sweet treats to end your meal",
      video: "https://res.cloudinary.com/dfzwhnmkf/video/upload/v1763884214/5681376-uhd_2160_3840_25fps_xfshm3.mp4"
    },
    {
      id: 5,
      title: "Snack Time Hacks",
      subtitle: "Fun and easy munchies",
      video: "https://res.cloudinary.com/dfzwhnmkf/video/upload/v1763883952/6289320-hd_1080_1920_25fps_xmmygt.mp4"
    },
  ];

  const togglePlay = (index) => {
    const currentVideo = videoRefs.current[index];
    if (currentVideo) {
      if (isPlaying && activeReel === index) {
        currentVideo.pause();
        setIsPlaying(false);
      } else {
        // Pause all others
        videoRefs.current.forEach((vid, i) => {
          if (i !== index && vid) {
            vid.pause();
            vid.currentTime = 0;
          }
        });
        currentVideo.play().then(() => {
          setActiveReel(index);
          setIsPlaying(true);
        }).catch((error) => {
          console.error("Error playing video:", error);
        });
      }
    }
  };

  const scrollLeft = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: -350, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollBy({ left: 350, behavior: 'smooth' });
    }
  };

  return (
    <>
      <style>{`
        .reel-section {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 4rem 0;
          position: relative;
          overflow: hidden;
        }
        
        .reel-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
          pointer-events: none;
        }
        
        .reel-container {
          max-width: 100%;
          margin: 0 auto;
          padding: 0 2rem;
          position: relative;
        }
        
        .reel-section-title {
          font-size: 3.5rem;
          font-weight: 800;
          text-align: center;
          margin-bottom: 3rem;
          color: white;
          text-shadow: 0 4px 8px rgba(0, 0, 0, 0.3);
          position: relative;
        }
        
        .reel-section-title::after {
          content: '';
          position: absolute;
          bottom: -10px;
          left: 50%;
          transform: translateX(-50%);
          width: 100px;
          height: 4px;
          background: linear-gradient(90deg, #ff6b6b, #ffd93d);
          border-radius: 2px;
        }
        
        .reels-scroll-container {
          display: flex;
          overflow-x: auto;
          gap: 2rem;
          padding: 2rem 1rem;
          scroll-behavior: smooth;
          scrollbar-width: none;
          -ms-overflow-style: none;
          cursor: grab;
        }
        
        .reels-scroll-container::-webkit-scrollbar {
          display: none;
        }
        
        .reels-scroll-container:active {
          cursor: grabbing;
        }
        
        .reel-card {
          flex: 0 0 auto;
          width: 300px;
          height: 530px;
          background: white;
          border-radius: 20px;
          overflow: hidden;
          box-shadow: 
            0 20px 40px rgba(0, 0, 0, 0.3),
            0 0 0 1px rgba(255, 255, 255, 0.1);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          cursor: pointer;
          position: relative;
        }
        
        .reel-card:hover {
          transform: translateY(-10px) scale(1.02);
          box-shadow: 
            0 30px 60px rgba(0, 0, 0, 0.4),
            0 0 0 1px rgba(255, 255, 255, 0.2);
        }
        
        .reel-video-container {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }
        
        .reel-video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.3s ease;
        }
        
        .reel-card:hover .reel-video {
          transform: scale(1.05);
        }
        
        .reel-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(0, 0, 0, 0.9) 0%,
            rgba(0, 0, 0, 0.4) 50%,
            transparent 100%
          );
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: flex-end;
          padding: 2rem;
          color: white;
          z-index: 2;
          opacity: 1;
        }
        
        .reel-title {
          font-size: 1.4rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
          line-height: 1.3;
        }
        
        .reel-subtitle {
          font-size: 0.95rem;
          opacity: 0.9;
          text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.5);
          line-height: 1.4;
        }
        
        .play-button {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: linear-gradient(135deg, #ff6b6b, #ffd93d);
          border: none;
          border-radius: 50%;
          width: 70px;
          height: 70px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          z-index: 3;
          box-shadow: 0 8px 25px rgba(255, 107, 107, 0.4);
          opacity: 0.9;
        }
        
        .play-button:hover {
          transform: translate(-50%, -50%) scale(1.1);
          opacity: 1;
          box-shadow: 0 12px 30px rgba(255, 107, 107, 0.6);
        }
        
        .play-icon {
          width: 24px;
          height: 24px;
          fill: white;
          margin-left: 3px;
        }
        
        .pause-icon {
          width: 24px;
          height: 24px;
          fill: white;
        }
        
        .reel-controls {
          position: absolute;
          bottom: 20px;
          right: 20px;
          display: flex;
          gap: 10px;
          z-index: 3;
        }
        
        .control-btn {
          background: rgba(255, 255, 255, 0.9);
          border: none;
          border-radius: 50%;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 16px;
          backdrop-filter: blur(10px);
        }
        
        .control-btn:hover {
          transform: scale(1.1);
          background: white;
        }
        
        .scroll-button {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255, 255, 255, 0.9);
          border: none;
          border-radius: 50%;
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          z-index: 4;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
          font-size: 20px;
          color: #667eea;
        }
        
        .scroll-button:hover {
          background: white;
          transform: translateY(-50%) scale(1.1);
        }
        
        .scroll-left {
          left: 10px;
        }
        
        .scroll-right {
          right: 10px;
        }
        
        .active-indicator {
          position: absolute;
          top: 20px;
          left: 20px;
          background: linear-gradient(135deg, #4ecdc4, #44a08d);
          color: white;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          z-index: 3;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.3);
        }
        
        .reel-counter {
          position: absolute;
          top: 20px;
          right: 20px;
          background: rgba(0, 0, 0, 0.7);
          color: white;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 12px;
          font-weight: 600;
          z-index: 3;
          backdrop-filter: blur(10px);
        }
        
        @media (max-width: 768px) {
          .reel-section {
            padding: 3rem 0;
          }
          
          .reel-container {
            padding: 0 1rem;
          }
          
          .reel-section-title {
            font-size: 2.5rem;
            margin-bottom: 2rem;
          }
          
          .reel-card {
            width: 280px;
            height: 500px;
          }
          
          .scroll-button {
            display: none;
          }
          
          .reels-scroll-container {
            gap: 1.5rem;
            padding: 1rem 0.5rem;
          }
        }
        
        @media (max-width: 640px) {
          .reel-section-title {
            font-size: 2rem;
          }
          
          .reel-card {
            width: 260px;
            height: 480px;
          }
          
          .reel-overlay {
            padding: 1.5rem;
          }
          
          .reel-title {
            font-size: 1.2rem;
          }
        }
      `}</style>
      
      <div className="reel-section">
        <div className="reel-container">
          <h2 className="reel-section-title">Cooking Reels Inspiration</h2>
          
          <button className="scroll-button scroll-left" onClick={scrollLeft}>
            ‹
          </button>
          
          <div 
            className="reels-scroll-container" 
            ref={scrollContainerRef}
          >
            {reels.map((reel, index) => (
              <div key={reel.id} className="reel-card" onClick={() => togglePlay(index)}>
                <div className="reel-video-container">
                  <video
                    ref={(el) => (videoRefs.current[index] = el)}
                    src={reel.video}
                    className="reel-video"
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
                  
                  <button className="play-button">
                    {isPlaying && activeReel === index ? (
                      <svg className="pause-icon" viewBox="0 0 24 24">
                        <rect x="6" y="4" width="4" height="16" rx="1"/>
                        <rect x="14" y="4" width="4" height="16" rx="1"/>
                      </svg>
                    ) : (
                      <svg className="play-icon" viewBox="0 0 24 24">
                        <polygon points="5,3 19,12 5,21 5,3"/>
                      </svg>
                    )}
                  </button>
                  
                  <div className="reel-overlay">
                    <h3 className="reel-title">{reel.title}</h3>
                    <p className="reel-subtitle">{reel.subtitle}</p>
                  </div>
                  
                  <div className="reel-counter">
                    {index + 1} / {reels.length}
                  </div>
                  
                  {(isPlaying && activeReel === index) && (
                    <div className="active-indicator">
                      Now Playing
                    </div>
                  )}
                  
                  <div className="reel-controls">
                    <button 
                      className="control-btn" 
                      onClick={(e) => { e.stopPropagation(); togglePlay(index); }}
                    >
                      {isPlaying && activeReel === index ? '⏸️' : '▶️'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          
          <button className="scroll-button scroll-right" onClick={scrollRight}>
            ›
          </button>
        </div>
      </div>
    </>
  );
}