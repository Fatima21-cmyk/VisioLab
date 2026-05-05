import { createClient } from '@supabase/supabase-js'

const SUPABASE_URL = 'https://yjvdmhktdbybkapiftqs.supabase.co'
const SUPABASE_ANON_KEY = 'sb_publishable_rvVK5up7baKjKd_6YNWyJA_2bSZpFgz'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
