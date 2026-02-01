export async function GET() {
  return Response.json({ 
    status: 'ok',
    hasApiKey: !!process.env.OPENAI_API_KEY,
    timestamp: new Date().toISOString()
  });
}

export async function POST(request) {
  const body = await request.json();
  
  // Test fetch
  try {
    const res = await fetch('https://example.com');
    const text = await res.text();
    return Response.json({ 
      received: body,
      fetchTest: 'success',
      fetchLength: text.length
    });
  } catch (err) {
    return Response.json({ 
      received: body,
      fetchTest: 'failed',
      error: err.message
    });
  }
}
