import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { auth } from "../firebase";
import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    auth
      .signOut()
      .then(() => navigate("/"))
      .catch((err) => console.log(err));
  };

  return (
    <nav className="flex justify-between items-center py-3 px-5 bg-blue-600 text-white z-50 fixed top-0 w-full shadow-lg">
      <Link to="/" className="font-bold text-xl">GameHub</Link>

      <button
        className="md:hidden text-white text-2xl"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? <FaTimes /> : <FaBars />}
      </button>

      <div
        className={`flex flex-col md:flex-row items-center gap-4 absolute md:static
        top-14 right-0 bg-blue-600 md:bg-transparent p-5 md:p-0
        transition-all duration-300 w-2/3 md:w-auto
        ${menuOpen ? "block" : "hidden md:flex"}`}
      >
        <Link to="/" className="hover:text-gray-200">Home</Link>
        <Link to="/games" className="hover:text-gray-200">Games</Link>
        <Link to="/about" className="hover:text-gray-200">About</Link>

        {loading ? (
          <div className="w-8 h-8 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
        ) : !user ? (
          <>
            <Link to="/login" className="hover:text-gray-200">Login</Link>
            <Link to="/register" className="hover:text-gray-200">Register</Link>
          </>
        ) : (
          <>
            <img
              src={user.photoURL || "https://via.placeholder.com/40"}
              alt="Profile"
              className="w-10 h-10 rounded-full cursor-pointer"
              onClick={() => navigate("/profile")}
            />
            <button
              onClick={handleLogout}
              className="py-1 px-3 rounded bg-red-600 hover:bg-red-700 transition"
            >
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
