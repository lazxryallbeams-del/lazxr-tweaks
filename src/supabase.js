import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://zpxhenxspnixosyeypac.supabase.co";

const supabaseKey =
  "sb_publishable_hxvdZ5OadK0M8pw3_XJoig_SvaWjK_i";

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
);