# ⚡ Quick Start Guide

Get the app running in 5 minutes.

## Step 1: Get Claude API Key

1. Go to https://console.anthropic.com/account/keys
2. Click "Create Key"
3. Copy your API key (looks like: `sk-ant-abc123...`)

## Step 2: Setup Environment

Create a `.env` file in the project folder:

```
CLAUDE_API_KEY=sk-ant-your-key-here
PORT=5000
NODE_ENV=development
```

(Replace `sk-ant-your-key-here` with your actual API key from Step 1)

## Step 3: Install Dependencies

```bash
npm install
```

This installs all required packages (React, Express, Tailwind, etc.)

## Step 4: Run the App

```bash
npm run dev
```

This starts BOTH:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000

The browser will open automatically at localhost:3000

## Step 5: Try It Out

1. **Homepage**: Select a tech field (AI/ML, Web3, Cloud, etc.)
2. **Dashboard**: You'll see 6 tabs
   - **News Feed**: Shows latest industry news
   - **Study Plan**: Click "Generate" → AI creates 12-month plan
   - **Courses**: Best courses for learning
   - **Jobs**: Companies hiring, salaries
   - **Leaders**: Industry thought leaders
   - **Resume**: Click "Get Resume Advice" → AI optimizes your resume
3. **Back**: Click back arrow to try another field

---

## 📁 Key Files You'll See

| File | What It Does |
|------|-------------|
| `fieldData.js` | All info about 6 tech fields |
| `App.jsx` | Main app component |
| `Homepage.jsx` | First page (field selection) |
| `Dashboard.jsx` | Main dashboard (6 sections) |
| `server.js` | Backend (handles Claude API) |
| `package.json` | List of dependencies |
| `.env` | Your API key (keep secret!) |

---

## 🚀 What's Happening Behind the Scenes

### When you click "Generate Study Plan":
1. Frontend sends your info to backend
2. Backend calls Claude API
3. Claude generates personalized 12-month plan
4. Backend sends response back to frontend
5. Frontend displays beautifully formatted plan

### When you click "Get Resume Advice":
1. Frontend sends your background to backend
2. Backend calls Claude API with your info
3. Claude analyzes and gives personalized advice
4. Backend sends response back to frontend
5. Frontend displays the advice

---

## 🆘 Troubleshooting

### Port already in use?
```bash
# Change port in .env
PORT=5001
```

### API key errors?
- Check `.env` file has `CLAUDE_API_KEY=sk-ant-...`
- Verify API key is correct
- Restart server

### Styles not showing (Tailwind)?
```bash
npm install
# Then restart: npm run dev
```

### "Cannot find module" error?
```bash
npm install
# Reinstall all dependencies
```

---

## 💡 What to Do Next

1. **Try all features**: Go through each field and test all 6 tabs
2. **Add more data**: Edit `fieldData.js` to add courses, companies, leaders
3. **Customize styling**: Edit colors in components
4. **Add new fields**: Follow the same structure in `fieldData.js`
5. **Deploy**: Push to GitHub and deploy to Vercel/Railway

---

## 📚 Learn More

- **ARCHITECTURE_EXPLAINED.md** - Deep dive into how everything works
- **README.md** - Full documentation
- **Comments in code** - Each file has explanations

---

**You're all set! Start exploring!** 🚀
