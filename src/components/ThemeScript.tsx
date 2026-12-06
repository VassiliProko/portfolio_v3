import { THEME_STORAGE_KEY } from '@/src/utils/theme';

/**
 * Blocking boot script: apply the stored theme, or light on first visit,
 * before first paint so the intro splash matches light/dark.
 */
export function ThemeScript() {
  const script = `(function(){try{var k=${JSON.stringify(THEME_STORAGE_KEY)};var t=localStorage.getItem(k);var d=t==="dark";var r=document.documentElement;r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light";}catch(e){}})();`;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
