# 🚀 Global Entry Tracker - Web App Quick Start

## What You Got

A complete, production-ready web application to track Global Entry appointments!

### Files Included:
```
├── server.js              # Backend API server (Node.js/Express)
├── package.json           # Dependencies configuration
├── public/
│   └── index.html        # Frontend web app
├── README.md             # Full documentation
├── DEPLOYMENT.md         # Deployment guide
└── .gitignore           # Git ignore rules
```

---

## ⚡ Option 1: Run Locally (5 minutes)

### Prerequisites
- Install Node.js from https://nodejs.org/ (LTS version)

### Steps
1. **Download all files to a folder** (e.g., `global-entry-tracker`)

2. **Open terminal in that folder** and run:
   ```bash
   npm install
   npm start
   ```

3. **Open browser:**
   ```
   http://localhost:3000
   ```

That's it! You're running the tracker locally.

---

## 🌐 Option 2: Deploy as Web App (5 minutes)

### Recommended: Render.com (Free, Always On)

1. **Create GitHub account** (if you don't have one)
   - Go to https://github.com
   - Sign up for free

2. **Create new repository**
   - Click "New repository"
   - Name it: `global-entry-tracker`
   - Make it Public
   - Don't initialize with README
   - Click "Create repository"

3. **Upload your files**
   - On the repository page, click "uploading an existing file"
   - Drag and drop ALL the files you downloaded
   - Click "Commit changes"

4. **Deploy on Render**
   - Go to https://render.com
   - Sign up with your GitHub account
   - Click "New +" → "Web Service"
   - Select your `global-entry-tracker` repository
   - Configure:
     * **Name:** `global-entry-tracker` (or any name you want)
     * **Environment:** Node
     * **Build Command:** `npm install`
     * **Start Command:** `npm start`
     * **Instance Type:** Free
   - Click "Create Web Service"

5. **Wait 2-3 minutes**
   - Render will build and deploy your app
   - You'll get a URL like: `https://your-app-name.onrender.com`

6. **Done!** 
   - Your app is live on the internet
   - Share the URL with anyone
   - It stays up 24/7 for free

---

## 🎯 How to Use

1. **Add locations:**
   - Click quick-add buttons (JFK, LAX, etc.)
   - Or manually enter location name and ID

2. **Set target date (optional):**
   - Enter a date you want to beat
   - App highlights appointments before this date

3. **Check appointments:**
   - Click "Check Now" for one location
   - Or "Check All Now" for all locations

4. **Book when found:**
   - When better appointment appears, click link to TTP website
   - Log in and book the appointment

---

## 📋 Finding Location IDs

### Popular Locations (Already Available):
- JFK Terminal 4: **5140**
- Newark Terminal C: **5183**
- LAX Terminal 2: **5020**
- SFO International: **5446**
- Miami International: **5200**
- Chicago O'Hare T5: **5003**
- Atlanta Domestic: **5320**
- Boston Logan: **5180**

### Find More:
1. Click "Load All Global Entry Centers" in the app
2. Browse the list of 100+ locations
3. Click "Add" next to any location

---

## 💡 Tips

### For Best Results:
- ✅ Add multiple locations near you
- ✅ Set a realistic target date
- ✅ Check every few days (don't spam)
- ✅ Book immediately when you find a good slot

### Automation Ideas:
- Set up the Python monitor (`ge_monitor.py`) to check automatically
- Add email notifications (see README.md)
- Run scheduled checks with cron jobs

---

## 🆘 Troubleshooting

### "Cannot connect to server"
- If running locally: Make sure you ran `npm install` first
- If deployed: Wait 30 seconds after deployment completes
- Check the server logs in Render dashboard

### "No appointments found"
- This is normal! Global Entry appointments are scarce
- Keep checking periodically
- Try different locations
- Real TTP API is being used, so results are accurate

### CORS errors
- Shouldn't happen with this setup (backend handles it)
- If it does, verify you're accessing the correct URL
- For local: use `http://localhost:3000` not file://

---

## 📚 Additional Resources

- **Full Documentation:** See `README.md`
- **Deployment Guide:** See `DEPLOYMENT.md`
- **API Integration:** See `ttp-api-integration-guide.md`
- **Python Monitor:** See `ge_monitor.py`

---

## 🔧 Advanced (Optional)

### Add Email Notifications
```bash
npm install nodemailer
```
Then modify `server.js` to send emails when appointments found.

### Add Database
```bash
npm install pg
```
Store locations and history in PostgreSQL instead of localStorage.

### Schedule Auto-Checks
```bash
npm install node-cron
```
Automatically check every 10 minutes.

See `README.md` for code examples!

---

## ✨ Features

- ✅ Real TTP API integration (no mock data)
- ✅ No CORS issues (backend proxy)
- ✅ Batch checking (check all locations at once)
- ✅ Target date alerts
- ✅ Persistent storage
- ✅ Responsive design
- ✅ 100+ enrollment centers
- ✅ Production-ready
- ✅ Free to deploy
- ✅ Open source

---

## 🎉 You're All Set!

Choose your path:
1. **Quick test:** Run locally with `npm start`
2. **Go live:** Deploy on Render in 5 minutes
3. **Advanced:** Add notifications and automation

Questions? Check the README.md for detailed docs!

Happy tracking! 🛂✈️
