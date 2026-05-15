import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import ReactPlayer from 'react-player';
import StarRatings from 'react-star-ratings';
import api from '../utils/api';
import '../styles/GameDetail.css';

function GameDetail() {
  const { id } = useParams();
  const [game, setGame] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [threads, setThreads] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    title: '',
    content: '',
  });
  const [threadForm, setThreadForm] = useState({
    title: '',
    content: '',
  });
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const gameRes = await api.get(`/games/${id}`);
        setGame(gameRes.data.game);
        setReviews(gameRes.data.reviews);

        const threadsRes = await api.get(`/threads/game/${id}`);
        setThreads(threadsRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, [id]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please login to submit a review');
      return;
    }

    try {
      await api.post('/reviews', {
        gameId: id,
        ...reviewForm,
      });

      setReviewForm({ rating: 5, title: '', content: '' });

      const gameRes = await api.get(`/games/${id}`);
      setGame(gameRes.data.game);
      setReviews(gameRes.data.reviews);
    } catch (error) {
      alert('Error submitting review');
    }
  };

  const handleThreadSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      alert('Please login to create a thread');
      return;
    }

    try {
      await api.post('/threads', {
        gameId: id,
        ...threadForm,
      });

      setThreadForm({ title: '', content: '' });

      const threadsRes = await api.get(`/threads/game/${id}`);
      setThreads(threadsRes.data);
    } catch (error) {
      alert('Error creating thread');
    }
  };

  if (!game) return <div className="loading">Loading...</div>;

  return (
    <div className="game-detail">
      <div className="game-hero">
        <img src={game.screenshots[0]} alt={game.title} />
        <div className="hero-overlay">
          <h1>{game.title}</h1>
          <div className="game-meta">
            <span>⭐ {game.averageRating}/5 ({game.totalReviews} reviews)</span>
            <span>${game.currentPrice}</span>
          </div>
          <p>{game.description}</p>
          {game.storeLinks.steam && (
            <a href={game.storeLinks.steam} target="_blank" rel="noopener noreferrer">
              <button>Buy on Steam</button>
            </a>
          )}
        </div>
      </div>

      <div className="game-content">
        <div className="tabs">
          <button
            className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            Overview
          </button>
          <button
            className={`tab-btn ${activeTab === 'gallery' ? 'active' : ''}`}
            onClick={() => setActiveTab('gallery')}
          >
            Gallery
          </button>
          <button
            className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
            onClick={() => setActiveTab('reviews')}
          >
            Reviews
          </button>
          <button
            className={`tab-btn ${activeTab === 'forums' ? 'active' : ''}`}
            onClick={() => setActiveTab('forums')}
          >
            Forums
          </button>
        </div>

        {activeTab === 'overview' && (
          <div className="tab-content">
            <div className="overview-row">
              <div>
                <h3>Genres</h3>
                <div className="genres">
                  {game.genres.map((genre) => (
                    <span key={genre} className="genre-tag">
                      {genre}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <h3>Release Date</h3>
                <p>{new Date(game.releaseDate).toLocaleDateString()}</p>
              </div>
              <div>
                <h3>Developer</h3>
                <p>{game.developerId?.name}</p>
              </div>
            </div>

            {game.trailer && (
              <div className="trailer-section">
                <h3>Trailer</h3>
                <ReactPlayer url={game.trailer} controls />
              </div>
            )}
          </div>
        )}

        {activeTab === 'gallery' && (
          <div className="tab-content">
            <div className="image-carousel">
              <img src={game.screenshots[currentImageIndex]} alt="Screenshot" />
              <div className="carousel-controls">
                <button
                  onClick={() =>
                    setCurrentImageIndex(
                      (prev) => (prev - 1 + game.screenshots.length) % game.screenshots.length
                    )
                  }
                >
                  ❮
                </button>
                <span>
                  {currentImageIndex + 1} / {game.screenshots.length}
                </span>
                <button
                  onClick={() =>
                    setCurrentImageIndex((prev) => (prev + 1) % game.screenshots.length)
                  }
                >
                  ❯
                </button>
              </div>
            </div>

            <div className="thumbnails">
              {game.screenshots.map((screenshot, index) => (
                <img
                  key={index}
                  src={screenshot}
                  alt={`Thumbnail ${index}`}
                  className={currentImageIndex === index ? 'active' : ''}
                  onClick={() => setCurrentImageIndex(index)}
                />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="tab-content">
            {user && (
              <div className="review-form">
                <h3>Write a Review</h3>
                <form onSubmit={handleReviewSubmit}>
                  <div>
                    <label>Rating</label>
                    <StarRatings
                      rating={reviewForm.rating}
                      changeRating={(rating) =>
                        setReviewForm({ ...reviewForm, rating })
                      }
                      starDimension="30px"
                      starSpacing="5px"
                    />
                  </div>
                  <input
                    type="text"
                    placeholder="Review Title"
                    value={reviewForm.title}
                    onChange={(e) =>
                      setReviewForm({ ...reviewForm, title: e.target.value })
                    }
                    required
                  />
                  <textarea
                    placeholder="Write your review..."
                    value={reviewForm.content}
                    onChange={(e) =>
                      setReviewForm({ ...reviewForm, content: e.target.value })
                    }
                    required
                  />
                  <button type="submit">Submit Review</button>
                </form>
              </div>
            )}

            <div className="reviews-list">
              <h3>User Reviews</h3>
              {reviews.map((review) => (
                <div key={review._id} className="review-item">
                  <div className="review-header">
                    <strong>{review.userId?.name}</strong>
                    <span className="rating">
                      {'⭐'.repeat(review.rating)}
                    </span>
                  </div>
                  <h4>{review.title}</h4>
                  <p>{review.content}</p>
                  <small>{new Date(review.createdAt).toLocaleDateString()}</small>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'forums' && (
          <div className="tab-content">
            {user && (
              <div className="forum-form">
                <h3>Start a Discussion</h3>
                <form onSubmit={handleThreadSubmit}>
                  <input
                    type="text"
                    placeholder="Thread Title"
                    value={threadForm.title}
                    onChange={(e) =>
                      setThreadForm({ ...threadForm, title: e.target.value })
                    }
                    required
                  />
                  <textarea
                    placeholder="What do you want to discuss?"
                    value={threadForm.content}
                    onChange={(e) =>
                      setThreadForm({ ...threadForm, content: e.target.value })
                    }
                    required
                  />
                  <button type="submit">Create Thread</button>
                </form>
              </div>
            )}

            <div className="threads-list">
              <h3>Discussion Threads</h3>
              {threads.map((thread) => (
                <div key={thread._id} className="thread-item">
                  <h4>{thread.title}</h4>
                  <div className="thread-meta">
                    <span>{thread.creatorId?.name}</span>
                    <span>{thread.posts.length} replies</span>
                    <span>{new Date(thread.createdAt).toLocaleDateString()}</span>
                  </div>
                  <p className="first-post">{thread.posts[0]?.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default GameDetail;
