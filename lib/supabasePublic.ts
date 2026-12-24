/**
 * Accès public à Supabase pour les formulaires du site (24/12/2026).
 * Les anciennes clés « anon » ont été désactivées le 23/12/2026 après le piratage de l'ancien compte Gmail ;
 * la clé « publishable » ci-dessous est la clé publique actuelle (déjà publique dans l'app).
 * Elle ne permet que ce que les règles RLS autorisent (ici : ajouter une inscription).
 */
export const SUPABASE_URL = "https://wikoprywqzpovgknqihz.supabase.co";
export const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_lfvbpCfWKrx1Bf10S9ftBQ_o37yB6Lb";
