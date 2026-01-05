import React from "react";
import Navbar from '../Components/Navbar.jsx';
import Footer from '../Components/Footer.jsx';

const About = () => {
  return (
    <>
      <Navbar></Navbar>
      <div className="min-h-screen bg-gray-100">
      
      <div className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-20">
        <div className="container mx-auto text-center px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About Game Developers</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Discover popular games, explore details, and manage your gaming profile on our platform. 
            We aim to connect gamers with the best gaming experiences.
          </p>
        </div>
      </div>

     
      <section className="container mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold mb-6 text-center">Our Mission</h2>
        <p className="text-gray-700 text-center max-w-3xl mx-auto">
          At Game Developers, our mission is to create a seamless platform for gamers to explore, track, and enjoy their favorite games. 
          We focus on delivering a user-friendly interface with interactive features that enhance the gaming community experience.
        </p>
      </section>

     
      <section className="bg-white py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-10 text-center">Key Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">Game Discovery</h3>
              <p className="text-gray-600">
                Explore top-rated games with ratings, categories, and developer information from our curated JSON database.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">Profile Management</h3>
              <p className="text-gray-600">
                Users can register, login, update profile picture and name, and keep track of their favorite games securely.
              </p>
            </div>
            <div className="bg-gray-50 p-6 rounded-xl shadow hover:shadow-lg transition">
              <h3 className="text-xl font-semibold mb-2">Interactive UI</h3>
              <p className="text-gray-600">
                Beautiful animations with Framer Motion, responsive banner sliders, and newsletter section for engagement.
              </p>
            </div>
          </div>
        </div>
      </section>

     
      <section className="container mx-auto py-16 px-4">
        <h2 className="text-3xl font-bold mb-10 text-center">Our Team</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center">
            <img 
              src="https://randomuser.me/api/portraits/men/32.jpg" 
              alt="Team Member" 
              className="w-24 h-24 mx-auto rounded-full mb-4"
            />
            <h3 className="text-xl font-semibold">Abu Said</h3>
            <p className="text-gray-600">Full Stack Developer & Project Lead</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center">
            <img 
              src="https://randomuser.me/api/portraits/women/44.jpg" 
              alt="Team Member" 
              className="w-24 h-24 mx-auto rounded-full mb-4"
            />
            <h3 className="text-xl font-semibold">Sara Khan</h3>
            <p className="text-gray-600">UI/UX Designer</p>
          </div>
          <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition text-center">
            <img 
              src="https://randomuser.me/api/portraits/men/56.jpg" 
              alt="Team Member" 
              className="w-24 h-24 mx-auto rounded-full mb-4"
            />
            <h3 className="text-xl font-semibold">Rahim Ahmed</h3>
            <p className="text-gray-600">Frontend Developer</p>
          </div>
        </div>
      </section>

      
     
    </div>
      <Footer></Footer>
    </>
  );
};

export default About;
