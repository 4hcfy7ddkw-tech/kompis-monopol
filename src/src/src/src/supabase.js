
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://xvmaeetlqrlcvnxdufrz.supabase.co";

const SUPABASE_KEY = "sb_publishable_xVhRiJNu-C2olD1c5n_wxw_HS76U01U";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
