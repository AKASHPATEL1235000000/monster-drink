import { useEffect, useRef } from "react";
import dp from "../assets/dp.jpg";
import monster1 from "../assets/download.jpeg";
import monster2 from "../assets/download.png";
import monster3 from "../assets/imagess.jpeg";
import monster4 from "../assets/images.jpeg";

function HomePage3() {
  const scrollRef = useRef(null);

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    let scrollAmount = 0;

    const scrollStep = () => {
      if (scrollContainer) {
        scrollAmount += 1; // speed
        if (scrollAmount >= scrollContainer.scrollWidth / 2) {
          scrollAmount = 0; // loop reset
        }
        scrollContainer.scrollLeft = scrollAmount;
      }
      requestAnimationFrame(scrollStep);
    };

    requestAnimationFrame(scrollStep);
  }, []);

  // images + flavours ek sath map karte hain
  const products = [
    { name: "Sunrise", img: monster4 },
    { name: "Zero Sugar", img: monster1 },
    { name: "Watermelon", img: monster2 },
    { name: "Mango Loco", img: monster3 },
    { name: "Ultra Blue", img: monster4 },
    { name: "Pipeline Punch", img: monster1 }, // koi repeat kar diya example ke liye
  ];

  return (
    <div className="bg-black text-white w-full min-h-screen flex flex-col items-center py-10">
      {/* Heading */}
      <div className="text-center px-5 mb-14">
        <h1 className="text-5xl md:text-7xl font-dirtybrush">WE HAVE</h1>
        <h1 className="text-6xl md:text-8xl font-dirtybrush">08</h1>
        <h1 className="text-4xl md:text-6xl font-dirtybrush relative inline-block">
          <span className="bg-lime-400 text-black px-2 rotate-[-5deg] inline-block">
            FREAKING
          </span>{" "}
          FLAVOURS
        </h1>
      </div>

      {/* Auto-Scrolling Carousel */}
      <div
        ref={scrollRef}
        className="flex overflow-hidden whitespace-nowrap w-full"
      >
        {/* Row */}
        <div className="flex gap-10 px-8">
          {products.map((item, i) => (
            <div
              key={i}
              className="
                min-w-[220px] h-[320px] 
                bg-white/10 backdrop-blur-md rounded-2xl
                flex flex-col justify-center items-center
                text-xl font-semibold cursor-pointer
                transition-transform duration-300 hover:scale-110 hover:shadow-2xl
                shadow-lg border border-white/20
              "
            >
              {/* Image fit inside box */}
              <div className="w-full h-[80%] rounded-lg overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <p className="mt-4">{item.name}</p>
            </div>
          ))}
        </div>

        {/* Duplicate Row for Infinite Scroll */}
        <div className="flex gap-10 px-8">
          {products.map((item, i) => (
            <div
              key={i}
              className="
                min-w-[220px] h-[320px] 
                bg-white/10 backdrop-blur-md rounded-2xl
                flex flex-col justify-center items-center
                text-xl font-semibold cursor-pointer
                transition-transform duration-300 hover:scale-110 hover:shadow-2xl
                shadow-lg border border-white/20
              "
            >
              <div className="w-full h-[80%] rounded-lg overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="mt-4">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HomePage3;
