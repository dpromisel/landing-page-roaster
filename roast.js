#!/usr/bin/env node
/**
 * Landing Page Roaster - AI-powered brutal feedback
 * Uses DeepSeek API (20-50x cheaper than OpenAI)
 */

const OpenAI = require('openai');
const axios = require('axios');
const cheerio = require('cheerio');

const DEEPSEEK_API_KEY = process.env.DEEPSEEK_API_KEY;

const openai = new OpenAI({
  baseURL: 'https://api.deepseek.com',
  apiKey: DEEPSEEK_API_KEY,
});

async function fetchPage(url) {
  try {
    const response = await axios.get(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
      },
      timeout: 10000
    });
    return response.data;
  } catch (error) {
    throw new Error(`Failed to fetch page: ${error.message}`);
  }
}

function extractContent(html) {
  const $ = cheerio.load(html);
  
  // Remove scripts, styles, etc
  $('script, style, noscript, iframe').remove();
  
  const data = {
    title: $('title').text().trim(),
    metaDescription: $('meta[name="description"]').attr('content') || '',
    h1: $('h1').map((_, el) => $(el).text().trim()).get(),
    h2: $('h2').map((_, el) => $(el).text().trim()).get().slice(0, 5),
    ctaButtons: $('button, a.btn, a.button, [class*="cta"], [class*="button"]')
      .map((_, el) => $(el).text().trim())
      .get()
      .filter(t => t.length > 0 && t.length < 50)
      .slice(0, 10),
    bodyText: $('body').text().replace(/\s+/g, ' ').trim().slice(0, 3000),
    hasVideo: $('video, iframe[src*="youtube"], iframe[src*="vimeo"]').length > 0,
    imageCount: $('img').length,
    formCount: $('form').length,
    socialProof: $('body').text().match(/(\d+[,+]?\d*\s*(customers?|users?|companies|businesses|downloads?))/gi) || [],
  };
  
  return data;
}

async function roastLandingPage(url) {
  console.log(`\n🔥 ROASTING: ${url}\n`);
  console.log('Fetching page...');
  
  const html = await fetchPage(url);
  const content = extractContent(html);
  
  console.log('Analyzing with AI...\n');
  
  const prompt = `You are a brutally honest landing page critic with expertise in conversion optimization, copywriting, and UX. 

Analyze this landing page and give a HARSH but constructive roast. Be specific and actionable.

PAGE DATA:
- URL: ${url}
- Title: ${content.title}
- Meta Description: ${content.metaDescription}
- H1s: ${content.h1.join(', ')}
- H2s: ${content.h2.join(', ')}
- CTA Buttons: ${content.ctaButtons.join(', ')}
- Has Video: ${content.hasVideo}
- Image Count: ${content.imageCount}
- Form Count: ${content.formCount}
- Social Proof Found: ${content.socialProof.join(', ') || 'None detected'}
- Body Text Preview: ${content.bodyText.slice(0, 1500)}

ROAST FORMAT:
1. 🔥 OVERALL SCORE: X/10 with one brutal sentence
2. 💀 BIGGEST SINS (3 specific problems killing conversions)
3. 💪 WHAT'S WORKING (be brief, focus on problems)
4. 🛠️ FIX THESE NOW (3 specific, actionable fixes with examples)
5. 💰 MONEY LEFT ON TABLE: Estimate how much more they could convert with fixes

Be entertaining but genuinely helpful. Roast them hard but give real value.`;

  const completion = await openai.chat.completions.create({
    model: 'deepseek-chat',
    messages: [{ role: 'user', content: prompt }],
    temperature: 0.8,
    max_tokens: 1500,
  });

  return completion.choices[0].message.content;
}

// Main
const url = process.argv[2];

if (!url) {
  console.log(`
🔥 Landing Page Roaster

Usage: node roast.js <url>

Example: node roast.js https://example.com

Set DEEPSEEK_API_KEY environment variable first.
`);
  process.exit(1);
}

if (!DEEPSEEK_API_KEY) {
  console.error('❌ DEEPSEEK_API_KEY not set. Get one at https://platform.deepseek.com/api_keys');
  process.exit(1);
}

roastLandingPage(url)
  .then(roast => {
    console.log(roast);
    console.log('\n---\n🔥 Roasted with DeepSeek AI (50x cheaper than GPT-4)\n');
  })
  .catch(err => {
    console.error('Error:', err.message);
    process.exit(1);
  });
