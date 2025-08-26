function HomePage2() {
  return (
    <div className="bg-black min-h-screen w-full text-white flex flex-col items-center justify-center px-4">
      {/* Top Text */}
      <h1 className="text-3xl md:text-6xl font-dirty font-bold text-center leading-tight ">
        STIR UP YOUR <br />
        FEARLESS PAST AND
      </h1>

      {/* Fire Up Highlight */}
      <span className="text-3xl md:text-6xl font-dirty bg-lime-500 text-black px-4 py-1 inline-block rotate-[-2deg] mt-4">
        FIRE UP
      </span>

      {/* Bottom Text */}
      <h2 className="text-2xl md:text-6xl font-bold font-dirty-brush text-center leading-tight mt-6">
        YOUR FUTURE WITH EVERY <br />
        GULP OF PERFECT CAFFEINE
      </h2>
    </div>
  );
}

export default HomePage2;
