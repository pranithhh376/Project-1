import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../utils/api';
import '../styles/Home.css';

function Home() {
  const [featured, setFeatured] = useState([]);
  const [trending, setTrending] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [currentFeatured, setCurrentFeatured] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [featuredRes, trendingRes, upcomingRes] = await Promise.all([
          api.get('/admin/featured-games'),
          api.get('/games?trending=true'),
          api.get('/games/upcoming'),
        ]);
        setFeatured(featuredRes.data);
        setTrending(trendingRes.data);
        setUpcoming(upcomingRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    if (featured.length === 0) return;
    const timer = setInterval(() => {
      setCurrentFeatured((prev) => (prev + 1) % featured.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [featured.length]);

  const handleNext = () => {
    setCurrentFeatured((prev) => (prev + 1) % featured.length);
  };

  const handlePrev = () => {
    setCurrentFeatured((prev) => (prev - 1 + featured.length) % featured.length);
  };

  return (
    <div className="home">
      {featured.length > 0 && (
        <div className="featured-carousel">
          <div className="carousel-content">
            <img src={featured[currentFeatured].screenshots[0]} alt="Featured" />
            <div className="carousel-overlay">
              <h2>FEATURED GAME</h2>
              <h1>{featured[currentFeatured].title}</h1>
              <p>{featured[currentFeatured].description}</p>
              <button onClick={() => navigate(`/game/${featured[currentFeatured]._id}`)}>
                View Game
              </button>
            </div>
          </div>
          <button className="carousel-btn prev" onClick={handlePrev}>❮</button>
          <button className="carousel-btn next" onClick={handleNext}>❯</button>
        </div>
      )}

      <section className="section">
        <h2>🔥 TRENDING NOW</h2>
        <div className="game-grid">
          {trending.length > 0 ? (
            trending.map((game) => (
              <div
                key={game._id}
                className="game-card"
                onClick={() => navigate(`/game/${game._id}`)}
              >
                <img src={game.screenshots[0]} alt={game.title} />
                <div className="game-info">
                  <h3>{game.title}</h3>
                  <div className="rating">⭐ {game.averageRating}/5</div>
                  <p>${game.currentPrice}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="empty-message">No trending games right now.</p>
          )}
        </div>
      </section>

      <section className="section">
        <h2>📅 UPCOMING RELEASES</h2>
        <div className="game-grid">
          {upcoming.map((game) => (
            <div
              key={game._id}
              className="game-card"
              onClick={() => navigate(`/game/${game._id}`)}
            >
              <img src={game.screenshots[0]} alt={game.title} />
              <div className="game-info">
                <h3>{game.title}</h3>
                <p>{new Date(game.releaseDate).toLocaleDateString()}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;
