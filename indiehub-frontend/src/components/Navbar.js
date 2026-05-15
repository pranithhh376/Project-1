import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Navbar.css';

function Navbar() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand" onClick={() => navigate('/')}>
          <span className="brand-text">INDIEHUB</span>
        </div>
        <div className="navbar-menu">
          <a href="/">Home</a>
          <a href="/games">Games</a>
          {user && <a href="/my-games">My Games</a>}
          <a href="/trending">Trending</a>
        </div>
        <div className="navbar-auth">
          {user ? (
            <>
              <span className="user-name">{user.name}</span>
              <button className="logout-btn" onClick={logout}>Logout</button>
            </>
          ) : (
            <>
              <button onClick={() => navigate('/login')}>Login</button>
              <button onClick={() => navigate('/register')}>Register</button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
