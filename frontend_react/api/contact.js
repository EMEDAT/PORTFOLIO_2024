// Emails contact form messages to me through Resend and keeps a backup copy in Sanity.
// This runs on Vercel's servers so the keys (RESEND_API_KEY and SANITY_WRITE_TOKEN, set in
// the Vercel project) never reach the browser.
const INBOX = 'emedattitus24@gmail.com';
const MUTATE_URL = 'https://xfzpmdwd.api.sanity.io/v2024-03-21/data/mutate/production';
const LIMITS = { name: 100, email: 200, message: 5000 };

const post = async (service, url, key, payload) => {
  if (!key) throw new Error(`${service} key is not set`);
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`${service} responded with ${response.status}`);
};

const sendEmail = ({ name, email, message }) => post('Resend', 'https://api.resend.com/emails', process.env.RESEND_API_KEY, {
  from: 'Portfolio <onboarding@resend.dev>',
  to: [INBOX],
  reply_to: email,
  subject: `Portfolio message from ${name.replace(/\s+/g, ' ')}`,
  text: `${message}\n\n---\nFrom: ${name}\nEmail: ${email}\nReply to this email to answer them directly.`,
});

// The dataset is public, but ids containing a dot are only readable when logged in.
const saveCopy = (contact) => post('Sanity', MUTATE_URL, process.env.SANITY_WRITE_TOKEN, {
  mutations: [{ create: { _id: 'contact.', _type: 'contact', ...contact } }],
});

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

  const results = await Promise.allSettled([sendEmail(contact), saveCopy(contact)]);
  results.forEach(({ reason }) => reason && console.error('Contact form:', reason.message));

  // The message is safe as long as one of the two worked.
  if (results.some(({ status }) => status === 'fulfilled')) {
    return res.status(200).json({ ok: true });
  }
  return res.status(502).json({ error: 'Could not send message' });
};
