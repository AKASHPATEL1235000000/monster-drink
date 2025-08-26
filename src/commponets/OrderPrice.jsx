function OrderPrice() {
  return (
    <div className="bg-[#151311] hidden md:block rounded-lg p-4 mb-4 mt-20 w-[50%] ">
      <div className="w-full cursor-pointer text-white h-[25%]  flex items-center justify-between">
        <span className=" text-[15px] ">Price Range</span>
        <span className="text-[12px] ">Reset</span>
      </div>
      <div className="w-full text-black cursor-pointer pt-2">
        <div className="flex flex-row gap-1  items-center justify-between py-1 px-1">
          <div className="bg-lime-400 px-5">$100</div>
          <div className="bg-lime-400 px-5 ">$100</div>
        </div>
        <div className="flex flex-row gap-1 items-center justify-between py-1 px-1">
          <div className="bg-lime-400 px-5">$100</div>
          <div className="bg-lime-400 px-5 ">$100</div>
        </div>
      </div>
    </div>
  );
}
export default OrderPrice;
