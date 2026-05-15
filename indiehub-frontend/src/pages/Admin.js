import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import '../styles/Admin.css';

function Admin() {
  const [games, setGames] = useState([]);
  const [newGame, setNewGame] = useState({
    title: '',
    description: '',
    genres: [],
    steamAppId: '',
    screenshots: [''],
    trailer: '',
    storeLinks: { steam: '', epic: '', itch: '' },
  });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;

  useEffect(() => {
    if (!user || user.role !== 'developer') {
      navigate('/');
      return;
    }

    fetchGames();
  }, [user, navigate]);

  const fetchGames = async () => {
    try {
      const response = await api.get('/games');
      setGames(response.data);
    } catch (error) {
      console.error('Error fetching games:', error);
    }
  };

  const handleGameSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await api.post('/games', newGame);
      setNewGame({
        title: '',
        description: '',
        genres: [],
        steamAppId: '',
        screenshots: [''],
        trailer: '',
        storeLinks: { steam: '', epic: '', itch: '' },
      });
      fetchGames();
      alert('Game added successfully!');
    } catch (error) {
      alert('Error adding game: ' + (error.response?.data?.message || error.message));
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteGame = async (gameId) => {
    if (window.confirm('Are you sure you want to delete this game?')) {
      try {
        await api.delete(`/games/${gameId}`);
        fetchGames();
        alert('Game deleted successfully!');
      } catch (error) {
        alert('Error deleting game');
      }
    }
  };

  const handleToggleFeatured = async (gameId) => {
    try {
      await api.post(`/admin/games/${gameId}/toggle-featured`);
      fetchGames();
      alert('Featured status updated!');
    } catch (error) {
      alert('Error updating featured status');
    }
  };

  return (
    <div className="admin-container">
      <h1>DEVELOPER DASHBOARD</h1>

      <div className="admin-content">
        <div className="add-game-section">
          <h2>Add New Game</h2>
          <form onSubmit={handleGameSubmit}>
            <input
              type="text"
              placeholder="Game Title"
              value={newGame.title}
              onChange={(e) => setNewGame({ ...newGame, title: e.target.value })}
              required
            />

            <textarea
              placeholder="Game Description"
              value={newGame.description}
              onChange={(e) => setNewGame({ ...newGame, description: e.target.value })}
              required
            />

            <input
              type="text"
              placeholder="Steam App ID (optional)"
              value={newGame.steamAppId}
              onChange={(e) => setNewGame({ ...newGame, steamAppId: e.target.value })}
            />

            <input
              type="text"
              placeholder="Steam Store Link"
              value={newGame.storeLinks.steam}
              onChange={(e) =>
                setNewGame({
                  ...newGame,
                  storeLinks: { ...newGame.storeLinks, steam: e.target.value },
                })
              }
            />

            <input
              type="text"
              placeholder="Screenshot URLs (comma separated)"
              onChange={(e) =>
                setNewGame({
                  ...newGame,
                  screenshots: e.target.value.split(',').map((s) => s.trim()),
                })
              }
            />

            <input
              type="text"
              placeholder="Trailer URL"
              value={newGame.trailer}
              onChange={(e) => setNewGame({ ...newGame, trailer: e.target.value })}
            />

            <input
              type="text"
              placeholder="Genres (comma separated)"
              onChange={(e) =>
                setNewGame({
                  ...newGame,
                  genres: e.target.value.split(',').map((g) => g.trim()),
                })
              }
            />

            <button type="submit" disabled={loading}>
              {loading ? 'Adding...' : 'Add Game'}
            </button>
          </form>
        </div>

        <div className="games-list-section">
          <h2>My Games</h2>
          <div className="games-table">
            {games.length === 0 ? (
              <p>No games yet. Create your first game!</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Title</th>
                    <th>Rating</th>
                    <th>Reviews</th>
                    <th>Featured</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {games.map((game) => (
                    <tr key={game._id}>
                      <td>{game.title}</td>
                      <td>⭐ {game.averageRating}</td>
                      <td>{game.totalReviews}</td>
                      <td>
                        <button
                          className="featured-toggle"
                          onClick={() => handleToggleFeatured(game._id)}
                          style={{
                            backgroundColor: game.isFeatured ? 'var(--highlight)' : 'var(--accent)',
                          }}
                        >
                          {game.isFeatured ? 'Featured' : 'Not Featured'}
                        </button>
                      </td>
                      <td>
                        <button onClick={() => navigate(`/game/${game._id}`)}>View</button>
                        <button onClick={() => handleDeleteGame(game._id)}>Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Admin;
