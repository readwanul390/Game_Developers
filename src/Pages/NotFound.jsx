import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Navbar from "../Components/Navbar.jsx";
import Footer from "../Components/Footer.jsx";

const NotFound = () => {
  useEffect(() => {
    document.title = "Page Not Found | GameVerse";
  }, []);

  return (
    <>
      <Navbar />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="flex flex-col items-center justify-center text-center py-40 px-4"
      >
        <h1 className="text-[8rem] font-bold text-red-500">404</h1>
        <h2 className="text-3xl font-semibold mt-4 text-gray-800 dark:text-gray-100">
          Page Not Found
        </h2>
        <p className="mt-2 text-gray-600 dark:text-gray-300">
          Sorry, the page you're looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="mt-6 inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition"
        >
          Go Back Home
        </Link>
      </motion.div>

      <Footer />
    </>
  );
};

export default NotFound;
