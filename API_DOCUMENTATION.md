# API Documentation - IndieGamer Hub

Base URL: `http://localhost:5000/api`

All requests require `Content-Type: application/json`

Protected endpoints require: `Authorization: Bearer <token>`

---

## 🔐 Authentication Endpoints

### Register New User
```
POST /auth/register

Request:
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "gamer" or "developer"
}

Response: 201 Created
{
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "123abc",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "gamer"
  }
}
```

### Login
```
POST /auth/login

Request:
{
  "email": "john@example.com",
  "password": "password123"
}

Response: 200 OK
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "id": "123abc",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "gamer"
  }
}
```

### Get User Profile
```
GET /auth/profile

Headers: Authorization: Bearer <token>

Response: 200 OK
{
  "_id": "123abc",
  "name": "John Doe",
  "email": "john@example.com",
  "role": "gamer",
  "profileImage": "",
  "bio": "",
  "createdAt": "2024-01-18T10:00:00Z"
}
```

---

## 🎮 Game Endpoints

### Create Game (Developer Only)
```
POST /games

Headers: Authorization: Bearer <token>

Request:
{
  "title": "Cyberneon Runner",
  "description": "Fast-paced endless runner",
  "genres": ["Action", "Indie"],
  "releaseDate": "2024-01-15",
  "steamAppId": "570",
  "screenshots": ["https://example.com/img1.jpg", "https://example.com/img2.jpg"],
  "trailer": "https://www.youtube.com/watch?v=xxxxx",
  "storeLinks": {
    "steam": "https://steampowered.com/app/570",
    "epic": "https://epicgames.com/...",
    "itch": "https://itch.io/..."
  }
}

Response: 201 Created
{
  "message": "Game created successfully",
  "game": { ... game object ... }
}
```

### Get All Games
```
GET /games?genre=Action&search=Cyberneon&featured=true&trending=true

Query Parameters (all optional):
- genre: Filter by genre
- search: Search by title (case-insensitive)
- featured: true/false - show only featured games
- trending: true/false - show trending games (most reviews in 7 days)

Response: 200 OK
[
  {
    "_id": "123abc",
    "title": "Cyberneon Runner",
    "description": "Fast-paced endless runner",
    "genres": ["Action", "Indie"],
    "releaseDate": "2024-01-15",
    "developerId": { ... user object ... },
    "screenshots": [...],
    "trailer": "",
    "storeLinks": {...},
    "currentPrice": 4.99,
    "averageRating": 4.5,
    "totalReviews": 12,
    "isFeatured": false,
    "createdAt": "2024-01-18T10:00:00Z"
  },
  ...
]
```

### Get Single Game
```
GET /games/:id

Response: 200 OK
{
  "game": { ... full game object ... },
  "reviews": [
    {
      "_id": "456def",
      "gameId": "123abc",
      "userId": { "name": "Alice", "profileImage": "" },
      "rating": 5,
      "title": "Amazing game!",
      "content": "This is the best indie game I've played",
      "helpful": 3,
      "createdAt": "2024-01-18T09:00:00Z"
    },
    ...
  ]
}
```

### Get Upcoming Games
```
GET /games/upcoming

Response: 200 OK
[ ... sorted by releaseDate ... ]
```

### Update Game (Developer/Admin Only)
```
PUT /games/:id

Headers: Authorization: Bearer <token>

Request (any fields to update):
{
  "title": "New Title",
  "description": "Updated description",
  "currentPrice": 5.99
}

Response: 200 OK
{
  "message": "Game updated successfully",
  "game": { ... updated game object ... }
}
```

### Delete Game (Developer/Admin Only)
```
DELETE /games/:id

Headers: Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Game deleted successfully"
}
```

---

## ⭐ Review Endpoints

### Create Review
```
POST /reviews

Headers: Authorization: Bearer <token>

Request:
{
  "gameId": "123abc",
  "rating": 5,
  "title": "Amazing game!",
  "content": "This is the best indie game I've played. Highly recommend!"
}

Response: 201 Created
{
  "message": "Review created successfully",
  "review": {
    "_id": "456def",
    "gameId": "123abc",
    "userId": "user123",
    "rating": 5,
    "title": "Amazing game!",
    "content": "This is the best indie game I've played. Highly recommend!",
    "helpful": 0,
    "createdAt": "2024-01-18T09:00:00Z"
  }
}
```

### Get Game Reviews
```
GET /reviews/game/:gameId

Response: 200 OK
[
  {
    "_id": "456def",
    "gameId": "123abc",
    "userId": { "name": "Alice", "profileImage": "" },
    "rating": 5,
    "title": "Amazing game!",
    "content": "This is the best indie game I've played",
    "helpful": 3,
    "createdAt": "2024-01-18T09:00:00Z"
  },
  ...
]
```

### Update Review
```
PUT /reviews/:id

Headers: Authorization: Bearer <token>

Request (any fields to update):
{
  "rating": 4,
  "title": "Updated title",
  "content": "Updated content"
}

Response: 200 OK
{
  "message": "Review updated successfully",
  "review": { ... updated review ... }
}
```

