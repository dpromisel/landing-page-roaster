# Distribution Playbook

## 🚀 Deploy (5 minutes)

### Vercel (Recommended)
```bash
cd projects/landing-page-roaster/web
npx vercel --prod
# Add OPENAI_API_KEY in Vercel dashboard → Settings → Environment Variables
```

### Or use the CLI version manually while building audience

---

## 📣 Distribution Channels (Ranked by Effort/Return)

### 1. Twitter/X - HIGH ROI
**Why:** Founders live here, content goes viral, direct DMs for sales

**Action Plan:**
1. Post the Linear roast thread (see `tweet-templates.md`)
2. Tag @linear - they might engage or retweet
3. "First 10 free" CTA in replies
4. DM everyone who engages

**Copy-paste thread starter:**
```
🔥 I asked AI to roast @linear's landing page

Score: 4/10

"This landing page is about as inviting as a dentist's waiting room"

Biggest sin: H1s repeat "purpose-built" like a broken record

3 fixes that could boost conversions 30-50% 🧵
```

### 2. Reddit - MEDIUM ROI
**Where:**
- r/startups (470K members)
- r/SaaS (95K members)  
- r/Entrepreneur (3.4M members)
- r/webdev (2.1M members)
- r/marketing (1.3M members)

**Post template:**
```
Title: I built an AI that roasts your landing page (free tool)

Body:
I got tired of vague "your copy needs work" feedback, so I built something that actually tells you what's broken.

It analyzes your landing page and gives you:
- Brutal honesty score (1-10)
- 3 specific conversion killers
- Actionable fixes with examples

Free to use: [link]

Would love feedback from this community. Drop your landing page URL and I'll roast it in the comments.
```

**Rules:**
- Don't spam
- Provide value first (roast their pages in comments)
- Be genuinely helpful

### 3. Indie Hackers - HIGH ROI
**Why:** Perfect audience, loves build-in-public

**Post template:**
```
Title: Built a landing page roaster in 2 hours - here are the unit economics

Just shipped a simple tool that roasts landing pages with AI.

The economics:
- API cost per roast: $0.01
- Price: $5
- Margin: 500x

Tech: Next.js + OpenAI + Cheerio for scraping

Already tested on Linear (4/10) and Notion (3/10).

Shipping > perfection. Drop your URL and I'll roast it.
```

### 4. Product Hunt - MEDIUM ROI (save for later)
**When:** After you have 20+ roasts and testimonials
**Prep:** 
- Get 5 people to leave reviews on launch day
- Have screenshots ready
- Schedule for Tuesday 12:01 AM PT

### 5. LinkedIn - LOW-MEDIUM ROI
**Post template:**
```
I roasted Notion's landing page with AI.

Score: 3/10 🔥

The brutal truth: even billion-dollar companies have terrible landing pages.

3 things they're getting wrong:
1. CTA overload - too many buttons, no clear action
2. No social proof above the fold
3. Vague value prop ("Zero busywork" means nothing)

Building this tool taught me: specificity wins.

Want me to roast your landing page? Comment your URL 👇
```

### 6. Cold DM Strategy
**Target:** People complaining about conversions on Twitter

**Search queries:**
- "landing page conversions" 
- "why isn't my landing page converting"
- "need landing page feedback"

**DM template:**
```
Hey! Saw you're working on your landing page.

I built a tool that gives brutal AI feedback on what's killing conversions.

Happy to run it on your page for free - just drop the URL.

No strings, just testing the tool and collecting feedback.
```

---

## 📊 Tracking

### Metrics to Watch
- Roasts completed (usage)
- Emails collected (leads)
- Twitter impressions
- DM conversations started
- Paid conversions

### Simple Tracking
Add to your roast API:
```javascript
// Log to console or send to Discord webhook
console.log(`ROAST: ${url} | ${email} | ${new Date().toISOString()}`);
```

---

## 💰 Monetization Path

### Phase 1: Free (Week 1)
- Give away roasts to build portfolio
- Collect emails
- Get testimonials

### Phase 2: Soft Launch (Week 2)
- "Pay what you want" or $5 suggested
- Gumroad or Ko-fi link
- Still offer some free

### Phase 3: Paid (Week 3+)
- $5/roast or $19/month unlimited
- Stripe integration
- Premium features (competitor comparison, tracking)

---

## 📝 Content Calendar

| Day | Platform | Content |
|-----|----------|---------|
| 1 | Twitter | Linear roast thread |
| 2 | Reddit | r/startups launch post |
| 3 | Twitter | Notion roast + "I roasted 10 pages, here's what I learned" |
| 4 | Indie Hackers | Build story post |
| 5 | Twitter | "DM me your URL" + collect leads |
| 6 | LinkedIn | Notion roast repurposed |
| 7 | Twitter | Compilation thread "10 landing page sins I see everywhere" |

---

## 🎯 Week 1 Goals

- [ ] 50 roasts completed
- [ ] 100 emails collected  
- [ ] 10 testimonials
- [ ] $50 in revenue (or waitlist for paid)
- [ ] 1 viral post (>100 likes)

---

## 🔧 Quick Wins

1. **Add "Share my roast" button** - viral loop
2. **Roast famous sites** - instant content
3. **Before/after examples** - show value
4. **Testimonials on landing page** - social proof
5. **Discord community** - retention

---

You got this. Ship it, share it, iterate. 🔥
