import { useRef, useState, useEffect } from "react";

export default function Valentine() {
  const [accepted, setAccepted] = useState(false);
  const [noOffset, setNoOffset] = useState({ x: 0, y: 0 });
  const [hearts, setHearts] = useState([]);
  const [isMobile, setIsMobile] = useState(false);
  const [noButtonClicked, setNoButtonClicked] = useState(false);
  const cardRef = useRef(null);
  const noButtonRef = useRef(null);
  const animationFrameRef = useRef(null);
  const lastUpdateTimeRef = useRef(0);

  // Detect mobile device
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Inject CSS animations
  useEffect(() => {
    const styleId = "valentine-animations";
    if (document.getElementById(styleId)) return;

    const style = document.createElement("style");
    style.id = styleId;
    style.textContent = `
      @keyframes gradientShift {
        0% { background-position: 0% 50%; }
        50% { background-position: 100% 50%; }
        100% { background-position: 0% 50%; }
      }
      
      @keyframes float {
        0%, 100% { transform: translate(0, 0) rotate(0deg); }
        50% { transform: translate(30px, -30px) rotate(180deg); }
      }
      
      @keyframes floatUp {
        0% {
          transform: translateY(0) rotate(0deg);
          opacity: 0.7;
        }
        100% {
          transform: translateY(-100vh) rotate(360deg);
          opacity: 0;
        }
      }
      
      @keyframes sparkle {
        0%, 100% {
          opacity: 0;
          transform: scale(0);
        }
        50% {
          opacity: 1;
          transform: scale(1.5);
        }
      }
      
      @keyframes cardEntrance {
        0% {
          opacity: 0;
          transform: scale(0.8) translateY(30px);
        }
        100% {
          opacity: 1;
          transform: scale(1) translateY(0);
        }
      }
      
      @keyframes heartbeat {
        0%, 100% {
          transform: scale(1);
        }
        25% {
          transform: scale(1.1);
        }
        50% {
          transform: scale(1);
        }
        75% {
          transform: scale(1.15);
        }
      }
      
      @keyframes celebrate {
        0%, 100% {
          transform: rotate(0deg) scale(1);
        }
        25% {
          transform: rotate(-10deg) scale(1.1);
        }
        75% {
          transform: rotate(10deg) scale(1.1);
        }
      }
      
      @keyframes confettiFall {
        0% {
          transform: translateY(-100px) rotate(0deg);
          opacity: 1;
        }
        100% {
          transform: translateY(600px) rotate(720deg);
          opacity: 0;
        }
      }
      
      .valentine-yes-button:hover {
        filter: brightness(1.15);
        box-shadow: 0 20px 40px rgba(255,107,157,0.6), 0 5px 15px rgba(255,107,157,0.4);
      }
      
      .valentine-yes-button:active {
        transform: scale(0.95);
      }
      
      @media (max-width: 768px) {
        .valentine-card {
          padding: 40px 30px !important;
          min-width: auto !important;
          max-width: 100% !important;
          border-radius: 24px !important;
        }
        
        .valentine-heading {
          font-size: 28px !important;
        }
        
        .valentine-question {
          font-size: 18px !important;
          margin-bottom: 32px !important;
        }
        
        .valentine-success {
          font-size: 18px !important;
        }
        
        .valentine-heart-icon {
          font-size: 50px !important;
        }
        
        .valentine-celebration-icon {
          font-size: 60px !important;
        }
        
        .valentine-actions {
          gap: 24px !important;
          flex-direction: column;
        }
      }
      
      @media (max-width: 480px) {
        .valentine-card {
          padding: 30px 20px !important;
        }
        
        .valentine-heading {
          font-size: 24px !important;
        }
        
        .valentine-question {
          font-size: 16px !important;
        }
      }
      
      /* Prevent text selection on mobile for better UX */
      @media (max-width: 768px) {
        .valentine-card {
          -webkit-tap-highlight-color: transparent;
          -webkit-touch-callout: none;
          user-select: none;
        }
        
        .valentine-yes-button,
        .valentine-no-button {
          -webkit-tap-highlight-color: rgba(255, 107, 157, 0.3);
          touch-action: manipulation;
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      const existingStyle = document.getElementById(styleId);
      if (existingStyle) {
        existingStyle.remove();
      }
    };
  }, []);

  // Generate floating hearts (fewer on mobile for performance)
  useEffect(() => {
    const heartEmojis = ["💖", "💕", "💗", "💓", "💝", "💘", "❤️", "🧡", "💛"];
    const heartCount = isMobile ? 8 : 15;
    const newHearts = Array.from({ length: heartCount }, (_, i) => ({
      id: i,
      emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)],
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: 8 + Math.random() * 4,
      size: 20 + Math.random() * 15,
    }));
    setHearts(newHearts);
  }, [isMobile]);

  // Cleanup animation frame on unmount
  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  const moveNoButton = (e) => {
    if (!cardRef.current || !noButtonRef.current) return;

    // Throttle updates to ~60fps for smoother animation
    const now = performance.now();
    if (now - lastUpdateTimeRef.current < 16) {
      return;
    }
    lastUpdateTimeRef.current = now;

    // Cancel any pending animation frame
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }

    // Use requestAnimationFrame for smooth updates
    animationFrameRef.current = requestAnimationFrame(() => {
      if (!cardRef.current || !noButtonRef.current) return;

      const cardRect = cardRef.current.getBoundingClientRect();
      const buttonRect = noButtonRef.current.getBoundingClientRect();
      
      // Support both mouse and touch events
      const clientX = e.clientX || (e.touches && e.touches[0]?.clientX) || 0;
      const clientY = e.clientY || (e.touches && e.touches[0]?.clientY) || 0;
      
      // Get position relative to card
      const mouseX = clientX - cardRect.left;
      const mouseY = clientY - cardRect.top;
      
      // Get button center position relative to card
      const buttonCenterX = buttonRect.left - cardRect.left + buttonRect.width / 2;
      const buttonCenterY = buttonRect.top - cardRect.top + buttonRect.height / 2;
      
      // Calculate distance from pointer to button center
      const dx = mouseX - buttonCenterX;
      const dy = mouseY - buttonCenterY;
      const distance = Math.sqrt(dx * dx + dy * dy);
      
      // Adjust thresholds for mobile
      const closeThreshold = isMobile ? 100 : 150;
      const mediumThreshold = isMobile ? 200 : 300;
      const repulsionDistance = isMobile ? 150 + Math.random() * 50 : 200 + Math.random() * 100;
      
      // Increase movement range significantly (larger area)
      const maxX = cardRef.current.offsetWidth * 0.8;
      const maxY = cardRef.current.offsetHeight * 0.8;
      
      // If pointer is close to button, move it away aggressively
      if (distance < closeThreshold) {
        // Move button away from pointer direction
        const angle = Math.atan2(dy, dx);
        
        let newX = Math.cos(angle) * repulsionDistance;
        let newY = Math.sin(angle) * repulsionDistance;
        
        // Clamp to boundaries
        newX = Math.max(-maxX, Math.min(maxX, newX));
        newY = Math.max(-maxY, Math.min(maxY, newY));
        
        setNoOffset({ x: newX, y: newY });
      } else if (distance < mediumThreshold) {
        // Medium distance - move away but less aggressively
        const angle = Math.atan2(dy, dx);
        const mediumRepulsion = isMobile ? 80 + Math.random() * 30 : 100 + Math.random() * 50;
        
        let newX = Math.cos(angle) * mediumRepulsion;
        let newY = Math.sin(angle) * mediumRepulsion;
        
        newX = Math.max(-maxX, Math.min(maxX, newX));
        newY = Math.max(-maxY, Math.min(maxY, newY));
        
        setNoOffset({ x: newX, y: newY });
      }
      // If pointer is far away, don't update to reduce unnecessary re-renders
    });
  };

  return (
    <div style={styles.page}>
      {/* Animated gradient background */}
      <div style={styles.glow} />
      <div style={styles.glow2} />
      
      {/* Floating hearts */}
      {hearts.map((heart) => (
        <div
          key={heart.id}
          style={{
            ...styles.floatingHeart,
            left: `${heart.left}%`,
            fontSize: `${heart.size}px`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
          }}
        >
          {heart.emoji}
        </div>
      ))}

      {/* Sparkles (fewer on mobile for performance) */}
      {[...Array(isMobile ? 10 : 20)].map((_, i) => (
        <div
          key={i}
          style={{
            ...styles.sparkle,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
          }}
        />
      ))}

      <div className="valentine-card" style={styles.card} ref={cardRef}>
        {!accepted ? (
          <>
            <div className="valentine-heart-icon" style={styles.heartIcon}>💖</div>
            <h1 className="valentine-heading" style={styles.heading}>Happy Valentine's Day</h1>
            <p className="valentine-question" style={styles.question}>Will you be my Valentine?</p>

            <div 
              className="valentine-actions"
              style={styles.actions}
              onMouseMove={(e) => {
                // Only move button if mouse is in the actions area and not over Yes button
                // Don't move if No button was already clicked
                if (noButtonRef.current && !isMobile && !noButtonClicked) {
                  const buttonRect = noButtonRef.current.getBoundingClientRect();
                  const mouseX = e.clientX;
                  const mouseY = e.clientY;
                  
                  // Check if mouse is within 200px of the No button
                  const distance = Math.sqrt(
                    Math.pow(mouseX - (buttonRect.left + buttonRect.width / 2), 2) +
                    Math.pow(mouseY - (buttonRect.top + buttonRect.height / 2), 2)
                  );
                  
                  if (distance < 200) {
                    moveNoButton(e);
                  }
                }
              }}
              onTouchMove={(e) => {
                // Handle touch movement for mobile
                // Don't move if No button was already clicked
                if (noButtonRef.current && isMobile && !noButtonClicked) {
                  moveNoButton(e);
                }
              }}
            >
              <button
                className="valentine-yes-button"
                style={{
                  ...styles.yes,
                  ...(isMobile && styles.yesMobile)
                }}
                onClick={() => setAccepted(true)}
                onMouseEnter={(e) => {
                  if (!isMobile) {
                    e.currentTarget.style.transform = "scale(1.1)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isMobile) {
                    e.currentTarget.style.transform = "scale(1)";
                  }
                }}
              >
                Yes 💕
              </button>

              <button
                ref={noButtonRef}
                className="valentine-no-button"
                style={{
                  ...(noButtonClicked ? styles.yes : styles.no),
                  ...(isMobile && (noButtonClicked ? styles.yesMobile : styles.noMobile)),
                  transform: noButtonClicked ? "scale(1)" : `translate(${noOffset.x}px, ${noOffset.y}px)`,
                  transition: noButtonClicked ? "all 0.3s ease" : "transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                }}
                onMouseEnter={(e) => {
                  if (!noButtonClicked) {
                    moveNoButton(e);
                  }
                }}
                onMouseMove={(e) => {
                  if (!noButtonClicked) {
                    moveNoButton(e);
                  }
                }}
                onTouchStart={(e) => {
                  if (!noButtonClicked) {
                    moveNoButton(e);
                  }
                }}
                onTouchMove={(e) => {
                  if (!noButtonClicked) {
                    moveNoButton(e);
                  }
                }}
                onClick={(e) => {
                  e.preventDefault();
                  if (!noButtonClicked) {
                    // Fool them by changing No to Yes and accepting
                    setNoButtonClicked(true);
                    // Reset position immediately
                    setNoOffset({ x: 0, y: 0 });
                    // Trigger acceptance after a brief delay for the visual change
                    setTimeout(() => {
                      setAccepted(true);
                    }, 300);
                  }
                }}
              >
                {noButtonClicked ? "Yes 💕" : "No"}
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="valentine-celebration-icon" style={styles.celebrationIcon}>🎉</div>
            <h1 className="valentine-heading" style={styles.heading}>💘 It's a date!</h1>
            <p className="valentine-success" style={styles.success}>
              I knew you'd say yes. <br />
              Happy Valentine's Day 🥰
            </p>
            <div style={styles.confetti}>
              {[...Array(30)].map((_, i) => (
                <div
                  key={i}
                  style={{
                    ...styles.confettiPiece,
                    left: `${Math.random() * 100}%`,
                    animationDelay: `${Math.random() * 2}s`,
                    backgroundColor: [
                      "#ff6b9d",
                      "#ffc93c",
                      "#ff9ff3",
                      "#54e346",
                      "#5dade2",
                    ][Math.floor(Math.random() * 5)],
                  }}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const styles = {
  page: {
    height: "100vh",
    minHeight: "-webkit-fill-available",
    background: "linear-gradient(135deg, #667eea 0%, #764ba2 25%, #f093fb 50%, #4facfe 75%, #00f2fe 100%)",
    backgroundSize: "400% 400%",
    animation: "gradientShift 15s ease infinite",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
    position: "relative",
    overflow: "hidden",
    padding: "20px",
    boxSizing: "border-box",
  },

  glow: {
    position: "absolute",
    width: "800px",
    height: "800px",
    background: "radial-gradient(circle, rgba(255,255,255,0.5), transparent)",
    filter: "blur(120px)",
    top: "-200px",
    left: "-200px",
    animation: "float 8s ease-in-out infinite",
  },

  glow2: {
    position: "absolute",
    width: "600px",
    height: "600px",
    background: "radial-gradient(circle, rgba(255,182,193,0.4), transparent)",
    filter: "blur(100px)",
    bottom: "-150px",
    right: "-150px",
    animation: "float 10s ease-in-out infinite reverse",
  },

  floatingHeart: {
    position: "absolute",
    bottom: "-50px",
    opacity: 0.7,
    animation: "floatUp linear infinite",
    pointerEvents: "none",
    filter: "drop-shadow(0 0 10px rgba(255,182,193,0.5))",
  },

  sparkle: {
    position: "absolute",
    width: "4px",
    height: "4px",
    background: "white",
    borderRadius: "50%",
    animation: "sparkle 3s ease-in-out infinite",
    pointerEvents: "none",
    boxShadow: "0 0 10px 2px rgba(255,255,255,0.8)",
  },

  card: {
    background: "rgba(255, 255, 255, 0.85)",
    backdropFilter: "blur(30px)",
    borderRadius: "32px",
    padding: "60px 70px",
    minWidth: "420px",
    maxWidth: "500px",
    width: "100%",
    textAlign: "center",
    boxShadow: "0 40px 80px rgba(0,0,0,0.2), 0 0 0 1px rgba(255,255,255,0.3) inset",
    position: "relative",
    animation: "cardEntrance 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)",
    border: "1px solid rgba(255,255,255,0.5)",
    zIndex: 10,
  },

  heartIcon: {
    fontSize: "60px",
    animation: "heartbeat 1.5s ease-in-out infinite",
    marginBottom: "10px",
    filter: "drop-shadow(0 0 20px rgba(255,105,180,0.5))",
  },

  celebrationIcon: {
    fontSize: "70px",
    animation: "celebrate 0.6s ease-in-out infinite",
    marginBottom: "10px",
  },

  heading: {
    fontSize: "38px",
    fontWeight: 700,
    background: "linear-gradient(135deg, #ff6b9d, #c44569, #f8b500)",
    WebkitBackgroundClip: "text",
    WebkitTextFillColor: "transparent",
    backgroundClip: "text",
    marginBottom: "16px",
    textShadow: "0 2px 10px rgba(255,105,157,0.3)",
    letterSpacing: "-0.5px",
  },

  question: {
    fontSize: "22px",
    color: "#555",
    marginBottom: "48px",
    fontWeight: 500,
    letterSpacing: "0.3px",
  },

  success: {
    fontSize: "22px",
    color: "#444",
    lineHeight: 1.8,
    marginTop: "20px",
    fontWeight: 500,
  },

  actions: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "40px",
    flexWrap: "wrap",
  },

  yes: {
    padding: "16px 42px",
    fontSize: "20px",
    fontWeight: 600,
    borderRadius: "999px",
    border: "none",
    background: "linear-gradient(135deg, #ff6b9d, #ff8fab, #ffa8c5)",
    color: "white",
    cursor: "pointer",
    boxShadow: "0 15px 35px rgba(255,107,157,0.5), 0 5px 15px rgba(255,107,157,0.3)",
    transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)",
    position: "relative",
    overflow: "hidden",
    textShadow: "0 2px 4px rgba(0,0,0,0.2)",
  },

  no: {
    padding: "16px 42px",
    fontSize: "20px",
    fontWeight: 600,
    borderRadius: "999px",
    border: "none",
    background: "linear-gradient(135deg, #e0e0e0, #f5f5f5)",
    color: "#555",
    cursor: "pointer",
    transition: "transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
    willChange: "transform",
  },

  confetti: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    overflow: "hidden",
    borderRadius: "32px",
  },

  confettiPiece: {
    position: "absolute",
    width: "10px",
    height: "10px",
    animation: "confettiFall 3s ease-in-out infinite",
  },

  // Mobile-specific styles
  yesMobile: {
    padding: "18px 36px",
    fontSize: "18px",
    minHeight: "48px",
    minWidth: "120px",
  },

  noMobile: {
    padding: "18px 36px",
    fontSize: "18px",
    minHeight: "48px",
    minWidth: "120px",
  },
};
