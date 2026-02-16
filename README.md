# Global Entry Appointment Tracker - Web App

A full-stack web application to track Global Entry appointment availability across multiple enrollment centers.

## Features

- ✅ Real-time appointment checking via TTP API
- ✅ Track multiple enrollment centers
- ✅ Set target dates for alerts
- ✅ Batch checking of all locations
- ✅ Browse all 100+ enrollment centers
- ✅ Persistent storage (localStorage)
- ✅ No CORS issues (backend proxy)
- ✅ Responsive design

## Quick Start (Local Development)

1. **Install Node.js** (16.0.0 or higher)
   - Download from https://nodejs.org/

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   ```
   http://localhost:3000
   ```

## Deployment Options

### Option 1: Heroku (Easiest, Free Tier Available)

1. **Install Heroku CLI:**
   ```bash
   # macOS
   brew tap heroku/brew && brew install heroku
   
   # Windows
   # Download from https://devcenter.heroku.com/articles/heroku-cli
   ```

2. **Login and create app:**
   ```bash
   heroku login
   heroku create your-app-name
   ```

3. **Deploy:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

4. **Open app:**
   ```bash
   heroku open
   ```

**Heroku Configuration:**
- No additional config needed
- Free tier includes 550-1000 dyno hours/month
- Sleeps after 30 mins of inactivity (wakes on request)

### Option 2: Render (Free Tier, Always On)

1. **Go to https://render.com and sign up**

2. **Create New Web Service:**
   - Connect your GitHub repo (or upload code)
   - Build Command: `npm install`
   - Start Command: `npm start`
   - Instance Type: Free

3. **Deploy:**
   - Click "Create Web Service"
   - Render will auto-deploy on git push

**Render Benefits:**
- Free tier doesn't sleep
- Automatic HTTPS
- Auto-deploy on git push
- Built-in CDN

### Option 3: Railway (Modern, Easy)

1. **Go to https://railway.app and sign up**

2. **Create New Project:**
   - Choose "Deploy from GitHub repo"
   - Select your repository
   - Railway auto-detects Node.js

3. **Deploy:**
   - Railway automatically builds and deploys
   - Get a public URL instantly

**Railway Features:**
- $5 free credit monthly
- Automatic deploys
- Easy environment variables
- Great for prototypes

### Option 4: Vercel (Serverless)

**Note:** Requires slight modification for serverless functions.

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

**Vercel Setup:**
- Create `vercel.json`:
  ```json
  {
    "version": 2,
    "builds": [
      { "src": "server.js", "use": "@vercel/node" }
    ],
    "routes": [
      { "src": "/(.*)", "dest": "server.js" }
    ]
  }
  ```

### Option 5: DigitalOcean App Platform

1. **Go to https://cloud.digitalocean.com/apps**

2. **Create App:**
   - Connect GitHub repo
   - Detect Node.js app automatically
   - Choose $5/month basic plan (or free trial)

3. **Deploy:**
   - Click "Launch App"
   - Get HTTPS URL automatically

### Option 6: AWS (EC2 or Elastic Beanstalk)

**EC2 Setup:**
```bash
# On EC2 instance
sudo yum update
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 16
git clone your-repo
cd your-repo
npm install
npm start
```

**Elastic Beanstalk:**
1. Install EB CLI: `pip install awsebcli`
2. Initialize: `eb init`
3. Create environment: `eb create`
4. Deploy: `eb deploy`

### Option 7: Docker (Any Platform)

**Create `Dockerfile`:**
```dockerfile
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

**Create `.dockerignore`:**
```
node_modules
npm-debug.log
```

**Build and run:**
```bash
docker build -t ge-tracker .
docker run -p 3000:3000 ge-tracker
```

**Deploy to:**
- Docker Hub
- AWS ECS
- Google Cloud Run
- Azure Container Instances

### Option 8: Self-Hosted (VPS)

**On Ubuntu/Debian:**
```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone and setup
git clone your-repo
cd your-repo
npm install

# Use PM2 for process management
sudo npm install -g pm2
pm2 start server.js
pm2 startup
pm2 save

# Setup nginx reverse proxy
sudo apt install nginx
# Configure nginx to proxy to localhost:3000
```

## Environment Variables

The app works without configuration, but you can customize:

```bash
PORT=3000  # Server port (default: 3000)
```

## File Structure

```
global-entry-tracker/
├── server.js           # Express backend
├── package.json        # Dependencies
├── public/
│   └── index.html      # Frontend app
└── README.md          # This file
```

## API Endpoints

- `GET /api/locations` - Get all enrollment centers
- `GET /api/appointments/:locationId` - Get appointments for location
- `POST /api/appointments/batch` - Check multiple locations
- `GET /api/health` - Health check

## Cost Comparison

| Platform | Free Tier | Paid Tier | Best For |
|----------|-----------|-----------|----------|
| Render | ✅ 750 hrs/mo | $7/mo | Always-on free tier |
| Heroku | ✅ 550 hrs/mo | $7/mo | Quick deploys |
| Railway | $5 credit/mo | $5/mo | Modern DX |
| Vercel | ✅ Unlimited | $20/mo | Serverless |
| Fly.io | ✅ 3 VMs free | $1.94/mo | Edge computing |
| DigitalOcean | 60-day trial | $5/mo | Full control |

## Production Recommendations

1. **Add authentication** if tracking appointments for others
2. **Rate limiting** to protect your server
3. **Caching** for location data (already implemented)
4. **Database** for persistent storage (instead of localStorage)
5. **Email/SMS notifications** via SendGrid/Twilio
6. **Monitoring** with services like UptimeRobot
7. **HTTPS** (most platforms provide free SSL)

## Advanced Features to Add

### Email Notifications

```bash
npm install nodemailer
```

Add to `server.js`:
```javascript
// Email when better appointment found
const nodemailer = require('nodemailer');
```

### Database (PostgreSQL)

```bash
npm install pg
```

Store tracked locations and appointment history.

### Scheduled Checks (Cron)

```bash
npm install node-cron
```

Automatically check every 10 minutes:
```javascript
const cron = require('node-cron');
cron.schedule('*/10 * * * *', () => {
  // Check all appointments
});
```

### SMS Notifications (Twilio)

```bash
npm install twilio
```

Send SMS when appointment found.

## Troubleshooting

### Port already in use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
# Or use different port
PORT=8080 npm start
```

### CORS errors
- Backend handles CORS, but if issues persist:
  ```javascript
  app.use(cors({ origin: '*' }));
  ```

### API timeouts
- Increase timeout in axios calls:
  ```javascript
  timeout: 30000 // 30 seconds
  ```

## Contributing

Feel free to:
- Add new features
- Improve UI/UX
- Add tests
- Optimize performance

## License

MIT - Free to use and modify

## Support

For issues:
1. Check server is running: http://localhost:3000/api/health
2. Check browser console for errors
3. Verify TTP API is accessible
