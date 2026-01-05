import React, { useEffect } from "react";
import Banner from '../Components/Banner.jsx';
import PopularGames from '../Components/PopularGames.jsx';
import Newsletter from '../Components/Newsletter.jsx';
import Navbar from '../Components/Navbar.jsx';
import Footer from '../Components/Footer.jsx';

function homePage() {
  useEffect(() => {
    document.title = "Home | GameVerse";
  }, []);

  return (
    <div>
      <Navbar></Navbar>
      <Banner></Banner>
      <PopularGames></PopularGames>
      <Newsletter></Newsletter>
      <Footer></Footer>
    </div>
  );
}

export default homePage;