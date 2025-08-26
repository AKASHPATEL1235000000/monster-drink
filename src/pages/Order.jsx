import NavBar from "../commponets/NavBar";
import OrderFlaver from "../commponets/OrderFlaver";
import OrderPackage from "../commponets/OrderPackage";
import OrderPrice from "../commponets/OrderPrice";
import OrderType from "../commponets/OrderType";

function Order() {
  return (
    <div className="bg-black min-h-screen text-white flex flex-col overflow-scroll scrollbar-hide ">
      {/* Navbar */}
      <NavBar />

      <div className=" w-full h-screen flex flex-col ">
        {/* left content  */}
        <div className="w-[30%] h-full px-3 pt-3 flex flex-col">
          <div>
            <OrderFlaver />
          </div>
          <div className="mt-[-80px]">
            <OrderType />
          </div>
          <div className="mt-[-80px]">
            <OrderPackage />
          </div>
          <div className="mt-[-80px]">
            <OrderPrice />
          </div>
        </div>
        {/* Right Main Content */}
        <div className="bg-red-950 w-[70%] h-full"></div>
      </div>
    </div>
  );
}

export default Order;
