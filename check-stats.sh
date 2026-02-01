#!/bin/bash
# Quick stats check for Landing Page Roaster

echo "📊 Landing Page Roaster Stats"
echo "=============================="
echo ""

echo "🐙 GitHub:"
gh api repos/dpromisel/landing-page-roaster --jq '"  Stars: \(.stargazers_count) | Forks: \(.forks_count) | Watchers: \(.watchers_count)"'

echo ""
echo "📝 Awesome List Issues:"
echo -n "  awesome-ai-tools: "
gh issue view 69 --repo eudk/awesome-ai-tools --json state --jq '.state'
echo -n "  awesome-marketing: "
gh issue view 6 --repo ronakganatra/awesome-marketing --json state --jq '.state'
echo -n "  awesome-startup-tools: "
gh issue view 67 --repo Ibexoft/awesome-startup-tools-list --json state --jq '.state'
echo -n "  awesome-saas-directories: "
gh issue view 23 --repo mahseema/awesome-saas-directories --json state --jq '.state'

echo ""
echo "🔥 App Stats:"
curl -s https://web-silk-sigma-64.vercel.app/api/stats | jq '.'

echo ""
echo "✅ App Health:"
curl -s https://web-silk-sigma-64.vercel.app/api/test | jq '.'
