import React, { useState, useRef, useEffect } from "react";
import LeftColumn from "./LeftColumn";
import RightColumn from "./RightColumn";

const images = [
  "https://assets.codepen.io/7558/flame-glow-blur-001.jpg",
  "https://assets.codepen.io/7558/flame-glow-blur-002.jpg",
  "https://assets.codepen.io/7558/flame-glow-blur-003.jpg",
  "https://assets.codepen.io/7558/flame-glow-blur-004.jpg",
  "https://assets.codepen.io/7558/flame-glow-blur-005.jpg",
  "https://assets.codepen.io/7558/flame-glow-blur-006.jpg",
  "https://assets.codepen.io/7558/flame-glow-blur-007.jpg",
  "https://assets.codepen.io/7558/flame-glow-blur-008.jpg",
  "https://assets.codepen.io/7558/flame-glow-blur-009.jpg",
  "https://assets.codepen.io/7558/flame-glow-blur-010.jpg",
];

const creativeElements = [
  "Creative Elements",
  "Inner Stillness",
  "Deep Knowing",
  "True Expression",
  "Now Moment",
  "Deep Attention",
  "Open Exploration",
  "Calm Waiting",
  "Let Go Control",
  "Pure Essence",
];

const FixedSection = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const [direction, setDirection] = useState("up"); // up or down
  const [isAnimating, setIsAnimating] = useState(false);

  const clickSoundRef = useRef(null);
  const whooshSoundRef = useRef(null);

  useEffect(() => {
    clickSoundRef.current = new Audio(
      "https://assets.codepen.io/7558/shutter-fx-001.mp3"
    );
    whooshSoundRef.current = new Audio(
      "https://assets.codepen.io/7558/whoosh-fx-001.mp3"
    );

    clickSoundRef.current.volume = 0.7;
    whooshSoundRef.current.volume = 0.8;

    const unlockAudio = () => {
      [clickSoundRef.current, whooshSoundRef.current].forEach((sound) => {
        sound.play().catch(() => {});
        sound.pause();
        sound.currentTime = 0;
      });
      window.removeEventListener("click", unlockAudio);
      window.removeEventListener("touchstart", unlockAudio);
    };

    window.addEventListener("click", unlockAudio);
    window.addEventListener("touchstart", unlockAudio);
  }, []);

  const handleWordClick = (index) => {
    if (isAnimating || index === activeIndex) return;

    clickSoundRef.current?.play().catch(() => {});

    setDirection(index > activeIndex ? "up" : "down"); // determine slide direction
    setPrevIndex(activeIndex);
    setActiveIndex(index);
    setIsAnimating(true);

    setTimeout(() => {
      whooshSoundRef.current?.play().catch(() => {});
    }, 100);

    setTimeout(() => setIsAnimating(false), 800); // duration of transition
  };

  return (
    <div className="relative h-screen w-full bg-black text-white flex flex-col justify-between items-center overflow-hidden px-5 py-2">
      {/* Previous Image */}
      <img
        src={images[prevIndex]}
        alt="previous"
        className={`absolute inset-0 w-full h-full object-cover z-0 transform transition-transform duration-700 ease-in-out ${
          isAnimating
            ? direction === "up"
              ? "-translate-y-full"
              : "translate-y-full"
            : "translate-y-0"
        }`}
      />

      {/* Active Image */}
      <img
        src={images[activeIndex]}
        alt="active"
        className={`absolute inset-0 w-full h-full object-cover z-10 transform transition-transform duration-700 ease-in-out ${
          isAnimating
            ? direction === "up"
              ? "translate-y-0"
              : "translate-y-0"
            : "translate-y-0"
        }`}
      />

      {/* Top Heading */}
      <h1
        className="tracking-tight text-center z-20"
        style={{
          fontSize: "7vw",
          fontWeight: 550,
          lineHeight: "0.8",
          opacity: 0.85,
          marginTop: "20px",
          marginBottom: "10px",
        }}
      >
        <span className="block">The Creative</span>
        <span className="block">Process</span>
      </h1>

      {/* Columns + Dynamic Word */}
      <div className="relative flex justify-between items-center w-full max-w-7xl z-20 my-1">
        <LeftColumn activeIndex={activeIndex} onWordClick={handleWordClick} />
        <h2 className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-base sm:text-lg font-semibold text-center z-20">
          {creativeElements[activeIndex]}
        </h2>
        <RightColumn activeIndex={activeIndex} onWordClick={handleWordClick} />
      </div>

      {/* Bottom Heading */}
      <h1
        className="tracking-tight text-center z-20"
        style={{
          fontSize: "7vw",
          fontWeight: 550,
          lineHeight: "0.9",
          opacity: 0.85,
          marginTop: "-50px",
          marginBottom: "50px",
        }}
      >
        <span className="block">Beyond</span>
        <span className="block">Thinking</span>
      </h1>
    </div>
  );
};

export default FixedSection;


