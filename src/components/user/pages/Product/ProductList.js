import React, { useState } from "react";
import Header from "../../layout/Header";
import NavigationBar from "../../layout/Navigationbar";
import Footer from "../../layout/Footer";
import { useNavigate } from "react-router-dom";

const products = [
    {
        id: 1,
        name: "Fort Worth Cotton Traditional Men's Kurta Shirt - Pack of 2",
        image: "https://m.media-amazon.com/images/I/41j0OdTZR8L._SX342_SY445_.jpg",
        offerPrice: 498,
        originalPrice: 1999,
        discount: 75,
    },
    {
        id: 2,
        name: "Symbol Men's Mid Length Kurta",
        image: "https://m.media-amazon.com/images/I/51w79abTiXL._SX466_.jpg",
        offerPrice: 449,
        originalPrice: 1999,
        discount: 78,
    },
    // Add more sample products here
];


const FilterSection = ({ title, children }) => {
    const [open, setOpen] = useState(true);
    return (
        <div className="border-b pb-2">
            <button
                onClick={() => setOpen(!open)}
                className="flex justify-between items-center w-full font-semibold py-2"
            >
                {title}
                <span>{open ? "-" : "+"}</span>
            </button>
            {open && <div className="pl-2">{children}</div>}
        </div>
    );
};

const ProductList = () => {
const navigate = useNavigate();

    return (

        <>
            <Header />
            <NavigationBar />
            <div className="container mx-auto px-4 py-6">

                <div className="flex gap-6">
                    {/* Sidebar */}
                    <div className="space-y-4 p-4 border rounded w-1/5 sticky top-4 bg-white">
                        {/* PRICE Slider */}
                        <div className="mb-4">
                            <h3 className="font-semibold mb-1">PRICE</h3>
                            <input type="range" min="400" max="6900" className="w-full" />
                            <div className="flex justify-between text-sm mt-1 text-gray-600">
                                <span>Rs.400</span>
                                <span>Rs.6900</span>
                            </div>
                            <button className="mt-2 w-full bg-orange-500 text-white py-1 rounded text-sm hover:bg-orange-600">
                                apply
                            </button>
                        </div>

                        {/* Collapsible Filters */}
                        <FilterSection title="CATEGORIES">
                            <ul className="text-sm space-y-1">
                                <li><input type="checkbox" /> Kurta</li>
                                <li><input type="checkbox" /> Shirt</li>
                                <li><input type="checkbox" /> Pathani</li>
                            </ul>
                        </FilterSection>

                        <FilterSection title="BRANDS">
                            <ul className="text-sm space-y-1">
                                <li><input type="checkbox" /> Amazon</li>
                                <li><input type="checkbox" /> Fort Worth</li>
                                <li><input type="checkbox" /> TB TryBuy</li>
                            </ul>
                        </FilterSection>

                        <FilterSection title="Discount Range">
                            <ul className="text-sm space-y-1">
                                <li><input type="checkbox" /> 10% or more</li>
                                <li><input type="checkbox" /> 30% or more</li>
                                <li><input type="checkbox" /> 50% or more</li>
                            </ul>
                        </FilterSection>

                        <FilterSection title="SIZE">
                            <ul className="text-sm space-y-1">
                                <li><input type="checkbox" /> S</li>
                                <li><input type="checkbox" /> M</li>
                                <li><input type="checkbox" /> L</li>
                                <li><input type="checkbox" /> XL</li>
                            </ul>
                        </FilterSection>

                        <FilterSection title="COLORS">
                            <ul className="text-sm space-y-1">
                                <li><input type="checkbox" /> Blue</li>
                                <li><input type="checkbox" /> White</li>
                                <li><input type="checkbox" /> Pink</li>
                                <li><input type="checkbox" /> Orange</li>
                            </ul>
                        </FilterSection>

                        {/* Reset Button */}
                        <button className="mt-2 w-full bg-gray-200 text-gray-700 py-1 rounded text-sm hover:bg-gray-300">
                            All Reset
                        </button>
                    </div>

                    {/* Products */}
                    <div className="w-full lg:w-3/4">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-xl font-bold">Showing {products.length} results</h2>
                            <select className="border px-2 py-1 rounded">
                                <option>Sort by</option>
                                <option>Price: Low to High</option>
                                <option>Price: High to Low</option>
                            </select>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {products.map((product) => (
                                <div className="border p-3 rounded shadow hover:shadow-lg transition cursor-pointer" onClick={() => navigate('/product_detail')}>
                                    <div className="relative">
                                        <img src={product.image} alt={product.name} className="h-60 w-full object-contain" />
                                        {product.discount && (
                                            <span className="absolute top-2 left-2 bg-red-600 text-white text-xs px-2 py-1 rounded">
                                                {product.discount}%
                                            </span>
                                        )}
                                    </div>
                                    <h3 className="mt-2 font-semibold text-sm">{product.name}</h3>
                                    <p className="text-green-600 font-bold text-sm">₹{product.offerPrice}</p>
                                    <p className="line-through text-gray-500 text-xs">₹{product.originalPrice}</p>
                                    <button className="mt-2 bg-orange-500 text-white px-4 py-1 rounded text-sm hover:bg-orange-600">
                                        View Product
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>

    );
};

export default ProductList;
