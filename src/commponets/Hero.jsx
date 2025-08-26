import { FiShoppingCart } from "react-icons/fi";
import { FaFacebookF } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { AiOutlineYoutube } from "react-icons/ai";
import dp from "../assets/dp.jpg";
function Hero() {
  return (
    <div className="absolute  top-20 left-0 w-full h-full flex flex-col items-center justify-center z-40 overflow-hidden ">
      <div className=" w-full h-[40%] flex flex-row items-center justify-center overflow-hidden relative mt-[230px] md:mt-0">
        <div className=" flex md:flex-col justify-center w-[100%] md:w-[50%] h-[100%] md:h-full  text-white px-10 py-10 whitespace-nowrap md:whitespace-normal mt-[200px] md:mt-0 ">
          <h1 className="text-[20px] md:text-[45px] font-light leading-tight md:leading-[3.5rem]">
            Ignite your Pulse <br /> with
            <span className="text-[20px] md:text-[45px]  font-bold font-kaushan text-lime-400">
              CAFFEINE
            </span>
          </h1>
          <h2 className="py-[10px] hidden md:flex">Monster Engery</h2>
          <button className="hidden md:inline-flex cursor-pointer rounded-full px-20 whitespace-nowrap py-3 max-w-[150px] text-white font-bold bg-white/5 backdrop-blur-md border border-gray-400 items-center justify-center gap-2">
            <FiShoppingCart />
            SHOP NOW
          </button>
        </div>
        <div className=" w-[50%] h-full hidden md:flex items-center justify-end gap-4 ml-[-20px]  text-white ">
          <div className="bg-white/5 backdrop-blur-md border-1 border-gray-400 rounded-full px-[13px] py-[5px]">
            1
          </div>
          <div className="bg-white/5 backdrop-blur-md border-1 border-gray-400 rounded-full px-[11px] py-[7px] ">
            45
          </div>
          <div className="bg-white/5 backdrop-blur-md border-1 border-gray-400 rounded-full px-[11px] py-[7px]">
            30
          </div>
          <div className="bg-white/5 backdrop-blur-md border-1 border-gray-400 rounded-full px-[10px] py-[7px]">
            PM
          </div>
        </div>
      </div>
      <div className="w-full h-[60%] hidden md:flex flex-row items-center justify-between">
        <div className=" w-[50%] h-full flex flex-col items-start  py-10 px-10">
          <div className="text-white text-2xl flex flex-col gap-10 cursor-pointer">
            <span>
              <FaFacebookF />
            </span>
            <span>
              <FaXTwitter />
            </span>
            <span>
              <FaInstagram />
            </span>
            <span>
              <AiOutlineYoutube />
            </span>
          </div>
        </div>
        <div className="w-[50%] h-full flex justify-end  py-10 px-10 relative">
          <img
            src={dp}
            alt=""
            className="w-12 h-12 rounded-full border-2 border-white z-40"
          />
          <img
            src={dp}
            alt=""
            className="w-12 h-12 rounded-full border-2 border-white -ml-4 z-30"
          />
          <img
            src={dp}
            alt=""
            className="w-12 h-12 rounded-full border-2 border-white -ml-4 z-20"
          />
          <img
            src={dp}
            alt=""
            className="w-12 h-12 rounded-full border-2 border-white -ml-4 z-10"
          />
        </div>
      </div>
    </div>
  );
}
export default Hero;
