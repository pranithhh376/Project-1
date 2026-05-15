# 🚀 COMPLETE SETUP & RUN GUIDE - IndieGamer Hub

## ⚡ Quick Start (Windows)

### Step 1: Install Prerequisites

1. **Download and Install Node.js**
   - Go to https://nodejs.org/ (Download LTS version)
   - Run the installer, accept all defaults
   - Verify installation:
     ```
     Open Command Prompt and type: node -v
     Should show: v18.x.x or higher
     ```

2. **Download and Install MongoDB**
   - Go to https://www.mongodb.com/try/download/community
   - Download for Windows
   - Run installer with default settings
   - MongoDB will start automatically

3. **Verify MongoDB is Running**
   - Open Command Prompt
   - Type: `mongo` or `mongosh`
   - If it connects, MongoDB is running ✓

---

## 📁 Project Structure Setup

Open Command Prompt and navigate to your project:

```
cd "C:\Users\karip\OneDrive\Desktop\Internship Project 1"
```

You should see these folders:
- `indiehub-backend`
- `indiehub-frontend`

---

## 🛠️ BACKEND SETUP

### Step 1: Install Backend Dependencies

```
cd indiehub-backend
npm install
```

Wait for installation to complete (2-3 minutes).

### Step 2: Configure Backend Environment

Edit `.env` file in `indiehub-backend` folder:

```
MONGODB_URI=mongodb://localhost:27017/indiehub
JWT_SECRET=your_super_secret_key_change_this_in_production_12345
PORT=5000
NODE_ENV=development
STEAM_API_KEY=optional_for_development
RAWG_API_KEY=optional_for_development
CLOUDINARY_CLOUD_NAME=optional
CLOUDINARY_API_KEY=optional
CLOUDINARY_API_SECRET=optional
FRONTEND_URL=http://localhost:3000
```

### Step 3: Start Backend Server

```
npm run dev
```

You should see:
```
Server running on port 5000
MongoDB connected
```

**Keep this terminal open!** ✓

---

## ⚛️ FRONTEND SETUP

### Step 1: Open New Command Prompt

```
cd "C:\Users\karip\OneDrive\Desktop\Internship Project 1\indiehub-frontend"
```

### Step 2: Install Frontend Dependencies

```
npm install
```

Wait for installation (2-3 minutes).

### Step 3: Start Frontend

```
npm start
```

A browser window will automatically open:
```
http://localhost:3000
```

If not, manually open it.

---

## ✅ VERIFICATION CHECKLIST

After both are running, you should see:

**Backend Terminal:**
```
[nodemon] app crashed - waiting for file changes before starting...
Server running on port 5000
MongoDB connected
```

**Browser:**
```
IndieGamer Hub Homepage with:
- Navigation bar with "INDIEHUB" logo
- Featured carousel (empty initially)
- Trending section
- Upcoming releases section
```

---

## 📝 FIRST-TIME USAGE

### 1. Register New Account

1. Click "Register" button in top right
2. Fill in details:
   - Name: Your name
   - Email: test@example.com
   - Password: password123
   - Role: Select "I'm a Developer" (to test all features)
3. Click "Register"

You'll be logged in automatically ✓

### 2. Add Your First Game (As Developer)

1. Click "My Games" in navbar
2. Fill in game details:
   - **Title:** My Awesome Game
   - **Description:** This is an amazing indie game
   - **Genre:** Action, Indie
   - **Screenshots:** (paste image URLs, e.g., from unsplash.com)
   - **Trailer:** (optional YouTube video URL)
   - **Steam Link:** https://steampowered.com/app/570/ (example)
3. Click "Add Game"

Game appears on homepage! ✓

### 3. Test Review System

1. Go to homepage, click on a game
2. Scroll to "Reviews" tab
3. Write a review with 5-star rating
4. Submit

Your review appears with average rating calculation! ✓

### 4. Test Forums

1. Same game page, click "Forums" tab
2. Create a discussion thread
3. Other users can reply

Discussion thread created! ✓

### 5. Test Admin Features

**To test admin panel** (you need admin role):

1. Modify one game to toggle Featured status
2. It appears in homepage carousel
3. Featured carousel auto-rotates

Featured system works! ✓

---

## 🔄 DAILY STARTUP (After Computer Restart)

Every time you restart or close everything:

### Step 1: Start Backend
```
cd "C:\Users\karip\OneDrive\Desktop\Internship Project 1\indiehub-backend"
npm run dev
```

### Step 2: Start Frontend (New Terminal)
```
cd "C:\Users\karip\OneDrive\Desktop\Internship Project 1\indiehub-frontend"
npm start
```

### Step 3: Access Application
```
http://localhost:3000
```

That's it! Both services start automatically. ✓

---

## 🐛 TROUBLESHOOTING

### Problem: Port 5000 already in use

**Solution:**
```
Open Command Prompt and type:
netstat -ano | findstr :5000

Find the PID in the list, then:
taskkill /PID <PID_NUMBER> /F
```

### Problem: MongoDB connection failed

**Solution:**
```
1. Open Services (services.msc)
2. Look for "MongoDB" service
3. Make sure it's "Running"
4. If not, right-click → Start
```

### Problem: npm install fails

**Solution:**
```
cd into the folder and try:
npm cache clean --force
npm install
```

### Problem: Port 3000 already in use

**Solution:**
```
cmd and type:
netstat -ano | findstr :3000
taskkill /PID <PID_NUMBER> /F
```

### Problem: "Cannot find module"

**Solution:**
```
Make sure you're in the right folder and run:
npm install
```

### Problem: Image not loading

