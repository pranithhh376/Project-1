# System Design & Database Architecture

## Database Schema Relationships

```
┌─────────────────────────────────────────────────────────────┐
│                     INDIEHUB DATABASE                       │
└─────────────────────────────────────────────────────────────┘

USER COLLECTION
├── _id: ObjectId
├── name: String
├── email: String (unique)
├── password: String (hashed)
├── role: String (gamer|developer|admin)
├── profileImage: String
├── bio: String
└── createdAt: Date

                    ↓
      (One-to-Many Relationship)
                    ↓

GAME COLLECTION
├── _id: ObjectId
├── title: String
├── description: String
├── genres: Array[String]
├── releaseDate: Date
├── developerId: ObjectId → User._id
├── screenshots: Array[String]
├── trailer: String
├── storeLinks: {
│   ├── steam: String
│   ├── epic: String
│   └── itch: String
├── steamAppId: String
├── currentPrice: Number
├── averageRating: Number (calculated)
├── totalReviews: Number (calculated)
├── isFeatured: Boolean
└── createdAt/updatedAt: Date

      ↙─────────────┴─────────────↘

REVIEW COLLECTION          THREAD COLLECTION
├── _id: ObjectId          ├── _id: ObjectId
├── gameId: ObjectId → Game ├── title: String
├── userId: ObjectId → User ├── gameId: ObjectId → Game
├── rating: Number (1-5)   ├── creatorId: ObjectId → User
├── title: String          ├── posts: Array[{
├── content: String        │   ├── content: String
├── helpful: Number        │   ├── userId: ObjectId → User
└── createdAt: Date        │   └── createdAt: Date
                           │ }]
                           └── createdAt/updatedAt: Date

```

## API Architecture Flow

```
┌─────────────────────────────────────────────────────────────┐
│                      CLIENT (React Frontend)                │
│                      http://localhost:3000                  │
└────────────────────────────┬────────────────────────────────┘
                             │
                    (Axios with JWT Token)
                             │
                             ↓
┌─────────────────────────────────────────────────────────────┐
│                   EXPRESS.JS API SERVER                     │
│                     http://localhost:5000                   │
├─────────────────────────────────────────────────────────────┤
│ MIDDLEWARE LAYER                                            │
│ ├── CORS Middleware                                         │
│ ├── Express.json()                                          │
│ └── JWT Authentication Middleware                           │
├─────────────────────────────────────────────────────────────┤
│ ROUTES                                                      │
│ ├── /api/auth/register      → authController                │
│ ├── /api/auth/login         → authController                │
│ ├── /api/games              → gameController                │
│ ├── /api/reviews            → reviewController              │
│ ├── /api/threads            → threadController              │
│ └── /api/admin              → adminController               │
├─────────────────────────────────────────────────────────────┤
│ SERVICES LAYER                                              │
│ └── steamApi.js → Fetches external game data                │
└────────────────┬─────────────────────────────────────────────┘
                 │
        ↙────────┼────────↘
        │        │        │
        ↓        ↓        ↓
    ┌───────┬────────┬──────────┐
    │       │        │          │
 MONGO     STEAM   RAWG      IGDB
 DATABASE   API     API        API
    │
  (Data Persistence)
```

## Feature Flow

### 1. Game Discovery Flow
```
User Visits Homepage
    ↓
Frontend fetches:
  ├── Featured Games (isFeatured = true)
  ├── Trending Games (sorted by totalReviews, games bumped when reviews change)
  └── Upcoming Games (sorted by releaseDate)
    ↓
Display beautiful carousel & grids
```

### 2. Game Creation Flow (Developer)
```
Developer fills game form
    ↓
Optionally enters Steam App ID
    ↓
Backend calls steamApi.js
    ↓
Steam API returns: price, screenshots, release date, tags
    ↓
Backend auto-fills game data
    ↓
Game saved to MongoDB
    ↓
Game appears on homepage
```

### 3. Review System Flow
```
User submits review (rating 1-5)
    ↓
Review saved to Reviews collection
    ↓
Backend triggers aggregation:
  - Fetch ALL reviews for this game
  - Calculate average rating
  - Update Game.averageRating
    ↓
Game now shows updated rating
    ↓
Game resorts in Trending section
```

### 4. Forum Discussion Flow
```
User creates Thread with title + content
    ↓
Thread saves to MongoDB with:
  - gameId (linked to game)
  - creatorId (user who created)
  - posts array (contains initial post)
    ↓
Other users can reply (add posts to array)
    ↓
Thread updates updatedAt
    ↓
Display in Game Detail page Forums tab
```

### 5. Admin Featured Management Flow
```
Admin visits Admin Dashboard
    ↓
Clicks "Toggle Featured" on game
    ↓
Backend updates Game.isFeatured = true/false
    ↓
Frontend Featured Carousel updates
    ↓
Game appears/disappears from homepage carousel
```

## Authentication Flow

