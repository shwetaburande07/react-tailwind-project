import React, { useState, useRef } from "react";

const leftWords = [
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

const LeftColumn = ({ activeIndex, onWordClick, onWordScroll }) => {
  const [isScrolling, setIsScrolling] = useState(false);
  const [hoverIndex, setHoverIndex] = useState(null);
  const containerRef = useRef(null);

  // Audio references
  const hoverSoundRef = useRef(null);
  const scrollSoundRef = useRef(null);
  const userInteractedRef = useRef(false);

  if (!hoverSoundRef.current) {
    hoverSoundRef.current = new Audio(
      "https://assets.codepen.io/7558/click-reverb-001.mp3"
    );
    hoverSoundRef.current.volume = 0.5;
  }

  if (!scrollSoundRef.current) {
    scrollSoundRef.current = new Audio(
      "https://assets.codepen.io/7558/click-reverb-001.mp3"
    );
    scrollSoundRef.current.volume = 0.5;
  }

  const handleUserInteraction = () => {
    userInteractedRef.current = true;
    [hoverSoundRef.current, scrollSoundRef.current].forEach((sound) => {
      sound.currentTime = 0;
    });
    window.removeEventListener("click", handleUserInteraction);
    window.removeEventListener("touchstart", handleUserInteraction);
  };

  window.addEventListener("click", handleUserInteraction);
  window.addEventListener("touchstart", handleUserInteraction);

  const handleScroll = () => {
    setIsScrolling(true);

    if (userInteractedRef.current && scrollSoundRef.current) {
      scrollSoundRef.current.currentTime = 0;
      scrollSoundRef.current.play().catch(() => {});
    }

    if (onWordScroll) onWordScroll();

    clearTimeout(containerRef.current?.timeout);
    containerRef.current.timeout = setTimeout(() => setIsScrolling(false), 150);
  };

  const handleHover = (index) => {
    setHoverIndex(index);
    if (userInteractedRef.current && hoverSoundRef.current) {
      hoverSoundRef.current.currentTime = 0;
      hoverSoundRef.current.play().catch(() => {});
    }
  };

  const handleHoverLeave = () => {
    setHoverIndex(null);
  };

  return (
    <div
      ref={containerRef}
      onScroll={handleScroll}
      className="flex flex-col gap-2 text-left relative z-30 overflow-y-auto max-h-[60vh] pr-2 cursor-pointer"
    >
      {leftWords.map((word, index) => {
        const isActiveOrHoverOrScroll =
          activeIndex === index || hoverIndex === index || isScrolling;

        return (
          <div
            key={index}
            onClick={() => onWordClick(index)}
            onMouseEnter={() => handleHover(index)}
            onMouseLeave={handleHoverLeave}
            className={`relative pl-6 transition-colors duration-300 ${
              isActiveOrHoverOrScroll ? "text-white font-semibold" : "text-gray-400"
            }`}
          >
            {activeIndex === index && (
              <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full shadow-lg"></span>
            )}
            {word}
          </div>
        );
      })}
    </div>
  );
};

export default LeftColumn;
