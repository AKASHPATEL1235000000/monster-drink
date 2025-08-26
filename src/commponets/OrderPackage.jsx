function OrderPackage() {
  return (
    <div className="bg-[#151311] hidden md:block rounded-lg p-4 mb-4 mt-20 w-[50%] text-white">
      <h2 className="text-lg font-bold mb-2">Flavor</h2>
      <div className="flex flex-col gap-2 text-sm cursor-pointer">
        <label>
          <input type="checkbox" className="mr-2" /> Original
        </label>
        <label>
          <input type="checkbox" className="mr-2" /> Mango Loco
        </label>
        <label>
          <input type="checkbox" className="mr-2" /> Ultra Sunrise
        </label>
        <label>
          <input type="checkbox" className="mr-2" /> Zero Sugar
        </label>
        <label>
          <input type="checkbox" className="mr-2" /> Watermelon
        </label>
      </div>
    </div>
  );
}
export default OrderPackage;
