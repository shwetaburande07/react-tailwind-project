import React from "react";

const FeaturedColumn = ({ activeCreativeWord }) => {
  return (
    <div className="flex flex-col items-center text-center w-full z-20 pt-10 pb-16">
      {/* Top Heading */}
      <h1 className="text-6xl font-extrabold leading-tight tracking-tight mb-3">
        <span className="block">The Creative</span>
        <span className="block">Process</span>
      </h1>

      {/* Dynamic creative word (optional) */}
      {activeCreativeWord && (
        <h2 className="text-sm font-bold mb-6">{activeCreativeWord}</h2>
      )}

      {/* Bottom Heading */}
      <h1 className="text-6xl font-extrabold leading-tight tracking-tight mt-3">
        <span className="block">Beyond</span>
        <span className="block">Thinking</span>
      </h1>
    </div>
  );
};

export default FeaturedColumn;
