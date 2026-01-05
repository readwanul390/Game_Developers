import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import Navbar from "../Components/Navbar.jsx";
import Footer from "../Components/Footer.jsx";

const ForgotPassword = () => {
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState("");

  useEffect(() => {
    document.title = "Reset Password | GameVerse";
  }, []);

  useEffect(() => {
    const emailFromLogin = searchParams.get("email");
    if (emailFromLogin) setEmail(emailFromLogin);
  }, [searchParams]);

  const handleReset = () => {
    window.open(
      `https://mail.google.com/mail/u/0/?view=cm&fs=1&to=${email}`,
      "_blank"
    );
  };

  return (
    <>
      <Navbar />

      <div className="max-w-md mx-auto my-32 p-6 bg-white dark:bg-gray-900 shadow-lg rounded-xl border border-gray-200">
        <h2 className="text-2xl font-bold text-center mb-6">Forgot Password</h2>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring focus:ring-blue-300 mb-4"
        />

        <button
          onClick={handleReset}
          className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition"
        >
          Reset Password
        </button>
      </div>

      <Footer />
    </>
  );
};

export default ForgotPassword;
