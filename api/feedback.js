module.exports = async (req, res) => {
  // feedback endpoint - minimal
  if (req.method !== 'POST') return res.status(405).end();
  const { message, email } = req.body || {};
  if (!message) return res.status(400).json({ error: 'no message' });
  // TODO: actually send email
  console.log('feedback received:', message);
  res.json({ ok: true });
};
