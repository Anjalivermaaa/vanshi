import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [response, setResponse] = useState(null);
  const [noButtonPosition, setNoButtonPosition] = useState({ top: '50%', left: '60%' });
  const [noCount, setNoCount] = useState(0);
  const [showWarning, setShowWarning] = useState(false);
  const [showConsequences, setShowConsequences] = useState(false);
  const [showThreateningPopup, setShowThreateningPopup] = useState(false);
  const [isNoButtonDisabled, setIsNoButtonDisabled] = useState(false);
  const [popupCountdown, setPopupCountdown] = useState(5);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const audioRef = useRef(null);
  const videoRef = useRef(null);

  useEffect(() => {
    let timer;
    if (showThreateningPopup && popupCountdown > 0) {
      timer = setTimeout(() => {
        setPopupCountdown(popupCountdown - 1);
      }, 1000);
    } else if (popupCountdown === 0) {
      setShowThreateningPopup(false);
      setPopupCountdown(5);
    }
    return () => clearTimeout(timer);
  }, [showThreateningPopup, popupCountdown]);

  // Cleanup audio and video on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (videoRef.current) {
        videoRef.current.pause();
        videoRef.current = null;
      }
    };
  }, []);

  const handleYes = () => {
    setResponse('yes');
    // Play song when yes is clicked
    setTimeout(() => {
      if (audioRef.current) {
        audioRef.current.play()
          .then(() => setIsPlaying(true))
          .catch(error => console.log("Audio playback failed:", error));
      }
      // Play video when yes is clicked
      if (videoRef.current) {
        videoRef.current.play()
          .catch(error => console.log("Video playback failed:", error));
      }
    }, 100);
  };

  const handleNo = () => {
    if (noCount < 9) {
      setNoCount(noCount + 1);
      setShowWarning(true);
      
      // Mobile-friendly random positions
      const randomTop = Math.random() * 60 + 20; // 20% to 80%
      const randomLeft = Math.random() * 60 + 20; // 20% to 80%
      setNoButtonPosition({ top: `${randomTop}%`, left: `${randomLeft}%` });
      
      if (noCount >= 2) {
        setShowConsequences(true);
      }
      
      setTimeout(() => setShowWarning(false), 2000);
    } 
    
    if (noCount === 9) {
      setIsNoButtonDisabled(true);
      setShowThreateningPopup(true);
      setNoCount(10);
    }
  };

  const resetApp = () => {
    // Stop song when resetting
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setIsPlaying(false);
    }
    // Stop video when resetting
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
    setResponse(null);
    setNoCount(0);
    setNoButtonPosition({ top: '50%', left: '60%' });
    setShowWarning(false);
    setShowConsequences(false);
    setShowThreateningPopup(false);
    setIsNoButtonDisabled(false);
    setPopupCountdown(5);
  };

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const noMessages = [
    "No 😢",
    "Are you sure? 🥺",
    "Really? Think again! 💕",
    "But we're sisters! 🌸",
    "Last chance! 💖",
    "Okay, you asked for it! 😈",
    "Warning level: MAXIMUM! ⚠️",
    "Consequences incoming! 👻",
    "👀 I'm watching you...",
    "🔮 FINAL WARNING!",
    "🚫 DISABLED 🚫"
  ];

  const consequenceMessages = [
    "First warning! Say Yes or else...",
    "⚡ Second warning! The button is getting angry!",
    "🔥 Final warning! Something bad will happen!",
    "💀 You've been warned! Now face the consequences!",
    "👻 BOO! I'll haunt your dreams until you say Yes!",
    "🌧️ It's going to rain on your birthday!",
    "🍦 Your ice cream will always melt too fast!",
    "📱 Your phone battery will die at 1%!",
    "☕ Your coffee will always be too hot or too cold!",
    "🎮 You'll never beat the final boss!"
  ];

  if (response === 'yes') {
    return (
      <div className="container">
        {/* Audio element for the song */}
        <audio 
          ref={audioRef} 
          loop 
          preload="auto"
          onEnded={() => setIsPlaying(false)}
        >
          <source src="/music/tenu-trimmed.mp3" type="audio/mpeg" />
          Your browser does not support the audio element.
        </audio>
        
        <div className="card celebration">
          <h1>🎉 YAY! 🎉</h1>
          
          {/* Music Player Controls */}
          <div className="music-player">
            <button className="music-btn" onClick={togglePlay}>
              {isPlaying ? '⏸️ Pause Song' : '▶️ Play Song'}
            </button>
            <span className="song-name">♪ Tenu Sang Rakhna ♪</span>
          </div>
          
          {/* Video of both of us - MUTED */}
          <div className="video-frame-large celebration-video-frame">
            <img 
              src="/img/vanshi-2.jpg"
              className="celebration-video"
              
            />
            <div className="video-overlay">
              <span>❤️</span>
              <span>💕</span>
              <span>❤️</span>
            </div>
          </div>
          
          <div className="hearts-animation">
            {[...Array(20)].map((_, i) => (
              <span key={i} className="floating-heart" style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
                fontSize: `${Math.random() * 2 + 1}rem`
              }}>❤️</span>
            ))}
          </div>
          
          <h2>Best Sisters Forever! 👯‍♀️</h2>
          
          <div className="lyrics-container">
            <p className="lyrics">
              "Dariya de agge ambar jhuk jaawe<br />
              Tenu sang rakhna<br />
              Taara na disse ya chann kho jaawe<br />
              Tenu sang rakhna"<br />
              <span className="lyrics-meaning">~ I'll always keep you with me, every moment ❤️</span>
            </p>
          </div>
          
          <p className="message">
            I'm so happy! We'll be sisters forever and ever!<br />
            Through good times and bad, I'll always be here for you! 💝
          </p>
          
          <button className="reset-btn" onClick={resetApp}>
            Start Over
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card question">
        <h1>💝 Will You Be My Sister Forever? 💝</h1>
        
        {/* Photo of us instead of emoji */}
        <div className="photo-frame">
          <img 
            src="/img/vanshii.jpg" 
            alt="You and Me" 
            className="sister-photo"
          />
          <div className="photo-hearts">
            <span>❤️</span>
            <span>💕</span>
            <span>❤️</span>
          </div>
        </div>
        
        <p className="question-message">
          Having you as a sister would make me the happiest person!<br />
          We'll share secrets, have sleepovers, and create amazing memories together! ✨
        </p>
        
        {/* Threatening Popup - Mobile Responsive */}
        {showThreateningPopup && (
          <div className="popup-overlay">
            <div className="threatening-popup">
              <div className="popup-header">
                <span className="skull">💀</span>
                <span className="warning-title">FINAL WARNING!</span>
                <span className="skull">💀</span>
              </div>
              
              <div className="popup-content">
                <p className="threatening-message">
                  CLICK YES NOW!
                </p>
                <p className="threatening-message-small">
                  or else I will find you... 👁️👄👁️
                </p>
                
                <div className="countdown-timer">
                  <div className="timer-circle">
                    <span className="timer-number">{popupCountdown}</span>
                  </div>
                  <p className="timer-text">seconds remaining...</p>
                </div>
                
                <div className="threatening-eyes">
                  <span className="eye">👁️</span>
                  <span className="eye">👁️</span>
                </div>
                
                <p className="creepy-message">
                  I'm watching you from the shadows...<br />
                  Say Yes or face the consequences! 🌚
                </p>
              </div>
              
              <div className="popup-buttons">
                <button className="popup-yes-btn" onClick={handleYes}>
                  YES! I'LL BE YOUR SISTER! 💖
                </button>
                <button 
                  className="popup-no-btn" 
                  onClick={() => {
                    setShowThreateningPopup(false);
                    setPopupCountdown(5);
                  }}
                >
                  No (I'm brave) 😰
                </button>
              </div>
              
              <p className="popup-footer">
                This popup will self-destruct in {popupCountdown} seconds... 
                {popupCountdown <= 2 && " 👻 RUN!"}
              </p>
            </div>
          </div>
        )}
        
        {/* Warning Message */}
        {showWarning && !showThreateningPopup && (
          <div className={`warning-message ${noCount > 5 ? 'critical-warning' : ''}`}>
            <span className="warning-icon">⚠️</span>
            <span className="warning-text">
              {noCount <= 5 
                ? consequenceMessages[Math.min(noCount - 1, 4)] 
                : consequenceMessages[Math.min(noCount - 1, 9)]}
            </span>
          </div>
        )}
        
        {/* Consequences Area */}
        {showConsequences && !showThreateningPopup && (
          <div className="consequences-area">
            <div className="consequences-header">
              👻 CONSEQUENCES OF SAYING NO 👻
            </div>
            <div className="consequences-list">
              <p>😈 I'll tell everyone you're batamizzz!</p>
              <p>🙂‍↕️ No more kinder joys for you!</p>
              <p>😏 No more gol gappa treats for you!</p>
              <p>😒 No more Gediaaaa!</p>
              <p>😤 Ab tum dekhooooooooooooo!</p>
            </div>
          </div>
        )}
        
        <div className="buttons-container">
          <button className="yes-btn" onClick={handleYes}>
            Yes! Forever! 💖
          </button>
          
          <button 
            className={`no-btn ${noCount > 3 ? 'angry-btn' : ''} ${noCount > 7 ? 'very-angry-btn' : ''} ${isNoButtonDisabled ? 'disabled-btn' : ''}`} 
            onClick={handleNo}
            disabled={isNoButtonDisabled}
            style={{
              position: 'absolute',
              top: noButtonPosition.top,
              left: noButtonPosition.left,
              transition: 'all 0.3s ease',
              cursor: isNoButtonDisabled ? 'not-allowed' : 'pointer',
              opacity: isNoButtonDisabled ? 0.5 : 1,
            }}
          >
            {isNoButtonDisabled ? '🚫 NO BUTTON DISABLED 🚫' : noMessages[Math.min(noCount, noMessages.length - 1)]}
          </button>
        </div>
        
        {noCount > 0 && !showThreateningPopup && (
          <div className="no-counter">
            <p>Attempts to say No: {noCount}/10</p>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${Math.min(noCount * 10, 100)}%` }}
              ></div>
            </div>
            {noCount >= 8 && (
              <p className="urgent-message">
                ⚠️ ONLY {10 - noCount} ATTEMPT{(10 - noCount) !== 1 ? 'S' : ''} LEFT! ⚠️
              </p>
            )}
          </div>
        )}
        
        {isNoButtonDisabled && !showThreateningPopup && (
          <div className="disabled-message">
            <p>🚫 The No button has been destroyed! 🚫</p>
            <p className="small-text">There's only one choice now... Say YES! 💖</p>
            <button className="emergency-yes-btn" onClick={handleYes}>
              Click Here to Say YES! 💝
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;