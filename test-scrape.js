#!/usr/bin/env node
/**
 * Test the scraping functionality
 */

const axios = require('axios');
const cheerio = require('cheerio');

async function fetchPage(url) {
  const response = await axios.get(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36'
    },
    timeout: 10000
  });
  return response.data;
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
    hasVideo: $('video, iframe[src*="youtube"], iframe[src*="vimeo"]').length > 0,
    imageCount: $('img').length,
    formCount: $('form').length,
    socialProof: $('body').text().match(/(\d+[,+]?\d*\s*(customers?|users?|companies|businesses|downloads?))/gi) || [],
    wordCount: $('body').text().split(/\s+/).length,
  };
}

const url = process.argv[2] || 'https://stripe.com';

console.log(`Testing scrape on: ${url}\n`);

fetchPage(url)
  .then(html => {
    const data = extractContent(html);
    console.log('Extracted data:');
    console.log(JSON.stringify(data, null, 2));
  })
  .catch(err => console.error('Error:', err.message));
