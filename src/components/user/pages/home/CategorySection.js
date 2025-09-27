
const Categoryall = ({ title, products }) => {
    return (
        <div className="p-4">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">{title}</h2>
            </div>

            <div className="grid grid-cols-2  md:grid-cols-3 lg:grid-cols-5 gap-4">
                {products?.map((product, index) => (
                    <div
                        key={index}
                        className="relative border rounded-lg p-3 bg-white shadow hover:shadow-lg transition"
                    >
                        {/* Discount Badge */}
                        {parseInt(product.discount) > 0 && (
                            <span className="absolute bg-red-600 text-white text-xs px-2 py-0.5 rounded-full top-2 left-2 z-10">
                                {product.discount}
                            </span>
                        )}

                        <div className="w-full h-40 flex items-center justify-center bg-white">
                            <img
                                src={product.img}
                                alt={product.title}
                                className="max-h-full max-w-full object-contain"
                            />
                        </div>


                        <p className="text-sm font-medium line-clamp-2">{product.title}</p>
                        <p className="text-green-600 font-semibold text-sm">
                            Offer Price: {product.offerPrice}
                        </p>
                        <p className="text-gray-500 text-sm line-through">MRP: {product.mrp}</p>
                        <button className="mt-2 bg-orange-500 hover:bg-orange-600 text-white text-xs px-3 py-1 rounded">
                            View Product
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

const CategorySection = () => {
    const boysProducts = [
        {
            img: "https://m.media-amazon.com/images/I/51RorejYy-L._AC_UL320_.jpg",
            title: "UMELOK Baby Boys UPF 50+ Sun Protection...",
            offerPrice: "₹3482.00",
            mrp: "₹3482.00",
            discount: "0%",
        },
        {
            img: "https://m.media-amazon.com/images/I/71P3xeRfoZL._AC_UL320_.jpg",
            title: "IndiWeaves Boys Solid Sweatshirts...",
            offerPrice: "₹1999.00",
            mrp: "₹3958.00",
            discount: "49%",
        },
         {
            img: "https://m.media-amazon.com/images/I/51BeXwQODZL._AC_UL320_.jpg",
            title: "US Pollo Assign Boys Solid Sweatshirts...",
            offerPrice: "₹1999.00",
            mrp: "₹3958.00",
            discount: "49%",
        },
        // Add more
    ];

    const girlsProducts = [
        {
            img: "https://m.media-amazon.com/images/I/71lboBTfLFL._AC_UL320_.jpg",
            title: "Girl's Floral Dress",
            offerPrice: "₹1299.00",
            mrp: "₹1999.00",
            discount: "35%",
        },
    ];

    const tvProducts = [
        {
            img: "https://img.freepik.com/free-photo/modern-tv_1203-9383.jpg",
            title: "Smart LED TV 43 inch",
            offerPrice: "₹24,999.00",
            mrp: "₹35,000.00",
            discount: "28%",
        },
    ];

    return (
        <div className="bg-gray-50">
            <Categoryall title="For Boys" products={boysProducts} />
            <Categoryall title="For Girls" products={girlsProducts} />
            <Categoryall title="Smart TVs" products={tvProducts} />
        </div>
    );
};

export default CategorySection;
