# Tech Career Roadmap - AI-Powered Learning Guide

An intelligent web application that helps aspiring tech professionals choose their path, learn effectively, and land great jobs.

## 🎯 What This Does

Users select their desired tech field and get:
- **📰 News Feed** - Latest industry developments
- **🗺️ Personalized Study Plan** - AI-generated 12-month learning roadmap
- **📚 Courses & Certifications** - Best resources for that field
- **💼 Job Market Intel** - Salaries, companies hiring, job titles
- **⭐ Industry Leaders** - People to follow and learn from
- **📄 Resume Advisor** - How to optimize your resume for that field

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ 
- npm or yarn
- Claude API Key (get from https://console.anthropic.com/account/keys)

### Setup (5 minutes)

1. **Clone/Download the project**
```bash
cd tech-career-roadmap
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**
```bash
cp .env.example .env
# Edit .env and add your Claude API key:
# CLAUDE_API_KEY=sk-ant-...
```

4. **Start the development servers**
```bash
# This runs both backend and frontend
npm run dev
```

The app will open at `http://localhost:3000`
The backend API runs on `http://localhost:5000`

## 📁 Project Structure

```
project/
├── App.jsx                 # Main app component
├── Homepage.jsx            # Field selection page
├── Dashboard.jsx           # Main dashboard
├── fieldData.js            # All field information
├── Components/
│   ├── NewsFeed.jsx        # News section
│   ├── StudyRoadmap.jsx    # AI-generated study plan
│   ├── CoursesSection.jsx  # Courses listing
│   ├── JobsSection.jsx     # Job market info
│   ├── LeadersSection.jsx  # Industry leaders
│   └── ResumeAdvisor.jsx   # Resume optimization
├── server.js               # Backend server (Express)
├── package.json            # Dependencies
├── index.html              # HTML entry point
├── index.jsx               # React entry point
├── index.css               # Global styles
└── README.md               # This file
```

## 🧠 How It Works

### Frontend Flow
1. User lands on homepage
2. Selects a tech field (AI/ML, Web3, Cloud, etc.)
3. Enters dashboard with 6 sections
4. Can browse news, courses, jobs, leaders
5. Generates personalized study plan by providing experience level
6. Gets resume advice by describing their background

### Backend Flow
When user triggers AI features:
1. Frontend sends request to backend API
2. Backend receives request (study plan or resume advice)
3. Calls Claude API with carefully crafted prompt
4. Claude generates personalized content
5. Backend returns results to frontend
6. Frontend displays beautifully formatted content

## 🤖 Claude API Integration

The app uses Claude API to generate:
- **Study Roadmaps**: Takes field + experience level → Returns 12-month learning plan
- **Resume Advice**: Takes field + background → Returns resume optimization tips

### Example prompts:
```javascript
// Study Roadmap Prompt
"Generate a 12-month learning roadmap for someone at [level] 
who wants to become a [field] professional. Include: skills, 
projects, time commitment, milestones."

// Resume Advice Prompt
"Analyze this background and provide resume optimization 
advice for [field] roles: [background]. Include: skills to 
highlight, projects that matter, certifications worth pursuing."
```

## 🎨 Features Explained

### 1. News Feed
- Displays latest news from the field
- Auto-updates with real developments
- Click to read full articles

### 2. Study Roadmap (AI-Powered)
- User selects experience level
- Claude generates personalized plan
- Breaks down into 3 phases: Foundations → Intermediate → Advanced
- Includes time commitment, projects, and milestones

### 3. Courses Section
- Curated best courses for the field
- Filter by level (Beginner/Intermediate/Advanced)
- Shows ratings, cost, duration
- Links to enroll

### 4. Job Market Intel
- Top companies hiring
- Salary ranges
- Average demand and growth
- Links to job boards

### 5. Leaders Directory
- Industry thought leaders
- What they focus on
- Links to their social profiles
- Why you should follow them

### 6. Resume Advisor (AI-Powered)
- User describes their background
- Claude analyzes and provides tailored advice
- Shows: skills to highlight, valuable projects, certifications
- Specific to the chosen field

## 📊 Supported Tech Fields

1. **AI & Machine Learning** 🤖
   - Popular: OpenAI, DeepMind, Anthropic
   - Skills: Python, TensorFlow, Deep Learning
   
2. **Web3 & Blockchain** ⛓️
   - Popular: Coinbase, Uniswap, OpenSea
   - Skills: Solidity, Smart Contracts, Ethereum

3. **Cloud Engineering** ☁️
   - Popular: AWS, Google Cloud, Microsoft Azure
   - Skills: AWS, Kubernetes, Infrastructure

4. **Cybersecurity** 🔐
   - Popular: Crowdstrike, ZeroDarkTrust
   - Skills: Network Security, Penetration Testing

5. **DevOps & Infrastructure** 🚀
   - Popular: GitLab, HashiCorp, CloudFlare
   - Skills: Docker, Kubernetes, CI/CD

6. **Data Engineering** 📊
   - Popular: Databricks, Stripe, DataLake
   - Skills: Spark, SQL, Data Pipelines

## 🔧 Customization

### Adding a New Tech Field

1. Open `fieldData.js`
2. Add a new field object:
```javascript
new_field: {
  id: "new_field",
  name: "Your Field Name",
  description: "Description...",
  color: "from-pink-500 to-pink-700",
  icon: "🎯",
  demand: "High",
  salary: "$100k - $200k+",
  newsSources: [...],
  courses: [...],
  companies: [...],
  leaders: [...],
}
```

### Updating Course Information
- Edit the `courses` array in `fieldData.js`
- Add/remove/modify course entries
- Format: name, provider, instructor, duration, rating, cost, link

### Styling Customization
- Uses Tailwind CSS
- Colors defined in component className attributes
- Edit `index.css` for global styles

## 🚢 Deployment

### Deploy Frontend (Vercel)
```bash
npm run build
# Deploy the build/ folder to Vercel
```

### Deploy Backend (Railway/Render)
```bash
# Push to GitHub
# Connect to Railway or Render
# Set CLAUDE_API_KEY in environment variables
# Deploy!
```

## 🔐 Security Notes

- Never commit `.env` file with real API keys
- Claude API key should only be used server-side
- Frontend communicates with backend, not directly with Claude API
- Validate all user inputs on backend

## 📈 Performance Tips

- Cache course/company data locally
- Implement rate limiting on Claude API calls
- Use loading states while generating content
- Consider caching frequently generated plans

## 🤝 Contributing

Want to improve this? You can:
- Add more tech fields
- Improve the Claude prompts
- Add more courses/certifications
- Enhance the UI
- Fix bugs

## 📚 Resources

- [Claude Documentation](https://docs.anthropic.com)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Express.js](https://expressjs.com)

## 📝 License

MIT License - feel free to use and modify

## 💡 Tips for Success

1. **Keep prompts focused** - The better your Claude prompts, the better the content
2. **Update data regularly** - Keep courses, companies, salary ranges current
3. **Test thoroughly** - Test with different experience levels and fields
4. **Get feedback** - Ask users what they'd like to see added
5. **Iterate** - Start simple, add features based on usage

---

**Built with ❤️ using Claude API, React, Express, and Tailwind CSS**
