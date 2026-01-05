import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../Components/Navbar.jsx";
import Footer from "../Components/Footer.jsx";

const GameDetails = () => {
  const { id } = useParams();
  const [game, setGame] = useState(null);

  useEffect(() => {
    document.title = "Game Details | GameVerse";
  }, []);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => {
        const selectedGame = data.find((g) => g.id === id);
        setGame(selectedGame);
      })
      .catch((err) => console.error(err));
  }, [id]);

  if (!game)
    return (
      <p className="text-center text-lg mt-20 font-semibold">
        Loading game details...
      </p>
    );

  return (
    <>
      <Navbar />

      <div className="max-w-4xl mx-auto my-24 p-6 border rounded-xl shadow-md bg-white dark:bg-gray-800">
        <h1 className="text-center text-3xl font-bold mb-5 text-gray-900 dark:text-white">
          {game.title}
        </h1>

        <img
          src={game.coverPhoto}
          alt={game.title}
          className="w-full h-[400px] object-cover rounded-lg shadow-md"
        />

        <div className="mt-5 space-y-2 text-gray-700 dark:text-gray-300">
          <p>
            <strong>Category:</strong> {game.category}
          </p>
          <p>
            <strong>Developer:</strong> {game.developer}
          </p>
          <p>
            <strong>Ratings:</strong> ⭐ {game.ratings}
          </p>
        </div>

        <p className="mt-4 text-gray-800 dark:text-gray-200">
          {game.description}
        </p>

        <a
          href={game.downloadLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-block py-2 px-5 bg-blue-600 hover:bg-blue-700 
                     text-white font-semibold rounded-lg transition"
        >
          Download Game
        </a>
      </div>

      <Footer />
    </>
  );
};

export default GameDetails;
