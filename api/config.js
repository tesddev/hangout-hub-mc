const { createClient } = require('@supabase/supabase-js');
const ws = require('ws');

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error('Missing required env vars: SUPABASE_URL and/or SUPABASE_SECRET_KEY');
}

const supabase = createClient(supabaseUrl, supabaseKey, {
  realtime: { transport: ws }
});

module.exports = { supabase };
