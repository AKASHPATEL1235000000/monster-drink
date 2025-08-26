import video from "../assets/monster engery drink.webm";
import Hero from "../commponets/Hero";
import HomePage2 from "../commponets/HomePage2";
import HomePage3 from "../commponets/HomePage3";
import HomePage4 from "../commponets/HomePage4";
import NavBar from "../commponets/NavBar";
function Home() {
  return (
    <>
      <div className="w-full h-screen overflow-hidden relative">
        <video
          src={video}
          autoPlay
          loop
          muted
          className="w-full h-full object-cover"
        ></video>

        <NavBar />
        <Hero />
      </div>

      <div className="w-full h-screen overflow-hidden relative">
        <HomePage2 />
      </div>
      <div className="w-full h-screen overflow-hidden relative">
        <HomePage3 />
      </div>
      <div className="w-full h-screen overflow-hidden relative">
        <HomePage4 />
      </div>
    </>
  );
}
export default Home;
