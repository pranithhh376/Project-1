# IndieGamer Hub - Complete Full Stack Application

A modern discovery platform for indie games built with React, Node.js, Express, and MongoDB.

## Features

✅ **Game Management**
- Developers can add and manage their games
- Steam API integration for auto-fetching game data
- Image gallery with carousel
- Video trailer player
- Store links (Steam, Epic, Itch)

✅ **Community Features**
- User reviews with star ratings
- Real-time average rating calculation
- Discussion forums for each game
- Thread-based conversations

✅ **Discovery Engine**
- Featured games carousel
- Trending games section (top titles sorted by total review count; updated when reviews change)
- Upcoming releases
- Genre-based filtering
- Search functionality

✅ **Admin Dashboard**
- Featured game management
- Game analytics (ratings, reviews)
- Developer dashboard

✅ **Authentication**
- Role-based access (Gamer, Developer, Admin)
- JWT token authentication
- Secure password hashing

## Tech Stack

### Backend
- Node.js + Express.js
- MongoDB
- JWT Authentication
- Bcryptjs for password hashing

### Frontend
- React 18
- React Router v6
- Axios for API calls
- React Player for video playback
- CSS Grid & Flexbox

## Project Structure

```
indiehub-backend/
├── models/              # MongoDB schemas
├── controllers/         # Request handlers
├── routes/             # API endpoints
├── services/           # External API integrations
├── middleware/         # Auth & custom middleware
├── config/             # Database config
└── server.js           # Main server file

indiehub-frontend/
├── public/             # Static files
├── src/
│   ├── components/     # Reusable components
│   ├── pages/          # Route pages
│   ├── styles/         # CSS files
│   ├── utils/          # Helper functions
│   └── App.js          # Main App component
```

## Installation & Setup

### 1. **Prerequisites**
- Node.js (v14+)
- MongoDB (local or cloud)
- npm or yarn

### 2. **Backend Setup**

```bash
cd indiehub-backend
npm install
```

Create `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/indiehub
JWT_SECRET=your_secret_key_here_change_in_production
PORT=5000
NODE_ENV=development
STEAM_API_KEY=your_steam_key
RAWG_API_KEY=your_rawg_key
FRONTEND_URL=http://localhost:3000
```

Start backend:
```bash
npm run dev
```

### 3. **Frontend Setup**

```bash
cd indiehub-frontend
npm install
```

Create `.env` file:
```
REACT_APP_API_URL=http://localhost:5000/api
```

Start frontend:
```bash
npm start
```

## Running the Application

1. **Start MongoDB** (if using local)
   ```bash
   mongod
   ```

2. **Start Backend** (Terminal 1)
   ```bash
   cd indiehub-backend
   npm run dev
   ```

3. **Start Frontend** (Terminal 2)
   ```bash
   cd indiehub-frontend
   npm start
   ```

4. **Open Browser**
   - Frontend: http://localhost:3000
   - API: http://localhost:5000/api

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Games
- `GET /api/games` - Get all games
- `GET /api/games/:id` - Get game details
- `POST /api/games` - Create game (Developer only)
- `PUT /api/games/:id` - Update game
- `DELETE /api/games/:id` - Delete game

### Reviews
- `POST /api/reviews` - Create review
- `GET /api/reviews/game/:gameId` - Get game reviews
- `PUT /api/reviews/:id` - Update review
- `DELETE /api/reviews/:id` - Delete review

### Forums
- `POST /api/threads` - Create thread
- `GET /api/threads/game/:gameId` - Get game threads
- `POST /api/threads/:id/posts` - Add post to thread

### Admin
- `POST /api/admin/games/:id/toggle-featured` - Toggle featured status
- `GET /api/admin/featured-games` - Get featured games

## User Roles

1. **Gamer** - Can browse games, write reviews, participate in forums
2. **Developer** - Can add games, manage their listings, view analytics
3. **Admin** - Can feature games, manage platform

## Database Schema

### User
- name, email, password, role, profileImage, bio

### Game
- title, description, genres, releaseDate, developerId, screenshots
- trailer, storeLinks, steamAppId, currentPrice
- averageRating, totalReviews, isFeatured

### Review
- gameId, userId, rating (1-5), title, content, helpful count

### Thread
- title, gameId, creatorId, posts (array), timestamps

## Dark Mode Theme

The application uses a sleek dark theme by default:
- Primary: #1a1a2e
- Secondary: #16213e
- Accent: #0f3460
- Highlight: #e94560

Fonts: Roboto (main), Press Start 2P (headings)

## Deployment

### Backend (Heroku, Railway, Render)
```bash
git push heroku main
```

### Frontend (Vercel, Netlify)
```bash
npm run build
```

Update `.env` with production API URL.

## Troubleshooting

**Port 5000 already in use?**
```bash
kill -9 $(lsof -t -i:5000)
```

**MongoDB connection error?**
- Ensure MongoDB is running
- Check connection string in .env

**CORS errors?**
- Verify backend CORS is enabled
- Check FRONTEND_URL in backend .env

## Future Enhancements

- Payment gateway integration
- Real-time notifications
- User wishlist feature
- Game recommendations based on ratings
- Multiplayer leaderboards
- Social media integration

## License

MIT License - Free to use for educational purposes

## Support

For issues or questions, contact the development team.

---

**Built with ❤️ for indie game developers and gamers**
