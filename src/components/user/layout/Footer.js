
import React, { useEffect, useState } from "react";

const Footer = () => {
  const [showScrollUp, setShowScrollUp] = useState(false);
  const [showScrollDown, setShowScrollDown] = useState(true);

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const windowHeight = window.innerHeight;
    const fullHeight = document.documentElement.scrollHeight;

    setShowScrollUp(scrollTop > 100);
    setShowScrollDown(scrollTop + windowHeight < fullHeight - 50); 
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    handleScroll(); 

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToBottom = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
  };

  return (
    <footer className="bg-white border-t border-gray-200 text-sm text-gray-600 relative">
   <div className="max-w-7xl mx-auto py-8 px-4 flex flex-col md:flex-row justify-between text-center md:text-left">
        <div className="mb-4 md:mb-0 flex-1 flex items-center space-x-3">
          <i className="fas fa-shipping-fast text-blue-500 text-xl"></i>
          <div>
            <h4 className="font-semibold text-black">Fast & Secure Delivery</h4>
            <p className="text-xs">Tell about your service.</p>
          </div>
        </div>
        <div className="mb-4 md:mb-0 flex-1 flex items-center space-x-3">
          <i className="fas fa-box text-blue-500 text-xl"></i>
          <div>
            <h4 className="font-semibold text-black">Pro Quality Support</h4>
            <p className="text-xs">24/7 Live support.</p>
          </div>
        </div>
        <div className="flex-1 flex items-center space-x-3">
          <i className="fas fa-hand-holding-heart text-blue-500 text-xl"></i>
          <div>
            <h4 className="font-semibold text-black">Free Delivery</h4>
            <p className="text-xs">100% Free Delivery.</p>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="bg-[#fffefe] border-t border-gray-200">
        <div className="max-w-7xl mx-auto py-10 px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Logo + Description */}
          <div>
            <img src="/logo.png" alt="Logo Images" className="mb-3" />
            <p className="text-sm text-gray-700">
              Prioritize: Make a list of the items you need to purchase. Prioritize the essential items over the ones that are more discretionary.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-black font-semibold mb-3">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-black">Home</a></li>
              <li><a href="#" className="hover:text-black">About Us</a></li>
              <li><a href="#" className="hover:text-black">Contact Us</a></li>
            </ul>
          </div>

          {/* Ethics Link */}
          <div>
            <h4 className="text-black font-semibold mb-3">Ethics Link</h4>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-black">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-black">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-black">Terms & Condition</a></li>
              <li><a href="#" className="hover:text-black">Cancel & Refund</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-black font-semibold mb-3">Contact Us</h4>
            <p className="mb-1"><strong>Address:</strong> Bhilwara</p>
            <p className="mb-1"><strong>Contact:</strong> 12131</p>
            <p className="mb-1"><strong>Email:</strong> @gmail.com</p>
          </div>
        </div>

        {/* Bottom Area */}
        <div className="border-t border-gray-100 pt-4 pb-6 px-4 text-center relative">
          {/* Socials */}
          <div className="flex justify-start space-x-4 mb-3">
            <a href="#"><i className="fab fa-facebook-f text-gray-600 hover:text-black"></i></a>
            <a href="#"><i className="fab fa-twitter text-gray-600 hover:text-black"></i></a>
            <a href="#"><i className="fab fa-linkedin-in text-gray-600 hover:text-black"></i></a>
            <a href="#"><i className="fab fa-discord text-gray-600 hover:text-black"></i></a>
          </div>

          {/* Copyright */}
          <p className="text-xs">&copy; 2025. All rights reserved.</p>

          {/* Payment logos */}
          <div className="absolute right-4 top-4 flex items-center space-x-2">
            <span className="text-xs">Accept For</span>
            <img src="https://fmart.live/assets/images/icons/cart/cart-1.png" alt="PayPal" className="h-5" />
            <img src="https://fmart.live/assets/images/icons/cart/cart-2.png" alt="MasterCard" className="h-5" />
            <img src="https://fmart.live/assets/images/icons/cart/cart-5.png" alt="Visa" className="h-5" />
          </div>
        </div>
      </div>

      {/* Scroll Up Button */}
      {showScrollUp && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-20 left-5 bg-blue-500 text-white p-3 rounded-full shadow hover:bg-orange-600 transition duration-300 z-50"
          title="Scroll to Top"
        >
          <i className="fas fa-arrow-up"></i>
        </button>
      )}

      {/* Scroll Down Button */}
      {showScrollDown && (
        <button
          onClick={scrollToBottom}
          className="fixed bottom-5 right-5 bg-orange-500 text-white p-3 rounded-full shadow hover:bg-orange-600 transition duration-300 z-50"
          title="Scroll to Bottom"
        >
          <i className="fas fa-arrow-down"></i>
        </button>
      )}

      {/* Font Awesome CDN */}
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />
    </footer>
  );
};

export default Footer;
