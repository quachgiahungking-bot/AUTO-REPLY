import dotenv from 'dotenv';
dotenv.config();

export const config = {
  port: process.env.PORT || 3000,
  anthropicApiKey: process.env.ANTHROPIC_API_KEY || '',
  fbVerifyToken: process.env.FB_VERIFY_TOKEN || 'my_verify_token',
  fbPageAccessToken: process.env.FB_PAGE_ACCESS_TOKEN || '',
  fbAppSecret: process.env.FB_APP_SECRET || '',
  supabaseUrl: process.env.SUPABASE_URL || '',
  supabaseServiceKey: process.env.SUPABASE_SERVICE_KEY || '',
  nodeEnv: process.env.NODE_ENV || 'development'
};
