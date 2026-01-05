import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
       
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

          
          <div>
            <h2 className="text-2xl font-bold text-white mb-3">🎮 GameVerse</h2>
            <p className="text-sm leading-relaxed">
              Dive into the world of gaming — explore the latest titles, reviews,
              and updates about your favorite adventures.
            </p>
          </div>

          
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/" className="hover:text-blue-400 transition duration-200">Home</a></li>
              <li><a href="/games" className="hover:text-blue-400 transition duration-200">Games</a></li>
              <li><a href="/about" className="hover:text-blue-400 transition duration-200">About</a></li>
              <li><a href="/contact" className="hover:text-blue-400 transition duration-200">Contact</a></li>
            </ul>
          </div>

          
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Follow Us</h3>
            <div className="flex space-x-5 text-2xl">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-blue-500 transition duration-200"
                aria-label="Facebook"
              >
                <FaFacebook />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-sky-400 transition duration-200"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-pink-500 transition duration-200"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-red-500 transition duration-200"
                aria-label="YouTube"
              >
                <FaYoutube />
              </a>
            </div>
          </div>

         
          <div>
            <h3 className="text-lg font-semibold text-white mb-3">Newsletter</h3>
            <form className="flex flex-col gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                required
                className="px-4 py-2 rounded-lg bg-gray-800 text-gray-200 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 transition"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition duration-200 font-medium"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

      
        <hr className="border-gray-700 my-8" />

       
        <div className="text-center text-sm text-gray-500">
          <p>© {new Date().getFullYear()} GameVerse. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
