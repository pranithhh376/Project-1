# 🎮 HOW TO ACCESS THE WEBPAGE - Quick Reference Guide

## ✨ THE EASY WAY (Windows Users)

### Option 1: Use the Batch Script (RECOMMENDED)

1. **Navigate to Project Folder**
   ```
   Open File Explorer
   Go to: C:\Users\karip\OneDrive\Desktop\Internship Project 1
   ```

2. **Double-Click** `start.bat`
   
   This will:
   - Automatically start MongoDB (if installed)
   - Start backend server on port 5000
   - Start frontend server on port 3000
   - Open http://localhost:3000 in your browser automatically

3. **Browser Opens Automatically** 
   - You'll see the IndieGamer Hub homepage
   - Ready to use!

### Option 2: Manual Startup (If Batch Script Doesn't Work)

#### Terminal 1 - Start Backend

```
1. Open Command Prompt
2. Type: cd "C:\Users\karip\OneDrive\Desktop\Internship Project 1\indiehub-backend"
3. Press Enter
4. Type: npm run dev
5. Wait for message: "Server running on port 5000"
6. KEEP THIS WINDOW OPEN
```

#### Terminal 2 - Start Frontend

```
1. Open NEW Command Prompt (Start Menu → cmd)
2. Type: cd "C:\Users\karip\OneDrive\Desktop\Internship Project 1\indiehub-frontend"
3. Press Enter
4. Type: npm start
5. Browser will open automatically at http://localhost:3000
6. KEEP THIS WINDOW OPEN
```

---

## 🌐 ACCESSING THE APPLICATION

### After Starting Services

**Open Your Browser** (Chrome, Firefox, Edge, Safari)

```
Go to: http://localhost:3000
```

You should see:
```
- INDIEHUB logo at top
- Dark gaming interface
- Navigation menu
- Featured games carousel (if any games added)
```

### What Each URL Does

```
http://localhost:3000          → Homepage (Featured, Trending, Upcoming)
http://localhost:3000/games    → Game Catalog with filters
http://localhost:3000/login    → Login page
http://localhost:3000/register → Registration page
http://localhost:3000/my-games → Developer dashboard (logged in only)
http://localhost:3000/game/:id → Individual game page with reviews & forums
```

---

## 🔄 EVERY TIME YOU RESTART YOUR COMPUTER

After closing everything and restarting your PC:

### Quick Steps:

1. **Double-click** `start.bat` in the project folder
2. **Wait 5-10 seconds** for services to start
3. **Browser opens automatically** with the application
4. **Enjoy!**

OR if batch script fails:

1. Open Command Prompt
2. Navigate to: `C:\Users\karip\OneDrive\Desktop\Internship Project 1\indiehub-backend`
3. Type: `npm run dev`
4. Open NEW Command Prompt
5. Navigate to: `C:\Users\karip\OneDrive\Desktop\Internship Project 1\indiehub-frontend`
6. Type: `npm start`
7. Browser opens automatically

---

## 🛑 STOPPING THE APPLICATION

### When You Want to Stop

**Terminal Method:**
- In backend terminal: Press `Ctrl + C`
- In frontend terminal: Press `Ctrl + C`
- Close both terminal windows

**Browser Method:**
- Just close the browser window (backend keeps running)
- To fully stop, use terminal method above

---

## 🐛 COMMON ISSUES & SOLUTIONS

### Browser Shows "Cannot Reach Server"

**Problem:** You see "ERR_CONNECTION_REFUSED"

**Solution:**
1. Make sure backend terminal shows: "Server running on port 5000"
2. Make sure frontend terminal shows: "On Your Network: http://..."
3. Wait 30 seconds after starting services
4. Refresh browser page (F5)

### Nothing Happens When I Double-Click start.bat

**Solution:**
- Right-click start.bat
- Select "Edit"
- Check if file has content
- If empty, delete and use manual startup method

### Port Already in Use Error

**Problem:** "Port 5000 already in use" or "Port 3000 already in use"

**Solution:**
```
1. Open Command Prompt
2. Type: netstat -ano | findstr :5000
3. Note the PID number
4. Type: taskkill /PID [PID_NUMBER] /F
5. Repeat for port 3000 if needed
6. Try starting again
```

### MongoDB Connection Failed

**Problem:** Backend shows "MongoDB connection error"

**Solution:**
1. Open Services app (services.msc)
2. Look for "MongoDB" in the list
3. If not running, right-click → Start
4. Try backend again

### "npm command not found"

**Problem:** Node.js not installed properly

**Solution:**
1. Download Node.js from: https://nodejs.org/
2. Run installer
3. Restart Command Prompt
4. Try again

### Image Not Loading

**Problem:** Game images appear broken

