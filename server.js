/**
 * BACKEND SERVER - Handles Claude API Integration
 *
 * What this does:
 * 1. Receives requests from frontend
 * 2. Calls Claude API to generate intelligent content
 * 3. Returns results to frontend
 *
 * To run:
 * - Install dependencies: npm install express cors axios dotenv
 * - Set CLAUDE_API_KEY in .env file
 * - Run: node server.js
 * - Server runs on http://localhost:5000
 */

const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Claude API Configuration
const CLAUDE_API_KEY = process.env.CLAUDE_API_KEY;
const CLAUDE_API_URL = 'https://api.anthropic.com/v1/messages';

/**
 * ENDPOINT 1: Generate Study Roadmap
 *
 * Takes: field name, current level
 * Does: Calls Claude to generate personalized 12-month learning plan
 * Returns: Structured roadmap with monthly breakdowns
 */
app.post('/api/generate-roadmap', async (req, res) => {
  try {
    const { field, currentLevel } = req.body;

    const prompt = `
You are an expert career advisor in ${field}.

Generate a detailed 12-month learning roadmap for someone at ${currentLevel} level
who wants to become a ${field} professional.

Structure it as:
- Month 1-3 (Foundations): [List of skills, projects, time commitment]
- Month 4-6 (Intermediate): [List of skills, projects, time commitment]
- Month 7-12 (Advanced): [List of skills, projects, time commitment]

Include:
- Key skills to master
- Practical projects to build
- Time commitment per week
- Milestones and checkpoints
- Resources needed

Make it actionable and realistic.
    `;

    const response = await axios.post(
      CLAUDE_API_URL,
      {
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 2000,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      },
      {
        headers: {
          'x-api-key': CLAUDE_API_KEY,
          'anthropic-version': '2023-06-01',
        },
      }
    );

    const roadmap = response.data.content[0].text;

    res.json({ roadmap });
  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ error: 'Failed to generate roadmap' });
  }
});

/**
 * ENDPOINT 2: Generate Resume Advice
 *
 * Takes: field name, user's background
 * Does: Analyzes background and provides resume optimization tips
 * Returns: Personalized advice for that specific field
 */
app.post('/api/generate-resume-advice', async (req, res) => {
  try {
    const { field, background } = req.body;

    const prompt = `
You are a professional resume writer specializing in ${field}.

A candidate with this background wants to transition into ${field}:
"${background}"

Provide specific, actionable resume advice tailored to ${field} hiring managers.

Structure your response as:

**Skills to Highlight:**
[List the most relevant skills for ${field}]

**Projects That Matter:**
[What kind of projects they should showcase]

**Certifications Worth Pursuing:**
[Most valuable certifications in this field]

**What Hiring Managers Look For:**
[Key qualities and achievements that impress]

**Resume Format Tips:**
[Specific formatting advice for ${field} roles]

**Cover Letter Strategy:**
[How to position their experience for ${field}]

Make it specific to their background and practical.
    `;

    const response = await axios.post(
      CLAUDE_API_URL,
      {
        model: 'claude-3-5-sonnet-20241022',
        max_tokens: 2000,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      },
      {
        headers: {
          'x-api-key': CLAUDE_API_KEY,
          'anthropic-version': '2023-06-01',
        },
      }
    );

    const advice = response.data.content[0].text;

    res.json({ advice });
  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ error: 'Failed to generate resume advice' });
  }
});

/**
 * ENDPOINT 3: Health check
 * Just a simple endpoint to check if server is running
 */
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running!' });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`🔑 Using Claude API key: ${CLAUDE_API_KEY ? '✓ Set' : '✗ Not set'}`);
});