```
                    JWT Token Flow
                    
Register/Login
    ↓
Backend validates credentials
    ↓
Generate JWT: jwt.sign({userId, role}, SECRET)
    ↓
Return token to frontend
    ↓
Frontend stores in localStorage
    ↓
Each API request:
  Headers: {Authorization: "Bearer <token>"}
    ↓
Backend middleware verifies token
    ↓
Extract userId & role from decoded token
    ↓
Check permissions (role-based)
    ↓
Allow/Deny request
```

## User Roles & Permissions

```
┌──────────────────────────────────────────────────────┐
│ ROLE-BASED ACCESS CONTROL (RBAC)                   │
├──────────────────────────────────────────────────────┤
│                                                      │
│ GAMER                                               │
│ ✓ View games                                        │
│ ✓ Write reviews                                     │
│ ✓ Participate in forums                             │
│ ✗ Create/edit/delete games                          │
│ ✗ Access admin panel                                │
│                                                      │
├──────────────────────────────────────────────────────┤
│                                                      │
│ DEVELOPER                                           │
│ ✓ All gamer permissions                             │
│ ✓ Create games                                      │
│ ✓ Edit own games                                    │
│ ✓ Delete own games                                  │
│ ✓ View analytics (ratings, reviews)                 │
│ ✗ Toggle featured status                            │
│ ✗ Modify other developers' games                    │
│                                                      │
├──────────────────────────────────────────────────────┤
│                                                      │
│ ADMIN                                               │
│ ✓ All developer permissions                         │
│ ✓ Toggle featured status                            │
│ ✓ Delete any game                                   │
│ ✓ Manage platform settings                          │
│ ✓ View all analytics                                │
│                                                      │
└──────────────────────────────────────────────────────┘
```

## Data Aggregation: Average Rating Calculation

```
Review Submission Trigger
    ↓
reviewController.createReview()
    ↓
Save new review to Reviews collection
    ↓
const allReviews = await Review.find({ gameId })
    ↓
Loop through all reviews:
  averageRating = sum(all.rating) / count(all)
    ↓
Update Game document:
  Game.averageRating = calculated_value
  Game.totalReviews = reviews.length
    ↓
Result: Homepage/Search results resort automatically
```

## Image & Media Handling

```
Frontend Upload
    ↓
User provides URLs (screenshots, trailer)
    ↓
Store URLs as strings in Game document
    ↓
Frontend displays using <img> tags
    ↓
Optional: Implement Cloudinary for cloud storage
  - Upload to Cloudinary
  - Get CDN URL
  - Store URL in database
  - Display with optimized sizing
```

## Performance Optimizations

```
1. LAZY LOADING
   - Images load on scroll
   - Pagination for game lists
   - Thumbnail loading before full images

2. INDEXING
   - db.games.createIndex({title: "text"})
   - db.games.createIndex({developerId: 1})
   - db.games.createIndex({averageRating: -1})

3. CACHING
   - Featured games cached in frontend state
   - Trending calculation on demand
   - Consider Redis for session caching

4. PAGINATION
   - Load 20 games per page
   - Implement next/previous buttons
   - Reduce initial payload
```

## Security Measures

```
✓ Passwords: bcrypt hashing (salt rounds: 10)
✓ Authentication: JWT with expiration (7 days)
✓ Authorization: Role-based middleware
✓ CORS: Frontend URL whitelist
✓ Input Validation: express-validator
✓ Environment Variables: Sensitive data in .env
✓ MongoDB: Connection string not hardcoded
✓ API Rate Limiting: Consider for production
```

## Deployment Architecture

```
LOCAL DEVELOPMENT
├── Backend: localhost:5000
├── Frontend: localhost:3000
└── MongoDB: localhost:27017

PRODUCTION (AWS/Heroku/Railway)
├── Backend: backend.indiehub.com
├── Frontend: indiehub.com (CDN)
├── MongoDB: MongoDB Atlas (cloud)
├── Storage: AWS S3 or Cloudinary (images)
└── SSL/HTTPS: Enabled
```

## Error Handling Flow

```
User Action
    ↓
API Request
    ↓
Error Occurs?
    ├─ YES → Backend sends error response:
    │        {
    │          status: 400/401/403/500,
    │          message: "Specific error description"
    │        }
    │        ↓
    │        Frontend displays toast/alert
    │        ↓
    │        User sees error message
    │
    └─ NO → Success response sent
            ↓
            Frontend updates state
            ↓
            UI refreshed
```

## Scalability Considerations

```
Current: Single backend instance
Future:
├── Load Balancer (Nginx)
├── Multiple backend instances
├── Redis cache layer
├── MongoDB replica set
├── CDN for static assets
├── Separate image server
└── Message queue for notifications
```

---

**This architecture supports the complete indie game platform with:**
- 🎮 Game discovery & management
- 💬 Community engagement
- 📊 Analytics & featured management
- 🔐 Secure authentication
- 📈 Scalability for growth

