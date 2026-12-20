
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = "https://xvmaeetlqrlcvnxdufrz.supabase.co";

const SUPABASE_KEY = "KLISTRA_IN_DIN_PUBLISHABLE_KEY_HÄR";

export const supabase = createClient(
  SUPABASE_URL,
  SUPABASE_KEY
);
