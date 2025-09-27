import React from "react" ;
import { useNavigate } from "react-router-dom";

const NavigationBar = () => {
const navigate = useNavigate();

  return (
    <nav className=" lg:block hidden bg-white border-b  border-gray-200 px-6 py-3 relative z-50">
      <ul className="flex justify-center items-center space-x-6 font-medium text-sm text-gray-700">
        <li className="relative group"  onClick={()=>navigate('/product_list')}>
          <button className="text-orange-600 font-semibold">Apparels</button>
          <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 absolute top-full left-0 w-[900px] bg-white shadow-xl border  p-6 grid grid-cols-5 gap-6 z-50 transition-opacity duration-200">
            <div>
              <h4 className="text-orange-600 font-semibold mb-2 cursor-pointer">For Boys</h4>
              <ul className="space-y-1 text-sm text-gray-700 cursor-pointer">
                <li>Boy's Shirts</li>
                <li>Boy's Shorts & Dungarees</li>
                <li>Boy's Sweaters</li>
                <li>Boy's T-Shirts</li>
                <li>Boy's Trousers</li>
              </ul>
            </div>

            <div>
              <h4 className="text-orange-600 font-semibold mb-2">For Girls</h4>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>Girl's Dresses</li>
                <li>Girl's Jeans</li>
                <li>Girl's T-shirt</li>
                <li>Girl's Tops</li>
              </ul>
            </div>

            <div>
              <h4 className="text-orange-600 font-semibold mb-2">For Men</h4>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>Ethnic Wear</li>
                <li>Formal Shirts</li>
                <li>Jackets</li>
                <li>Jeans</li>
                <li>Sweatshirts</li>
                <li>T-Shirts</li>
                <li>Trousers</li>
              </ul>
            </div>

            <div>
              <h4 className="text-orange-600 font-semibold mb-2">For Women</h4>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>Kurta & Suits</li>
                <li>Leggings</li>
                <li>Sarees</li>
                <li>Shirts</li>
                <li>Sweatshirts</li>
                <li>T-Shirts</li>
                <li>Tops</li>
              </ul>
            </div>
        
            <div>
              <h4 className="text-orange-600 font-semibold mb-2">Textile</h4>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>Pant Piece</li>
                <li>Shirt Pant Combo</li>
                <li>Shirt Piece</li>
              </ul>
            </div>
          </div>
        </li>

        {/* Other menu items */}
        <li className="hover:text-orange-500 cursor-pointer">Book & Stationery</li>
        <li className="hover:text-orange-500 cursor-pointer">Electronic And Appliances</li>
        <li className="hover:text-orange-500 cursor-pointer">Footwear</li>
        <li className="hover:text-orange-500 cursor-pointer">Home & Living</li>
        <li className="hover:text-orange-500 cursor-pointer">Home Decor</li>
        <li className="hover:text-orange-500 cursor-pointer">Life Style</li>
        <li className="hover:text-orange-500 cursor-pointer">Mobiles & Accessories</li>
        <li className="hover:text-orange-500 cursor-pointer">Travel</li>
      </ul>
    </nav>
  );
};

export default NavigationBar;