**Solution:**
- Use direct image URLs (https://...)
- Example: Copy image URL from Unsplash, Pexels, Pixabay
- Don't use local file paths

---

## 🎯 BASIC WORKFLOW

### First Time Using the App

1. **Start Application** (using start.bat or manual method)
2. **Wait for browser** to open at http://localhost:3000
3. **Click Register** button (top right)
4. **Fill registration form**
   - Name: Your Name
   - Email: test@example.com
   - Password: password123
   - Role: I'm a Developer (to test all features)
5. **Click Register**
6. **You're logged in!** See "My Games" option in navbar
7. **Add a Game**
   - Click "My Games"
   - Fill game details
   - Upload screenshot URLs
   - Click "Add Game"
8. **View Game** - Homepage shows your game!
9. **Write Review** - Click game, go to Reviews tab
10. **Create Thread** - Same game, Forums tab

---

## ✅ VERIFICATION CHECKLIST

After opening http://localhost:3000, verify:

- [ ] Page loads without errors
- [ ] Navbar shows "INDIEHUB" logo
- [ ] Can see "Home", "Games", "Login" buttons
- [ ] Page is dark-themed (not white)
- [ ] No red error messages

If all ✓, the app is running correctly!

---

## 🔐 DEFAULT TEST CREDENTIALS

After registration, use these to login:

```
Email: gamer@test.com
Password: password123
Role: Gamer
```

Or create your own during registration.

---

## 📱 MOBILE/TABLET ACCESS

From another device on same network:

1. Find your computer's IP address
   ```
   Open Command Prompt
   Type: ipconfig
   Look for "IPv4 Address" (e.g., 192.168.x.x)
   ```

2. On mobile/tablet, go to:
   ```
   http://YOUR_IP_ADDRESS:3000
   ```

3. Example:
   ```
   http://192.168.1.50:3000
   ```

**Note:** Only works on same WiFi network

---

## 🎮 FEATURES TO TRY IMMEDIATELY

After opening the app:

1. **Register** - Create account
2. **Login** - Enter credentials
3. **View Games** - Click "Games" in navbar
4. **Add Game** - Click "My Games" (if developer)
5. **Write Review** - Click game, write review
6. **Create Thread** - Click game, start discussion
7. **Search** - Use search bar on Games page
8. **Filter** - Filter by genre on Games page

---

## 📊 MONITORING THE APP

### Backend Terminal Should Show:

```
[nodemon] app crashed - waiting for file changes before starting...
Server running on port 5000
MongoDB connected
```

If you don't see this:
- Stop (Ctrl+C)
- Check .env file in indiehub-backend folder
- Verify MongoDB is running
- Try again

### Frontend Terminal Should Show:

```
Compiled successfully!

You can now view indiehub-frontend in the browser.

Local:            http://localhost:3000
On Your Network:  http://192.168.x.x:3000

Note that the development build is not optimized.
```

If you don't see this:
- Stop (Ctrl+C)
- Check internet connection
- Delete node_modules and run `npm install` again
- Try again

---

## 🚀 POWER USER TIPS

### Speed Up Startup

After first time setup:

```
1. Don't use start.bat
2. Keep both terminals open
3. Just restart from where they are
4. Much faster!
```

### View Database

Open MongoDB Compass or use command:

```
mongosh
show databases
use indiehub
db.games.find()
```

### View API Directly

Open browser and go to:

```
http://localhost:5000/api
```

Should show JSON response: `{"message":"IndieGamer Hub API"}`

### Check Network Requests

1. Open browser DevTools (F12)
2. Go to Network tab
3. Refresh page
4. See all API calls
5. Click on requests to see response

---

## 💾 WHERE ARE FILES SAVED

**Backend:** `C:\Users\karip\OneDrive\Desktop\Internship Project 1\indiehub-backend\`
**Frontend:** `C:\Users\karip\OneDrive\Desktop\Internship Project 1\indiehub-frontend\`
**Database:** `C:\data\db\` (MongoDB)

Images are stored as URLs (not locally).

---

## 🔄 WORKFLOW: FROM CLOSE TO OPEN

### Typical Daily Flow:

```
1. Restart Computer
2. Double-click start.bat
3. Wait 10 seconds
4. Browser opens automatically
5. http://localhost:3000
6. Ready to use!
```

**Total time: 30-60 seconds**

---

## 📝 SAVING YOUR WORK

All data is automatically saved to MongoDB!

**No manual save needed.**

When you:
- Add a game → Saved to DB ✓
- Write a review → Saved to DB ✓
- Create thread → Saved to DB ✓

Data persists even after closing app.

---

## 🌍 PRODUCTION DEPLOYMENT

When ready to deploy:

1. **Backend:** Deploy to Heroku, Railway, or Render
2. **Frontend:** Deploy to Vercel or Netlify
3. **Database:** Use MongoDB Atlas (cloud)
4. **Update URLs:** Change http://localhost:5000 to production URL

See README.md for deployment details.

---

## ⚡ TLDR (Too Long Didn't Read)

**Just need the quick version?**

1. **Double-click** `start.bat`
2. **Wait** 10 seconds
3. **Browser opens** automatically
4. **URL:** http://localhost:3000
5. **Done!** Enjoy the app 🎮

---

**Questions? Check SETUP_GUIDE.md for detailed instructions.**

**Happy coding! 🚀**

