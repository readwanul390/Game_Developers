import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const PopularGames = () => {
  const [games, setGames] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/data.json")
      .then((res) => res.json())
      .then((data) => {
        const sorted = data.sort((a, b) => parseFloat(b.ratings) - parseFloat(a.ratings));
        setGames(sorted.slice(0, 3)); 
      });
  }, []);

  const handleCardClick = (game) => {
    navigate(`/game/${game.id}`);
  };

  return (
    <div className="py-8">
      <h2 className="text-center mb-5">🔥 Popular Games</h2>
      <div className="flex justify-center flex-wrap gap-5">
        {games.map((game) => (
          <div
            key={game.id}
            onClick={() => handleCardClick(game)}
            className="w-[280px] border border-gray-300 rounded-xl overflow-hidden cursor-pointer shadow-md transition-transform duration-200 hover:scale-105"
          >
            <img
              src={game.coverPhoto}
              alt={game.title}
              className="w-full h-[180px] object-cover"
            />
            <div className="p-2.5">
              <h3>{game.title}</h3>
              <p>⭐ {game.ratings}</p>
              <p className="text-sm text-gray-600">{game.developer}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PopularGames;