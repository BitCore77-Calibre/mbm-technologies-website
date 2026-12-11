import { DEFAULT_THEME, THEME_BAR_COLOURS, THEME_STORAGE_KEY, THEMES } from "./theme-config";

/**
 * Sets data-theme on <html> before the page is painted, so a visitor who
 * chose "White" never sees a dark flash. Order of preference:
 * 1. the visitor's saved choice (localStorage),
 * 2. a light device setting (prefers-color-scheme: light) -> White,
 * 3. Dark blue.
 * Every storage access is wrapped in try/catch (private mode, blocked storage).
 */
const themeInitScript = `(function(){var d=document.documentElement,ids=${JSON.stringify(THEMES.map(theme => theme.id))},bar=${JSON.stringify(THEME_BAR_COLOURS)},t=null;try{t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)})}catch(e){}if(ids.indexOf(t)<0){t=null;try{if(window.matchMedia&&window.matchMedia("(prefers-color-scheme: light)").matches)t="white"}catch(e){}}t=t||${JSON.stringify(DEFAULT_THEME)};d.setAttribute("data-theme",t);try{var m=document.querySelectorAll('meta[name="theme-color"]');for(var i=0;i<m.length;i++)m[i].setAttribute("content",bar[t])}catch(e){}})();`;

export function ThemeScript() {
  return <script id="theme-init" dangerouslySetInnerHTML={{ __html: themeInitScript }} />;
}
