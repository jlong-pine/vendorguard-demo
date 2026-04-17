export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const body = req.body;

  // Increase max_tokens for complex prompts
  if (body.max_tokens && body.max_tokens < 2000) {
    body.max_tokens = 2000;
  }

  let lastError = null;

  // Retry up to 3 times on overloaded errors
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': process.env.ANTHROPIC_API_KEY,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify(body)
      });

      const data = await response.json();

      // If overloaded and we have retries left, wait and retry
      if (response.status === 529 && attempt < 3) {
        await new Promise(r => setTimeout(r, attempt * 3000));
        continue;
      }

      return res.status(response.status).json(data);
    } catch (e) {
      lastError = e;
      if (attempt < 3) {
        await new Promise(r => setTimeout(r, attempt * 2000));
      }
    }
  }

  return res.status(529).json({ error: { message: lastError?.message || 'API overloaded after retries' } });
}