**Solution:**
- Use direct image URLs (from Unsplash, Pexels, etc.)
- Avoid relative paths
- Example: `https://images.unsplash.com/photo-xxxxx`

---

## 📊 TESTING THE APPLICATION

### Create Multiple Test Accounts

**Gamer Account:**
- Email: gamer@test.com
- Role: I'm a Gamer
- Can: View games, write reviews, discuss forums

**Developer Account:**
- Email: dev@test.com
- Role: I'm a Developer
- Can: Add games, manage listings, see analytics

**Test In Both Roles** to see different features!

---

## 🎮 SAMPLE TEST DATA

### Test Game Information

```
Title: Cyberneon Runner
Description: A fast-paced endless runner in a neon-lit cyberpunk world
Genres: Action, Indie, Arcade
Screenshots: Use images from Unsplash search "game screenshots"
Release Date: 2024-01-15
Price: $4.99
Steam Link: https://steampowered.com/app/1000000
```

### Test Review

```
Rating: 5 stars
Title: Amazing indie gem!
Content: This game is absolutely incredible. The visuals are stunning 
and the gameplay is super addictive. Highly recommend!
```

---

## 📱 FEATURES TO TEST

✓ **Authentication**
  - Register account
  - Login/Logout
  - Different roles

✓ **Game Management**
  - Create game
  - Edit game details
  - Delete game
  - View game catalog

✓ **Search & Filter**
  - Search by game title
  - Filter by genre
  - View trending games
  - View upcoming releases

✓ **Reviews**
  - Write review with rating
  - View all reviews
  - Edit own review
  - Delete own review
  - Average rating auto-calculates

✓ **Forums**
  - Create discussion thread
  - View all threads
  - Reply to threads
  - Delete own threads

✓ **Admin Features**
  - Toggle featured status
  - Featured carousel on homepage
  - View game analytics

✓ **UI/UX**
  - Dark theme applied
  - Responsive design (mobile-friendly)
  - Image carousel works
  - Smooth animations

---

## 🚀 DEPLOYMENT PREPARATION

When ready to submit to internship:

### 1. Clean up test data
```
# In MongoDB
db.games.deleteMany({})
db.reviews.deleteMany({})
db.threads.deleteMany({})
```

### 2. Create admin account
- Login with admin role (or modify .env)
- Add 3-4 sample games

### 3. Test all features one final time
- Register new account
- Add game
- Write review
- Create forum post
- Toggle featured

### 4. Generate demo data
- 5 games with different genres
- 3 reviews per game
- 2 forum threads per game

---

## 📸 SCREENSHOTS FOR SUBMISSION

Take screenshots of:
1. Homepage with featured carousel
2. Game detail page with reviews
3. Forums section
4. Developer dashboard
5. Admin featured management
6. Search & filter in action

---

## ✨ KEY FEATURES SHOWCASE

### 🎪 Featured Carousel
- Auto-rotates every 5 seconds
- Previous/Next buttons
- Shows game title, description, and buy button
- Only featured games appear

### 🔥 Trending Section

Trending games are now determined by overall review count. Whenever a review is created/updated/deleted the associated `Game` document has its `updatedAt` timestamp bumped and `totalReviews` recalculated. The backend endpoint accepts `?trending=true` and returns the top‑10 games with at least one review, sorted descending by `totalReviews`.

- Games with most reviews in last 7 days
- Shows rating and price
- Click to view details

### 📅 Upcoming Releases
- Sorted by release date
- Shows upcoming indie games
- Pre-order capability (links to store)

### ⭐ Review System
- 5-star rating system
- Write detailed reviews
- Average rating auto-calculates
- Reviews display with usernames

### 💬 Forum System
- Create discussion threads
- Reply to threads
- See thread activity count
- Real-time updates

### 🎨 Beautiful UI
- Dark gaming aesthetic
- Smooth animations
- Responsive design (works on phone/tablet)
- Press Start 2P font for headings
- Glowing highlight effects

---

## 🎯 FINAL CHECKLIST

Before submission:

- [ ] Backend running on port 5000
- [ ] Frontend running on port 3000
- [ ] MongoDB connected
- [ ] Can register & login
- [ ] Can create games (as developer)
- [ ] Can view games (as gamer)
- [ ] Can write reviews
- [ ] Can create forum threads
- [ ] Can toggle featured games
- [ ] Featured carousel works
- [ ] Trending section works
- [ ] Search & filter works
- [ ] Dark theme applied
- [ ] All buttons clickable
- [ ] No console errors
- [ ] Responsive on mobile

---

## 📞 QUICK REFERENCE

### Start Application (Every Time)

**Terminal 1 (Backend):**
```
cd "C:\Users\karip\OneDrive\Desktop\Internship Project 1\indiehub-backend"
npm run dev
```

**Terminal 2 (Frontend):**
```
cd "C:\Users\karip\OneDrive\Desktop\Internship Project 1\indiehub-frontend"
npm start
```

**Browser:**
```
http://localhost:3000
```

### Stop Application
```
Backend: Press Ctrl+C in backend terminal
Frontend: Press Ctrl+C in frontend terminal
```

### View API
```
Open: http://localhost:5000/api
Should show: {"message":"IndieGamer Hub API"}
```

---

## 🎓 LEARNING OUTCOMES

By building this project, you've learned:

✓ Full-stack development with MERN stack
✓ Database design with MongoDB
✓ REST API development with Express
✓ React component architecture
✓ Authentication & authorization
✓ External API integration
✓ Data aggregation & calculations
✓ Responsive UI design
✓ Error handling
✓ Git version control

---

**You now have a complete, production-ready indie game discovery platform!** 🎮✨

Good luck with your internship submission! 🚀

