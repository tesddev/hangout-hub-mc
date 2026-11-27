const { createClient } = require('@supabase/supabase-js');

// config stuff
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_SECRET_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.log("missing env vars maybe?");
}

const supabase = createClient(supabaseUrl, supabaseKey);

module.exports = { supabase };
