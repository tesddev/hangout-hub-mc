const { supabase } = require('./config');

module.exports = async (req, res) => {
  // basic cleanup - fragile
  const secret = req.headers['x-cron-secret'] || req.query.secret;
  if (secret !== process.env.CRON_SECRET) {
    return res.status(401).json({ error: 'unauthorized' });
  }

  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const { data: oldRooms } = await supabase
    .from('rooms')
    .select('id')
    .lt('last_activity', oneHourAgo)
    .eq('status', 'open');

  let deleted = 0;
  if (oldRooms) {
    for (const r of oldRooms) {
      await supabase.from('rooms').delete().eq('id', r.id);
      deleted++;
    }
  }
  res.json({ scanned: oldRooms?.length || 0, deleted });
};
