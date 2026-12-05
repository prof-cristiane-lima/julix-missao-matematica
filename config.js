/*
  ARQUIVO: config.js
  FUNÇÃO: conectar o jogo ao Supabase para usar o ranking online.

  [PODE MODIFICAR] SOMENTE os dois textos entre aspas abaixo, depois de criar
  o projeto no Supabase e com orientação do professor.

  [NÃO MODIFICAR] Não altere o restante das funções.
  [SEGURANÇA] Nunca cole aqui a chave secret ou service_role. Use somente
  a chave publicável (sb_publishable_...) ou a anon antiga, com RLS configurado.
*/
// CONFIGURAÇÃO DO SUPABASE
// Preencha os dois campos abaixo com os dados do seu projeto Supabase.
// Use a chave PUBLICÁVEL (sb_publishable_...) ou a chave anon antiga.
// NUNCA coloque a chave secret/service_role neste arquivo.

// [PODE MODIFICAR] Cole aqui a Project URL do Supabase.
const SUPABASE_URL = "COLE_AQUI_A_URL_DO_PROJETO";
// [PODE MODIFICAR] Cole aqui a chave PUBLICÁVEL (nunca a secret/service_role).
const SUPABASE_PUBLISHABLE_KEY = "COLE_AQUI_A_CHAVE_PUBLICAVEL";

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
