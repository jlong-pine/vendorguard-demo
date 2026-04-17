export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end();

  const { to, subject, body, vendorName } = req.body;
  if (!to || !subject || !body) return res.status(400).json({ error: 'Missing required fields' });

  const FROM_EMAIL = process.env.FROM_EMAIL || 'vendordd@pineadvisorsolutions.com';
  const RESEND_KEY = process.env.RESEND_API_KEY;

  if (!RESEND_KEY) {
    // No Resend key configured — return success with a warning so the log still works
    console.log(`[EMAIL PLACEHOLDER] To: ${to} | Subject: ${subject}`);
    return res.status(200).json({ id: 'placeholder-' + Date.now(), warning: 'RESEND_API_KEY not set — email not actually sent' });
  }

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${RESEND_KEY}`,
    },
    body: JSON.stringify({
      from: `Pine Advisor Solutions <${FROM_EMAIL}>`,
      to: [to],
      subject,
      html: body.replace(/\n/g, '<br>'),
      text: body,
    }),
  });

  const data = await response.json();
  if (!response.ok) return res.status(response.status).json(data);
  return res.status(200).json(data);
}
