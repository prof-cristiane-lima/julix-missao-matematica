// Ranking online (Supabase): preencha com a URL e a chave PUBLICÁVEL do seu projeto.
// Nunca coloque aqui a chave secret/service_role.
const SUPABASE_URL = "https://hnsosttcgsollujnfyya.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_nNVhWb3d40ekebWfYPwZlA_CzHzcnhg";

let supabaseClient = null;

function conectarSupabase() {
  const configurado =
    SUPABASE_URL.startsWith("https://") &&
    !SUPABASE_URL.includes("COLE_AQUI") &&
    !SUPABASE_PUBLISHABLE_KEY.includes("COLE_AQUI");

  if (!configurado || !window.supabase) return null;

  const { createClient } = window.supabase;
  supabaseClient = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  return supabaseClient;
}

conectarSupabase();
