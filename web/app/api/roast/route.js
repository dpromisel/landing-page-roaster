import OpenAI from 'openai';
import * as cheerio from 'cheerio';
import crypto from 'crypto';

function getOpenAI() {
  return new OpenAI({
    apiKey: process.env.OPENAI_API_KEY,
  });
}

async function fetchPage(url) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);
  
  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
      },
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    return await response.text();
  } catch (err) {
    clearTimeout(timeoutId);
    throw err;
  }
}

function extractContent(html) {
  const $ = cheerio.load(html);
  $('script, style, noscript, iframe').remove();
  
  return {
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
}

export const maxDuration = 30;

export async function POST(request) {
  const startTime = Date.now();
  
  try {
    const { url, email } = await request.json();

    if (!url) {
      return Response.json({ error: 'URL is required' }, { status: 400 });
    }

    // Fetch and extract
    let html;
    try {
      html = await fetchPage(url);
    } catch (fetchErr) {
      return Response.json({ error: `Could not fetch page: ${fetchErr.message}` }, { status: 400 });
    }

    let content;
    try {
      content = extractContent(html);
    } catch (parseErr) {
      return Response.json({ error: `Could not parse page: ${parseErr.message}` }, { status: 400 });
    }

    const prompt = `You are a brutally honest landing page critic. Analyze this page and roast it.

PAGE: ${url}
Title: ${content.title}
H1s: ${content.h1.join(', ')}
H2s: ${content.h2.join(', ')}
CTAs: ${content.ctaButtons.join(', ')}
Social Proof: ${content.socialProof.join(', ') || 'None'}
Body Preview: ${content.bodyText.slice(0, 1000)}

FORMAT:
🔥 SCORE: X/10 - One brutal sentence
💀 3 CONVERSION KILLERS (specific problems)
🛠️ 3 FIXES (actionable with examples)
💰 ESTIMATED UPLIFT: X% more conversions

Be harsh but helpful. Make it entertaining.`;

    let roast;
    try {
      const openai = getOpenAI();
      const completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
        temperature: 0.8,
        max_tokens: 1000,
      });
      roast = completion.choices[0].message.content;
    } catch (aiErr) {
      return Response.json({ error: `AI error: ${aiErr.message}` }, { status: 500 });
    }

    // Generate shareable ID
    const roastId = crypto.randomBytes(6).toString('hex');
    
    // Track the roast (fire and forget)
    try {
      const domain = new URL(url).hostname;
      fetch('https://web-silk-sigma-64.vercel.app/api/stats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain }),
      }).catch(() => {});
    } catch {}

    return Response.json({ 
      roast,
      url,
      roastId,
      shareUrl: `https://web-silk-sigma-64.vercel.app/r/${roastId}`,
      tweetText: `🔥 Just got my landing page roasted by AI!\n\n${url}\n\nGet yours roasted free: https://web-silk-sigma-64.vercel.app`
    });
  } catch (error) {
    return Response.json({ error: `Error: ${error.message}` }, { status: 500 });
  }
}
