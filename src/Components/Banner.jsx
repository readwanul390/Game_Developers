import React, { useEffect, useState } from "react";
import Slider from "react-slick";
import { motion } from "framer-motion";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Banner = () => {
  const [games, setGames] = useState([]);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => setGames(data))
      .catch((err) => console.error("Error loading JSON:", err));
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 3500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
    <div className="mx-auto w-11/12 md:w-4/5 my-20 md:my-20">
      <Slider {...settings}>
        {games.slice(0, 4).map((game, index) => (
          <div key={game.id}>
            <motion.div
              className="flex flex-col md:flex-row items-center justify-between p-6 bg-gray-900 rounded-xl gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              <motion.img
                src={game.coverPhoto}
                alt={game.title}
                className="rounded-xl w-full md:w-1/2 h-80 object-cover flex-shrink-0"
                initial={{ x: -50 }}
                animate={{ x: 0 }}
                transition={{ duration: 1 }}
              />

              <motion.div
                className="text-white md:w-1/2 space-y-3"
                initial={{ x: 50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 1 }}
              >
                <h2 className="text-3xl font-bold">{game.title}</h2>
                <p className="text-lg text-gray-300">⭐ Rating: {game.ratings}</p>
                <button className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition">
                  Explore Now ➜
                </button>
              </motion.div>
            </motion.div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default Banner;
