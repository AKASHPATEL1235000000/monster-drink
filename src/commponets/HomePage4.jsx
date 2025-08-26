import React from "react";
import labubu from "../assets/labubu.webp";
import { FaArrowRight } from "react-icons/fa6";

function HomePage4() {
  return (
    <section className="bg-pink-200 min-h-screen flex items-center justify-between px-10 relative">
      {/* Left Image */}
      <img
        src={labubu}
        alt="Monster Character Left"
        className="w-1/3 hidden md:block  rotate-[-10deg]"
      />

      {/* Center Content */}
      <div className="text-center max-w-xl mx-auto">
        <button className="bg-purple-400 text-black font-semibold px-5 py-2 rounded-full shadow hover:bg-purple-500 transition">
          ☀ BOOST ENERGY
        </button>

        <h1 className="text-4xl md:text-6xl font-extrabold mt-6">
          TURNING FANTASIES <br /> INTO REALITY.
        </h1>

        <p className="mt-4 text-gray-700 font-medium">
          THE FULL STRENGTH OF MONSTER IS COMES FROM <br /> NATURALLY INFUSED
          TAURINE.
        </p>

        <button className="mt-6 px-6 py-3 bg-white border-2 border-brown-700 text-brown-700 rounded-full flex items-center gap-2 mx-auto hover:bg-brown-700 hover:text-white transition">
          Drink it up <FaArrowRight size={20} />
        </button>
      </div>

      {/* Right Image */}
      <img
        src={labubu}
        alt="Monster Character Right"
        className="w-1/3 hidden md:block  rotate-[10deg]"
      />
    </section>
  );
}

export default HomePage4;
