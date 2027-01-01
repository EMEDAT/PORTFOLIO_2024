// Saves contact form messages to Sanity. This runs on Vercel's servers so the write
// token (SANITY_WRITE_TOKEN, set in the Vercel project) never reaches the browser.
const MUTATE_URL = 'https://xfzpmdwd.api.sanity.io/v2024-03-21/data/mutate/production';
const LIMITS = { name: 100, email: 200, message: 5000 };

module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  let body;
  try {
    body = req.body || {};
  } catch {
    return res.status(400).json({ error: 'Invalid request' });
  }

  // Hidden field that people never see. Bots fill it in, so drop those quietly.
  if (body.website) return res.status(200).json({ ok: true });

  const contact = {};
  for (const [field, limit] of Object.entries(LIMITS)) {
    const value = typeof body[field] === 'string' ? body[field].trim() : '';
    if (!value || value.length > limit) {
      return res.status(400).json({ error: `Invalid ${field}` });
    }
    contact[field] = value;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) {
    return res.status(400).json({ error: 'Invalid email' });
  }

  const token = process.env.SANITY_WRITE_TOKEN;
  if (!token) {
    console.error('SANITY_WRITE_TOKEN is not set');
    return res.status(503).json({ error: 'Contact form is not configured' });
  }

  try {
    const response = await fetch(MUTATE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
      // The dataset is public, but ids containing a dot are only readable when logged in.
      body: JSON.stringify({ mutations: [{ create: { _id: 'contact.', _type: 'contact', ...contact } }] }),
      signal: AbortSignal.timeout(8000),
    });
    if (!response.ok) throw new Error(`Sanity responded with ${response.status}`);
    return res.status(200).json({ ok: true });
  } catch (error) {
    console.error('Could not save contact message:', error.message);
    return res.status(502).json({ error: 'Could not save message' });
  }
};
