import React, { useState, useEffect } from "react";
import { auth } from "../firebase";
import { updateProfile } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import Navbar from "../Components/Navbar.jsx";
import Footer from "../Components/Footer.jsx";

const UpdateProfile = () => {
  const [name, setName] = useState(auth.currentUser?.displayName || "");
  const [photoURL, setPhotoURL] = useState(auth.currentUser?.photoURL || "");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Update Profile";
  }, []);

  const handleUpdate = async (e) => {
    e.preventDefault();
    const user = auth.currentUser;

    if (user) {
      try {
        await updateProfile(user, {
          displayName: name,
          photoURL: photoURL,
        });

        setMessage("✅ Profile updated successfully!");
        setTimeout(() => navigate("/profile"), 1500);
      } catch (error) {
        console.error(error);
        setMessage("❌ Failed to update profile.");
      }
    } else {
      setMessage("⚠️ No user is logged in!");
    }
  };

  return (
    <>
      <Navbar />

      <div className="max-w-md mx-auto my-32 p-6 bg-white dark:bg-gray-900 shadow-lg rounded-xl border border-gray-200">
        <h2 className="text-2xl font-bold text-center mb-6">Update Profile</h2>

        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <label className="text-sm font-semibold">Name:</label>
            <input
              type="text"
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="text-sm font-semibold">Photo URL:</label>
            <input
              type="text"
              className="w-full mt-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-300"
              value={photoURL}
              onChange={(e) => setPhotoURL(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
          >
            Update Information
          </button>
        </form>

        {message && (
          <p className="mt-4 text-center font-medium">
            {message}
          </p>
        )}
      </div>

      <Footer />
    </>
  );
};

export default UpdateProfile;
