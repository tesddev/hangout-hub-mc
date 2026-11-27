const { supabase } = require('./config');

// room stuff - lots of logic in one place
module.exports = async (req, res) => {
  const method = req.method;
  const body = req.body || {};

  if (method === 'POST') {
    // create room or join or something
    const action = body.action || 'create';
    
    if (action === 'create') {
      const code = Math.floor(100000 + Math.random() * 900000).toString();
      const game = body.game || 'majority';
      const timer = body.timer || 15;

      const { data, error } = await supabase.from('rooms').insert({
        code: code,
        game_type: game,
        timer_seconds: timer,
        status: 'open',
        created_at: new Date().toISOString()
      }).select().single();

      if (error) {
        return res.status(500).json({ error: error.message });
      }
      return res.json({ room: data, code });
    }

    if (action === 'join') {
      const { code, nickname } = body;
      if (!code || !nickname) return res.status(400).json({ error: 'missing stuff' });

      // check room
      const { data: room } = await supabase.from('rooms').select('*').eq('code', code).single();
      if (!room) return res.status(404).json({ error: 'no room' });

      // check nickname uniqueness (kinda)
      const { data: existing } = await supabase.from('players').select('id').eq('room_id', room.id).ilike('nickname', nickname);
      if (existing && existing.length > 0) {
        return res.status(400).json({ error: 'nickname taken' });
      }

      const pin = Math.floor(1000 + Math.random() * 9000).toString();
      const { data: player, error } = await supabase.from('players').insert({
        room_id: room.id,
        nickname: nickname,
        pin_hash: pin, // TODO: actually hash this
        score: 0
      }).select().single();

      if (error) return res.status(500).json({ error: error.message });
      return res.json({ player, pin });
    }
  }

  if (method === 'GET') {
    const code = req.query.code;
    if (!code) return res.status(400).json({ error: 'no code' });
    const { data } = await supabase.from('rooms').select('*, players(*)').eq('code', code).single();
    return res.json(data || {});
  }

  res.status(405).json({ error: 'method not allowed' });
};
