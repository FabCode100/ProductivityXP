# Productivity RPG 🐉

## Stack
- **Frontend**: React + Vite → Vercel
- **Backend**: Node.js + Express → Render
- **Database**: PostgreSQL → Neon

## Environment Variables

### Server (`server/.env`)
```
PORT=3001
NODE_ENV=production
DATABASE_URL=<your-neon-connection-string>
JWT_ACCESS_SECRET=<generate-a-random-64-char-string>
JWT_REFRESH_SECRET=<generate-a-random-64-char-string>
JWT_ACCESS_EXPIRES_IN=15m
JWT_REFRESH_EXPIRES_IN=7d
GEMINI_API_KEY=<your-google-ai-studio-api-key>
CLIENT_URL=<your-vercel-frontend-url-after-deploy>
TZ=UTC
```

### Client (`client/.env.production`)
```
VITE_API_URL=<your-render-backend-url>
```

## Deploy Steps

### 1. Database — Neon (free, 30 seconds)
1. Go to [neon.tech](https://neon.tech) → Sign Up
2. Create a new project, name it `productivityapp`
3. Copy the **Connection String** (looks like `postgresql://user:pass@ep-xxx.neon.tech/productivityapp`)
4. Run your database migration SQL against the Neon database (use the Neon SQL editor or psql)

### 2. Backend — Render
1. Push this repo to GitHub
2. Go to [render.com](https://render.com) → New → Web Service
3. Connect your GitHub repo, select the **`server` folder** as root
4. Set:
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
5. Add all the environment variables from `server/.env` above
6. Deploy! Render will give you a URL like `https://productivityapp-server.onrender.com`

### 3. Frontend — Vercel
1. Go to [vercel.com](https://vercel.com) → Add New Project
2. Connect your GitHub repo, set **Root Directory** to `client`
3. Add environment variable:
   - `VITE_API_URL` = `https://productivityapp-server.onrender.com` (from step 2)
4. Deploy! Vercel gives you a URL like `https://productivityapp.vercel.app`

### 4. Last step: Link them!
- Go back to Render → your server → Environment Variables
- Add `CLIENT_URL` = `https://productivityapp.vercel.app` (from step 3)
- Trigger a redeploy on Render

## Local Development
```bash
# Terminal 1 — Server
cd server && npm run dev

# Terminal 2 — Client
cd client && npm run dev
```
