import React, { useEffect, useState } from "react";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar.jsx";
import Footer from "../Components/Footer.jsx";

const Profile = () => {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Profile";
  }, []);

  useEffect(() => {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      navigate("/login");
    } else {
      setUser(currentUser);
    }
  }, [navigate]);

  if (!user)
    return (
      <p className="text-center text-xl mt-40 font-semibold">Loading Profile...</p>
    );

  return (
    <>
      <Navbar />
      <div className="max-w-md mx-auto my-32 p-6 bg-white dark:bg-gray-900 shadow-lg rounded-xl text-center border border-gray-200">
        <h2 className="text-2xl font-bold">My Profile</h2>

        <img
          src={user.photoURL || "https://via.placeholder.com/150"}
          alt={user.displayName || "User"}
          className="w-36 h-36 rounded-full mx-auto mt-6 object-cover"
        />

        <h3 className="text-xl font-semibold mt-4">
          {user.displayName || "Anonymous User"}
        </h3>
        <p className="text-gray-600 dark:text-gray-300 mt-1">{user.email}</p>

        <div className="mt-6 space-x-4">
          <button
            onClick={() => auth.signOut().then(() => navigate("/"))}
            className="px-5 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
          >
            Logout
          </button>

          <button
            onClick={() => navigate("/update-profile")}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition"
          >
            Update Info
          </button>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Profile;
