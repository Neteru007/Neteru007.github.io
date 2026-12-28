import { legacyTarget } from './legacy-url';

/** Where the visitor should really land, or null when the opened address is already right. */
export async function entryRedirect(location: Location): Promise<string | null> {
  const hash = new URLSearchParams(location.hash.slice(1));
  const callbackError = hash.get('error_description');
  if (callbackError) return '/forum/?authError=' + encodeURIComponent(callbackError);
  if (!hash.has('access_token') && !new URLSearchParams(location.search).has('code'))
    return legacyTarget(location.hash);

  // Email links return to the site root; Supabase has to read the tokens before the address changes.
  const type = hash.get('type');
  const { supabase } = await import('../auth/supabase-client');
  const { data, error } = await supabase.auth.getSession();
  if (error || !data.session)
    return (
      '/forum/?authError=' +
      encodeURIComponent(error?.message || 'Посилання недійсне або прострочене.')
    );
  return '/forum/?auth=' + (type === 'recovery' ? 'recovery' : 'confirmed');
}
