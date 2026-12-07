/**
 * Determines whether the arrival welcome popup should appear on initial load.
 * Respects `?autostart=1` so automated tests or direct deep-links can bypass
 * the intro popup straight to the main site.
 */
export function shouldShowWelcomePopup(search: string): boolean {
  if (!search) {
    return true;
  }

  const normalized = search.startsWith('?') ? search.slice(1) : search;
  const params = new URLSearchParams(normalized);
  const autostart = params.get('autostart')?.trim().toLowerCase();

  return autostart !== '1' && autostart !== 'true';
}
