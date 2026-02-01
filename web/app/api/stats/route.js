// Simple stats endpoint - stores in memory (resets on deploy)
// TODO: Replace with actual database for persistence

let stats = {
  roasts: 0,
  lastRoast: null,
  topDomains: {},
};

export async function GET() {
  return Response.json({
    ...stats,
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
}

export async function POST(request) {
  const { domain } = await request.json();
  
  stats.roasts++;
  stats.lastRoast = new Date().toISOString();
  stats.topDomains[domain] = (stats.topDomains[domain] || 0) + 1;
  
  return Response.json({ recorded: true });
}
