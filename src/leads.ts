import { createClient } from '@supabase/supabase-js';
import { config } from './config';

const supabase = createClient(
  config.supabaseUrl || 'https://placeholder.supabase.co',
  config.supabaseServiceKey || 'placeholder-key'
);

export interface Lead {
  facebook_user_id: string;
  name?: string;
  comment_text: string;
  intent: string;
  post_id?: string;
  status: 'new' | 'contacted' | 'qualified';
}

export const saveLead = async (lead: Lead) => {
  if (!config.supabaseUrl || !config.supabaseServiceKey) {
    console.log('[Supabase] Missing credentials. Simulated save:', lead);
    return { data: [lead], error: null };
  }

  try {
    const { data, error } = await supabase
      .from('leads')
      .insert([lead])
      .select();

    if (error) {
      console.error('[Supabase] Error saving lead:', error);
      throw error;
    }

    return { data, error: null };
  } catch (error) {
    console.error('[Supabase] Exception saving lead:', error);
    return { data: null, error };
  }
};