### Delete Review
```
DELETE /reviews/:id

Headers: Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Review deleted successfully"
}
```

---

## 💬 Forum/Thread Endpoints

### Create Thread
```
POST /threads

Headers: Authorization: Bearer <token>

Request:
{
  "gameId": "123abc",
  "title": "Best strategies for level 5",
  "content": "Has anyone found a good strategy for beating level 5? I'm stuck!"
}

Response: 201 Created
{
  "message": "Thread created successfully",
  "thread": {
    "_id": "789ghi",
    "title": "Best strategies for level 5",
    "gameId": "123abc",
    "creatorId": { "name": "Alice", "profileImage": "" },
    "posts": [
      {
        "_id": "post1",
        "content": "Has anyone found a good strategy for beating level 5? I'm stuck!",
        "userId": { "name": "Alice", "profileImage": "" },
        "createdAt": "2024-01-18T09:00:00Z"
      }
    ],
    "createdAt": "2024-01-18T09:00:00Z"
  }
}
```

### Get Threads for Game
```
GET /threads/game/:gameId

Response: 200 OK
[
  {
    "_id": "789ghi",
    "title": "Best strategies for level 5",
    "gameId": "123abc",
    "creatorId": { "name": "Alice", "profileImage": "" },
    "posts": [...],
    "createdAt": "2024-01-18T09:00:00Z"
  },
  ...
]
```

### Get Single Thread
```
GET /threads/:id

Response: 200 OK
{
  "_id": "789ghi",
  "title": "Best strategies for level 5",
  "gameId": "123abc",
  "creatorId": { "name": "Alice", "profileImage": "" },
  "posts": [
    {
      "_id": "post1",
      "content": "Has anyone found a good strategy for beating level 5?",
      "userId": { "name": "Alice", "profileImage": "" },
      "createdAt": "2024-01-18T09:00:00Z"
    },
    {
      "_id": "post2",
      "content": "Try jumping at the right moment!",
      "userId": { "name": "Bob", "profileImage": "" },
      "createdAt": "2024-01-18T09:05:00Z"
    }
  ]
}
```

### Add Post to Thread
```
POST /threads/:id/posts

Headers: Authorization: Bearer <token>

Request:
{
  "content": "Try jumping at the right moment!"
}

Response: 201 Created
{
  "message": "Post added successfully",
  "thread": { ... updated thread with new post ... }
}
```

### Delete Thread (Creator/Admin Only)
```
DELETE /threads/:id

Headers: Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Thread deleted successfully"
}
```

---

## 👨‍💼 Admin Endpoints

### Toggle Featured Status (Admin Only)
```
POST /admin/games/:id/toggle-featured

Headers: Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Game featured status updated",
  "game": {
    ... game object with isFeatured toggled ...
  }
}
```

### Get Featured Games
```
GET /admin/featured-games

Response: 200 OK
[
  {
    "_id": "123abc",
    "title": "Cyberneon Runner",
    "isFeatured": true,
    ... other game fields ...
  },
  ...
]
```

---

## 🔄 Data Aggregation

### Average Rating Calculation
When a new review is posted:
1. Fetch all reviews for the game
2. Calculate: averageRating = sum(all ratings) / count(all reviews)
3. Update Game document with calculated value
4. Game now appears in different search/sort positions

Example:
```
5 reviews: [5, 4, 5, 3, 4]
Average: (5+4+5+3+4)/5 = 4.2 stars
```

---

## ⚠️ Error Responses

### 400 Bad Request
```json
{
  "message": "Invalid input data"
}
```

### 401 Unauthorized
```json
{
  "message": "Invalid credentials"
}
```

### 403 Forbidden
```json
{
  "message": "Admin access required"
}
```

### 404 Not Found
```json
{
  "message": "Game not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Internal server error"
}
```

---

## 🔑 Authentication Token

All protected endpoints require token in header:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

Token expiration: 7 days

To get token:
1. Register or login
2. Save token from response
3. Include in every protected request

Token stored in browser localStorage automatically by frontend.

---

## 📝 Testing with cURL

### Register
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"123456","role":"gamer"}'
```

### Create Game
```bash
curl -X POST http://localhost:5000/api/games \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{"title":"Game Title","description":"Description","genres":["Action"]}'
```

### Get Games
```bash
curl http://localhost:5000/api/games?genre=Action&search=game
```

---

## 📱 Frontend API Usage

The frontend uses Axios with automatic token injection:

```javascript
// Automatic Bearer token added to all requests
const response = await api.post('/games', gameData);
const games = await api.get('/games');
```

No manual header configuration needed!

---

## 🚀 Rate Limiting

Currently: No rate limiting
For production: Implement express-rate-limit

---

## 📊 Pagination (Future)

Future versions will support:
```
GET /games?page=1&limit=20
```

Currently returns all matching games.

---

