import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";

const Games = () => {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Games | GameVerse";
    fetchGames();
  }, []);

  const fetchGames = async () => {
    try {
      const response = await fetch("/data.json");
      const data = await response.json();
      setGames(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching games:", error);
      setLoading(false);
    }
  };

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    const stars = [];

    for (let i = 0; i < fullStars; i++) {
      stars.push("⭐");
    }
    if (hasHalfStar) {
      stars.push("⭐");
    }

    return stars.join("");
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh] text-2xl text-gray-500">
        Loading games...
      </div>
    );
  }

  const handleCardClick = (game) => {
    navigate(`/game/${game.id}`);
  };

  return (
    <>
      <Navbar />
      <div className="py-10 px-5 max-w-screen-xl mx-auto min-h-[80vh] mt-32">
        <div className="text-center mb-12">
          <h1 className="text-[42px] font-bold mb-3 text-gray-800 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            🎮 Popular Games
          </h1>
          <p className="text-lg text-gray-500 max-w-[600px] mx-auto">
            Discover the most exciting games across all genres
          </p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-8">
          {games.map((game) => (
            <div
              key={game.id}
              className="bg-white rounded-2xl overflow-hidden shadow-md transition-all duration-300 ease-in-out cursor-pointer border border-gray-200 hover:-translate-y-3 hover:shadow-2xl"
              onClick={() => handleCardClick(game)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={game.coverPhoto}
                  alt={game.title}
                  className="w-full h-[220px] object-cover transition-transform duration-300 ease-in-out hover:scale-110"
                />

                <div className="absolute top-3 right-3 bg-blue-600/90 text-white py-1.5 px-3 rounded-full text-xs font-semibold backdrop-blur-sm">
                  {game.category}
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-xl font-bold mb-2 text-gray-800 leading-tight">
                  {game.title}
                </h3>

                <p className="text-[13px] text-gray-400 mb-3 font-medium">
                  by {game.developer}
                </p>

                <p className="text-sm text-gray-500 mb-4 leading-relaxed line-clamp-3">
                  {game.description}
                </p>

                <div className="flex justify-between items-center border-t border-gray-200 pt-4">
                  <div className="flex items-center gap-2">
                    <span className="text-lg">
                      {renderStars(parseFloat(game.ratings))}
                    </span>
                    <span className="text-base font-bold text-gray-800">
                      {game.ratings}
                    </span>
                  </div>
                  <a
                    href={game.downloadLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 text-white py-2 px-5 rounded-lg text-sm font-semibold no-underline transition-all duration-200 ease-in-out inline-block hover:bg-blue-700 hover:scale-105"
                    onClick={(e) => e.stopPropagation()}
                  >
                    Download
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {games.length === 0 && !loading && (
          <div className="text-center py-15 px-5 text-gray-500 text-lg">
            No games found. Please try again later.
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Games;