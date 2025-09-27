import {
  MagnifyingGlassIcon,
} from '@heroicons/react/24/outline';
import { ShoppingBagIcon, UserIcon } from '@heroicons/react/24/solid';
import MobileMenu from './MobileMenu';
import { useNavigate } from 'react-router-dom';

const Header = () => {

  const navigate = useNavigate();
  return (
    <>
      <div className='lg:hidden block'>
        <MobileMenu />
      </div>
      <div className='lg:block hidden'>
        <div className="bg-orange-600 text-white px-4 py-2 flex justify-between text-sm">
          <span>Welcome To FMART -&gt;</span>
          <button className="bg-white text-orange-600 px-3 py-1 rounded text-xs font-medium hover:bg-gray-100">
            Utility Portal
          </button>
        </div>
        <div className="flex items-center justify-between px-4 py-5 border-b border-gray-200 bg-white flex-wrap gap-4">
          {/* Logo */}
          <div className="text-2xl font-bold text-orange-700">🛍️ FMART</div>

          {/* Search Bar */}
          <div className="flex flex-1 max-w-2xl border border-gray-300 rounded-full overflow-hidden bg-white">
            <select className=" px-4 py-3 text-sm border-r border-gray-300 outline-none">
              <option>All</option>
              <option>Apparels</option>
              <option>Electronics</option>
              <option>Books</option>
            </select>
            <input
              type="text"
              placeholder="Search for products, brands and more"
              className="flex-grow px-4 py-3 outline-none text-sm"
            />
            <button className="bg-orange-600 text-white px-5 flex items-center justify-center hover:bg-orange-700">
              <MagnifyingGlassIcon className=" h-6 w-6" />
            </button>
          </div>

          {/* Icons */}
          <div className="flex gap-3">
            <div className="group rounded-full border border-gray-300 p-2 hover:bg-orange-500 cursor-pointer transition">
              <ShoppingBagIcon className="h-6 w-6 text-orange-500 group-hover:text-white transition" />
            </div>

            <div className="group rounded-full border border-gray-300 p-2 hover:bg-orange-500 cursor-pointer transition">
              <UserIcon className="h-6 w-6 text-orange-500 group-hover:text-white transition"  onClick={()=>navigate('/login')}/>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;
