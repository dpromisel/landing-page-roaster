#!/bin/bash
# Quick batch roaster - run multiple URLs

URLS=(
  "https://vercel.com"
  "https://supabase.com"
  "https://railway.app"
)

for url in "${URLS[@]}"; do
  echo "=== Roasting $url ==="
  node roast-openai.js "$url" | tee "examples/$(echo $url | sed 's/https:\/\///;s/\//-/g').md"
  echo ""
  sleep 2  # Rate limiting
done
