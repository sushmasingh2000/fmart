import React, { useState } from "react";
import Footer from "../../layout/Footer";
import Header from "../../layout/Header";
import NavigationBar from "../../layout/Navigationbar";

const ProductDetails = () => {
    const product = {
        title: "GRANTOX Men's Kurta for Festive Designer Long Kurta",
        price: 499,
        mrp: 1299,
        discount: 62,
        inStock: true,
        colors: ["Teal", "Blue", "White"],
        sizes: ["S", "M", "L", "XL"],
        description: "Material composition : Cotton",
        images: [
            "https://m.media-amazon.com/images/I/51fhg+x-HyL.jpg",
            "https://m.media-amazon.com/images/I/418-Qg-zsPL.jpg",
            "https://m.media-amazon.com/images/I/51fhg+x-HyL.jpg",
            "https://m.media-amazon.com/images/I/51fhg+x-HyL.jpg",
        ],
    };

    const [selectedImage, setSelectedImage] = useState(product.images[0]);
    const [selectedColor, setSelectedColor] = useState(product.colors[0]);
    const [selectedSize, setSelectedSize] = useState(product.sizes[0]);

    return (
        <>
            <Header />
            <NavigationBar />
            <div className="container mx-auto px-4 py-6">
                <div className="flex flex-col md:flex-row gap-8">
                    {/* Left: Images */}
                    <div className="flex w-full md:w-1/2 gap-4">
                        {/* Thumbnails */}
                        <div className="flex flex-col gap-3 overflow-y-auto max-h-[500px]">
                            {product.images.map((img, idx) => (
                                <img
                                    key={idx}
                                    src={img}
                                    alt={`thumb-${idx}`}
                                    onClick={() => setSelectedImage(img)}
                                    className={`w-16 h-20 object-cover border ${selectedImage === img ? "border-orange-500" : "border-gray-300"
                                        } cursor-pointer rounded`}
                                />
                            ))}
                        </div>

                        {/* Main Image */}
                        <div className="flex-1">
                            <img
                                src={selectedImage}
                                alt="selected"
                                className="w-full h-[500px] object-contain border rounded"
                            />
                        </div>
                    </div>

                    {/* Right: Product Info */}
                    {/* Right: Product Info */}
<div className="w-full md:w-1/2 flex flex-col justify-between h-[500px]">
  <div className="space-y-4">
    {/* Title */}
    <h1 className="text-2xl font-semibold leading-snug text-gray-800">
      {product.title}
    </h1>

    {/* Pricing */}
    <div>
      <p className="text-sm text-gray-500 line-through mb-1">
        MRP: ₹{product.mrp}
      </p>
      <p className="text-xl font-bold text-green-600">
        Offer Price: ₹{product.price}
        <span className="text-blue-600 text-sm ml-2">
          ({product.discount}% off)
        </span>
      </p>
      <p className="text-sm text-green-700 font-medium mt-1">
        {product.inStock ? "✔ In stock" : "Out of stock"}
      </p>
    </div>

    {/* Selectors */}
    <div className="flex gap-4">
      {/* Color */}
      <div>
        <label className="text-sm font-medium mb-1 block">Select Color</label>
        <select
          value={selectedColor}
          onChange={(e) => setSelectedColor(e.target.value)}
          className="border rounded px-3 py-2 w-full"
        >
          {product.colors.map((color, i) => (
            <option key={i} value={color}>
              {color}
            </option>
          ))}
        </select>
      </div>

      {/* Size */}
      <div>
        <label className="text-sm font-medium mb-1 block">Select Size</label>
        <select
          value={selectedSize}
          onChange={(e) => setSelectedSize(e.target.value)}
          className="border rounded px-3 py-2 w-full"
        >
          {product.sizes.map((size, i) => (
            <option key={i} value={size}>
              {size}
            </option>
          ))}
        </select>
      </div>
    </div>

    {/* Quantity & Button */}
    <div className="space-y-2">
      <p className="text-sm">Quantity: 1</p>
      <button className="bg-orange-500 text-white px-6 py-2 rounded hover:bg-orange-600 transition-all">
        Add to Cart
      </button>
    </div>
  </div>

  {/* Icons */}
  <div className="mt-6 flex flex-wrap gap-6 text-sm text-gray-700">
    <div className="flex items-center gap-2">
      📦 <span>5 days Return & Exchange</span>
    </div>
    <div className="flex items-center gap-2">
      🚚 <span>Free Delivery</span>
    </div>
    <div className="flex items-center gap-2">
      🔒 <span>Secure Transaction</span>
    </div>
  </div>
</div>

                </div>

                {/* Description */}
                <div className="mt-10 border-t pt-6">
                    <h2 className="text-lg font-semibold text-orange-600 mb-2">Description</h2>
                    <p className="text-sm text-gray-700">
                        <strong>Specifications:</strong> {product.description}
                    </p>
                </div>
            </div>
            <Footer />
        </>
    );
};

export default ProductDetails;

