import logo from "../assets/monster-logo.webp";
import { IoCartOutline } from "react-icons/io5";
import { LuMenu } from "react-icons/lu";
import { useNavigate } from "react-router-dom";

function NavBar() {
  const navigate = useNavigate();
  return (
    <div className="w-full h-20  text-white flex items-center justify-between fixed top-0 left-0 z-50">
      <div className="w-[50%] md:w-[25%] h-full flex items-center justify-start px-5 md:px-10 ">
        <img
          src={logo}
          alt="logo"
          className="w-[120px] md:w-[130px] object-cover"
        />
      </div>

      <div className="w-[50%] h-full hidden md:flex  items-center justify-center overflow-hidden">
        <div className="bg-black-100 cursor-pointer gap-10 text-white font-semibold w-[80%] h-[40px] flex items-center justify-center rounded-full border-1 border-gray-400 bg-white/5 backdrop-blur-md">
          <span onClick={() => navigate("/")}>Home</span>
          <span>Story</span>
          <span onClick={() => navigate("/order")}>Drink</span>
          <span>Orders</span>
          <span>Contacts</span>
          <span>Collab</span>
        </div>
      </div>

      <div className=" w-[50%] md:w-[25%] h-full flex items-center justify-end  px-5 md:px-10 gap-4">
        <button className="cursor-pointer bg-gradient-to-t from-lime-300 to-lime-600 text-black py-1 px-2 whitespace-nowrap md:px-5 rounded-full">
          Sign In
        </button>
        <div className="bg-gradient-to-t from-lime-300 to-lime-600 w-[30px] h-[30px] md:w-[40px] md:h-[40px] rounded-full flex items-center justify-center overflow-hidden">
          <IoCartOutline className="text-3xl  cursor-pointer  w-[20px] h-[20px]  text-black " />
        </div>
        <div className=" text-white cursor-pointer">
          <LuMenu className="w-[20px] h-[20px]" />
        </div>
      </div>
    </div>
  );
}

export default NavBar;
