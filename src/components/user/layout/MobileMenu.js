import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import React, { useState } from "react";
import { FaShoppingBag, FaUser, FaBars, FaChevronDown, FaChevronRight, FaChevronUp } from "react-icons/fa";

const MobileNavigation = () => {
    const [isMenuOpen, setMenuOpen] = useState(false);
    const [isApparelsOpen, setApparelsOpen] = useState(false);
    const [openSubMenu, setOpenSubMenu] = useState(null);

    const toggleSubMenu = (menuName) => {
        setOpenSubMenu(openSubMenu === menuName ? null : menuName);
    };

    return (
        <>
            <div className="w-full">
                {/* Top Navbar */}
                <div className="bg-white border-b px-4 py-3 flex justify-between items-center shadow-sm">
                    <img src="/logo.png" alt="Logo" className="h-6" />

                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <FaShoppingBag className="text-orange-700 text-lg" />
                            <span className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">0</span>
                        </div>

                        <FaUser className="text-orange-700 text-lg" />
                        <button onClick={() => setMenuOpen(!isMenuOpen)}>
                            <FaBars className="text-orange-700 text-xl" />
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="bg-white border-t shadow-md p-4">
                        {/* Apparels Main Toggle */}
                        <div className="mb-3">
                            <button
                                onClick={() => setApparelsOpen(!isApparelsOpen)}
                                className="w-full flex justify-between items-center text-orange-600 font-semibold text-base"
                            >
                                Apparels
                                <FaChevronDown
                                    className={`transition-transform duration-300 ${isApparelsOpen ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            {isApparelsOpen && (
                                <div className="mt-3 pl-2 space-y-3 text-sm text-gray-800 max-h-[300px] overflow-y-auto relative">
                                    {/* Arrows */}
                                    <div className="absolute top-0 left-[calc(50%-10px)] z-10">
                                        <FaChevronUp className="text-gray-400 animate-bounce" />
                                    </div>

                                    {/* For Boys */}
                                    <div>
                                        <button
                                            onClick={() => toggleSubMenu("boys")}
                                            className="flex justify-between items-center w-full"
                                        >
                                            <span className="font-semibold text-gray-700">For Boys</span>
                                            <FaChevronRight
                                                className={`transition-transform duration-300 ${openSubMenu === "boys" ? "rotate-90" : ""
                                                    }`}
                                            />
                                        </button>
                                        {openSubMenu === "boys" && (
                                            <ul className="pl-4 mt-2 space-y-1 text-gray-600">
                                                <li>Boy's Shirts</li>
                                                <li>Boy's Shorts & Dungarees</li>
                                                <li>Boy's Sweaters</li>
                                                <li>Boy's T-Shirts</li>
                                                <li>Boy's Trousers</li>
                                            </ul>
                                        )}
                                    </div>

                                    {/* For Girls */}
                                    <div>
                                        <button
                                            onClick={() => toggleSubMenu("girls")}
                                            className="flex justify-between items-center w-full"
                                        >
                                            <span className="font-semibold text-gray-700">For Girls</span>
                                            <FaChevronRight
                                                className={`transition-transform duration-300 ${openSubMenu === "girls" ? "rotate-90" : ""
                                                    }`}
                                            />
                                        </button>
                                        {openSubMenu === "girls" && (
                                            <ul className="pl-4 mt-2 space-y-1 text-gray-600">
                                                <li>Girl's Dresses</li>
                                                <li>Girl's Jeans</li>
                                                <li>Girl's T-shirt</li>
                                                <li>Girl's Tops</li>
                                            </ul>
                                        )}
                                    </div>

                                    {/* Bottom Scroll Arrow */}
                                    <div className="absolute bottom-0 left-[calc(50%-10px)] z-10">
                                        <FaChevronDown className="text-gray-400 animate-bounce" />
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Other Categories */}
                        <ul className="space-y-3 text-gray-700 font-medium">
                            <li className="hover:text-orange-500">Book & Stationery</li>
                            <li className="hover:text-orange-500">Electronics & Appliances</li>
                            <li className="hover:text-orange-500">Footwear</li>
                            <li className="hover:text-orange-500">Home & Living</li>
                            <li className="hover:text-orange-500">Home Decor</li>
                            <li className="hover:text-orange-500">Lifestyle</li>
                            <li className="hover:text-orange-500">Mobiles & Accessories</li>
                            <li className="hover:text-orange-500">Travel</li>
                        </ul>
                    </div>
                )}
            </div>
            {/* Search Bar */}

            <div className="w-full px-4 my-4">
                <div className="flex w-full max-w-3xl mx-auto border border-gray-300 rounded overflow-hidden bg-white">
                    {/* Category Select */}
                    <select className="px-3 py-3 text-sm border-r border-gray-300 outline-none bg-white">
                        <option>All</option>
                        <option>Apparels</option>
                        <option>Electronics</option>
                        <option>Books</option>
                    </select>

                    {/* Search Input */}
                    <input
                        type="text"
                        placeholder="Search for products, brands and more"
                        className="flex-grow min-w-0 px-4 py-3 outline-none text-sm"
                    />

                    {/* Search Button */}
                    <button className="bg-orange-600 text-white px-5 flex items-center justify-center hover:bg-orange-700">
                        <MagnifyingGlassIcon className="h-5 w-5" />
                    </button>
                </div>
            </div>

        </>
    );
};

export default MobileNavigation;
