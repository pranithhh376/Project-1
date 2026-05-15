import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import '../styles/Games.css';

function Games() {
  const [games, setGames] = useState([]);
  const [filters, setFilters] = useState({
    genre: '',
    search: '',
  });
  const navigate = useNavigate();

  useEffect(() => {
    const fetchGames = async () => {
      try {
        const params = new URLSearchParams();
        if (filters.genre) params.append('genre', filters.genre);
        if (filters.search) params.append('search', filters.search);

        const response = await api.get(`/games?${params.toString()}`);
        setGames(response.data);
      } catch (error) {
        console.error('Error fetching games:', error);
      }
    };

    fetchGames();
  }, [filters]);

  const genres = [
    'Action',
    'Adventure',
    'RPG',
    'Strategy',
    'Puzzle',
    'Indie',
    'Casual',
    'Simulation',
  ];

  return (
    <div className="games-container">
      <h1>GAME CATALOG</h1>

      <div className="filters-section">
        <input
          type="text"
          placeholder="Search games..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
        />

        <select
          value={filters.genre}
          onChange={(e) => setFilters({ ...filters, genre: e.target.value })}
        >
          <option value="">All Genres</option>
          {genres.map((genre) => (
            <option key={genre} value={genre}>
              {genre}
            </option>
          ))}
        </select>
      </div>

      <div className="game-grid">
        {games.map((game) => (
          <div
            key={game._id}
            className="game-card"
            onClick={() => navigate(`/game/${game._id}`)}
          >
            <img src={game.screenshots[0]} alt={game.title} />
            <div className="game-info">
              <h3>{game.title}</h3>
              <div className="rating">⭐ {game.averageRating}/5</div>
              <p className="price">${game.currentPrice}</p>
              <p className="description">{game.description.substring(0, 80)}...</p>
            </div>
          </div>
        ))}
      </div>

      {games.length === 0 && (
        <div className="no-games">No games found matching your filters.</div>
      )}
    </div>
  );
}

export default Games;
