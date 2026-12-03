import { createClient } from '@supabase/supabase-js';
import { WebSocket } from 'ws';
import { env } from './env.js';

// Railway may run this service on Node versions without a native WebSocket.
// Supabase initializes its realtime client when a client is created, so supply
// the server-side implementation before creating either client.
if (!globalThis.WebSocket) {
  globalThis.WebSocket = WebSocket;
}

// Admin client with service role key — bypasses RLS
export const supabaseAdmin = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

// Per-request client scoped to a user's access token
export const createUserClient = (accessToken) => {
  return createClient(env.SUPABASE_URL, env.SUPABASE_ANON_KEY, {
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`
      }
    },
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });
};
