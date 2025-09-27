const PromoBanner = () => {
  const banners = [
    {
      img: "https://img.freepik.com/free-photo/interior-living-room-with-sofa_1048-5324.jpg",
      title: "Best Selling Products",
      desc: "Explore a vast selection of products. Easy Return, Pay on Delivery.",
    },
    {
      img: "https://img.freepik.com/free-photo/portrait-stylish-woman-hat_53876-101762.jpg",
      title: "Inspired by Fresh Colors",
      desc: "Explore a vast selection of products. Easy Return, Pay on Delivery.",
    },
    {
      img: "https://img.freepik.com/free-photo/closeup-person-holding-yellow-clothing_23-2149611866.jpg",
      title: "Elegant and Stylish Look",
      desc: "Explore a vast selection of products. Easy Return, Pay on Delivery.",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
      {banners.map((banner, index) => (
        <div key={index} className="rounded-lg overflow-hidden shadow">
          <img
            src={banner.img}
            alt={banner.title}
            className="w-full h-48 object-cover"
          />
          {/* Optional Text */}
          {/* <div className="p-4">
            <h3 className="text-lg font-semibold">{banner.title}</h3>
            <p className="text-sm text-gray-600">{banner.desc}</p>
          </div> */}
        </div>
      ))}
    </div>
  );
};
export default PromoBanner