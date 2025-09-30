import React from "react";
import { HERO_BACKGROUND } from "@/constants";

const Hero = () => {
  return (
    <div
      className={`relative w-full h-90 bg-center bg-cover text-white`}
      style={{ backgroundImage: `url(${HERO_BACKGROUND})` }}
    >
      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/40"></div>

      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <h1 className="font-bold text-3xl md:text-5xl">
          Find your favorite place here!
        </h1>
        <p className="text-base md:text-lg mt-4">
          The best prices for over 2 million properties worldwide.
        </p>
      </div>
    </div>
  );
};

export default Hero;
