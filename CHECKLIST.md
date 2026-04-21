# ✅ Tech Career Roadmap - Build Checklist

Use this checklist to track your progress. Check off each item as you complete it.

---

## 📋 BEFORE YOU START

- [ ] **Read** QUICK_START.md or BUILD_STEP_BY_STEP.md
- [ ] **Have** a terminal/command prompt ready
- [ ] **Internet connection** (to download packages)

---

## 🔑 PHASE 1: Setup (15 minutes)

### Get Ready
- [ ] **Step 1** - Go to https://console.anthropic.com/account/keys
- [ ] **Step 2** - Create API key and copy it (save somewhere safe)
- [ ] **Step 3** - Download Node.js from https://nodejs.org/
- [ ] **Step 4** - Install Node.js (follow installer)
- [ ] **Step 5** - Verify Node.js installed:
  ```bash
  node --version
  npm --version
  ```
  Both should show version numbers

### Create Project
- [ ] **Step 6** - Create folder:
  ```bash
  mkdir tech-career-roadmap
  cd tech-career-roadmap
  ```
- [ ] **Step 7** - Copy all files from outputs into this folder
- [ ] **Step 8** - Create `.env` file with your API key:
  ```
  CLAUDE_API_KEY=sk-ant-your-key-here
  PORT=5000
  ```

---

## 📦 PHASE 2: Install (10 minutes)

- [ ] **Step 9** - Install all packages:
  ```bash
  npm install
  ```
  (Wait for this to complete - might take 2-3 minutes)

- [ ] **Step 10** - Verify installation:
  ```bash
  ls node_modules
  ```
  (Should show lots of folder names)

---

## 🚀 PHASE 3: Run App (5 minutes)

- [ ] **Step 11** - Start both servers:
  ```bash
  npm run dev
  ```
  (Wait for "Compiled successfully!" message)

- [ ] **Step 12** - Open browser at `http://localhost:3000`

- [ ] **Step 13** - You should see homepage with 6 field cards:
  - [ ] 🤖 AI & Machine Learning
  - [ ] ⛓️ Web3 & Blockchain
  - [ ] ☁️ Cloud Engineering
  - [ ] 🔐 Cybersecurity
  - [ ] 🚀 DevOps & Infrastructure
  - [ ] 📊 Data Engineering

---

## 🧪 PHASE 4: Test Features (10 minutes)

### Test Homepage
- [ ] Hover over a card (should glow and grow)
- [ ] Card shows icon, description, demand, salary

### Test Navigation
- [ ] Click "AI & Machine Learning" card
- [ ] You should see Dashboard with back arrow
- [ ] Dashboard shows 6 tabs at top

### Test Each Tab
- [ ] **News Feed** - Shows news items, click one (should open link)
- [ ] **Courses** - Shows courses, filter buttons work, can click to enroll
- [ ] **Jobs** - Shows companies, salaries, locations
- [ ] **Leaders** - Shows thought leaders, Twitter/LinkedIn buttons work
- [ ] **Study Plan** - Select "Beginner" → Click "Generate" → Wait → See 12-month plan
- [ ] **Resume** - Paste background → Click "Get Resume Advice" → Wait → See advice

### Test Multiple Fields
- [ ] Click back arrow → homepage
- [ ] Click different field → dashboard
- [ ] Content changes for that field

---

## ✨ PHASE 5: Verify Everything Works

- [ ] Frontend loads at http://localhost:3000
- [ ] Backend runs at http://localhost:5000
- [ ] Check backend: Go to http://localhost:5000/api/health
  - Should see: `{"status":"Server is running!"}`

### AI Features Working?
- [ ] Study Plan generates (wait 10 seconds for Claude response)
- [ ] Resume Advisor generates (wait 10 seconds for Claude response)

---

## 🎉 YOU'RE DONE!

If all checkboxes are checked, your app is **fully working**! 🚀

---

## 🚨 If Something Doesn't Work

### Error: "Cannot find module"
```bash
npm install
npm run dev
```

### Error: "Port 3000 in use"
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9
npm run dev
```

### Error: API Key not working
1. Check `.env` file has your API key
2. Check key starts with `sk-ant-`
3. Restart: `Ctrl+C` then `npm run dev`

### Error: Study Plan/Resume not generating
1. Press F12 to open console
2. Look for error messages
3. Check API key is correct
4. Restart server

---

## 📝 Next Steps (After Everything Works)

Pick one:

### 🎨 Customize
- [ ] Edit `fieldData.js` to add more courses
- [ ] Edit colors in CSS files
- [ ] Add new tech fields

### 🌐 Deploy to Internet
- [ ] Deploy frontend to Vercel (free)
- [ ] Deploy backend to Railway (free)
- [ ] See README.md for steps

### 🚀 Add Features
- [ ] User accounts
- [ ] Save favorites
- [ ] Track progress
- [ ] Email notifications

---

## 📞 Commands You'll Need

```bash
# Start the app
npm run dev

# Stop the app
Ctrl + C

# Install packages
npm install

# Check Node version
node --version

# Check npm version
npm --version
```

---

## 🎯 Summary

**What you built:**
- React frontend (beautiful UI)
- Express backend (API server)
- Claude AI integration (2 AI features)
- 6 tech field guides with comprehensive data

**What it does:**
- Helps people choose tech careers
- Generates personalized study plans
- Gives resume optimization advice
- Shows job market info and industry leaders

**Time to build:** ~30 minutes

---

## 🏁 Final Checklist Before Deployment

Before you deploy to the internet:

- [ ] Test all 6 fields completely
- [ ] Test AI features (study plan & resume)
- [ ] Test on mobile (open on phone)
- [ ] Check no errors in console (F12)
- [ ] Verify API key works
- [ ] All styling looks good

---

**Once everything works, you can:**
✅ Deploy to internet
✅ Share with friends
✅ Use as portfolio project
✅ Add more features
✅ Customize further

**Congratulations on building this awesome app!** 🎉
