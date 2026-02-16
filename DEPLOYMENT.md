# Quick Deployment Guide

## Easiest Options (5 minutes or less)

### 1. Render (Recommended - Free & Always On)

**Why Render?**
- ✅ Free tier doesn't sleep (unlike Heroku)
- ✅ Automatic HTTPS
- ✅ Auto-deploy on git push
- ✅ No credit card required

**Steps:**

1. Go to https://render.com and sign up with GitHub

2. Click "New +" → "Web Service"

3. Connect your repository (or create a new one with these files)

4. Configure:
   - **Name:** `global-entry-tracker` (or any name)
   - **Environment:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free`

5. Click "Create Web Service"

6. Wait 2-3 minutes for deployment

7. Your app is live! Use the URL Render provides (e.g., `your-app.onrender.com`)

**That's it!** Every time you push to GitHub, Render auto-deploys.

---

### 2. Railway (Modern & Fast)

**Why Railway?**
- ✅ $5 free credit monthly
- ✅ Fastest deployment
- ✅ Great developer experience
- ✅ Auto-detects everything

**Steps:**

1. Go to https://railway.app and sign up

2. Click "New Project" → "Deploy from GitHub repo"

3. Select your repository

4. Railway automatically:
   - Detects Node.js
   - Installs dependencies
   - Starts your server
   - Gives you a public URL

5. Done! Your app is deployed

**Note:** $5 credit = ~500 hours/month of usage (plenty for personal use)

---

### 3. Heroku (Classic Option)

**Why Heroku?**
- ✅ Well-documented
- ✅ Large community
- ✅ Easy scaling

**Steps:**

1. Install Heroku CLI:
   ```bash
   # macOS
   brew tap heroku/brew && brew install heroku
   
   # Windows: Download from https://devcenter.heroku.com/articles/heroku-cli
   ```

2. Login and create app:
   ```bash
   heroku login
   heroku create your-unique-app-name
   ```

3. Deploy:
   ```bash
   git init
   git add .
   git commit -m "Deploy Global Entry Tracker"
   git push heroku main
   ```

4. Open your app:
   ```bash
   heroku open
   ```

**Note:** Free tier sleeps after 30 mins of inactivity, takes ~10 seconds to wake up.

---

## Local Testing First (Recommended)

Before deploying, test locally:

1. **Install Node.js:** https://nodejs.org/ (download LTS version)

2. **Navigate to project folder:**
   ```bash
   cd global-entry-tracker
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start server:**
   ```bash
   npm start
   ```

5. **Open browser:**
   ```
   http://localhost:3000
   ```

If it works locally, it will work when deployed!

---

## What You Need

### Required Files (already created)
- ✅ `server.js` - Backend server
- ✅ `package.json` - Dependencies
- ✅ `public/index.html` - Frontend
- ✅ `.gitignore` - Git ignore rules

### To Deploy
1. Create a GitHub repository
2. Upload these files
3. Choose a platform above
4. Follow their 3-5 step process
5. Done!

---

## Free Tier Comparison

| Platform | Free Hours | Always On? | Setup Time |
|----------|------------|------------|------------|
| **Render** | ✅ Unlimited | ✅ Yes | 5 min |
| **Railway** | ~500/mo | ✅ Yes | 3 min |
| **Heroku** | 550/mo | ❌ Sleeps | 5 min |
| **Fly.io** | ✅ Unlimited | ✅ Yes | 10 min |

**Winner:** Render (free + always on + easiest)

---

## After Deployment

1. **Test it:** Visit your app URL and add a location
2. **Check an appointment:** Click "Check Now" to verify API works
3. **Bookmark it:** Save the URL for easy access
4. **Optional:** Set up a custom domain

---

## Troubleshooting

### "Application Error" or "Failed to Start"
- Check server logs in platform dashboard
- Verify `npm start` works locally first
- Ensure `package.json` has correct start script

### "Cannot connect to server"
- Wait 30 seconds after deployment
- Check the assigned port (most platforms set this automatically)
- Verify server.js uses `process.env.PORT || 3000`

### API not working
- Test in local environment first
- Check browser console for errors
- Verify platform allows outbound HTTP requests

---

## Next Steps

Once deployed, you can:
1. ✅ Add email notifications (SendGrid/Mailgun)
2. ✅ Schedule automatic checks (node-cron)
3. ✅ Add user authentication
4. ✅ Store data in database (PostgreSQL)
5. ✅ Set up custom domain

But start simple - the basic tracker works great as-is!

---

## Cost Estimate

**Free Forever:**
- Render free tier
- Railway ($5 credit, ~$0 actual cost for this app)
- Heroku free tier (if you don't mind sleeping)

**If You Outgrow Free:**
- Render: $7/month
- Railway: ~$5/month
- Heroku: $7/month
- DigitalOcean: $5/month

For personal use tracking 5-10 locations, **free tier is plenty**.
