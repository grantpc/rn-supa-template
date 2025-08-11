import { supa } from '../lib/supabase';

// Add typed wrappers so screens stay clean:
export async function getProfile() {
  const { data, error } = await supa.from('profiles').select('*').single();
  if (error) throw error;
  return data;
}
