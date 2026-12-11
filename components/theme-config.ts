/**
 * Colour themes shared by the theme-init script (runs before first paint)
 * and the theme switcher in the header.
 *
 * The colours themselves live in app/globals.css as CSS custom properties
 * under [data-theme="..."] on <html>.
 */
export const THEMES = [
  { id: "dark-blue", label: "Dark blue" },
  { id: "dark-grey", label: "Dark grey" },
  { id: "white", label: "White" },
] as const;

export type ThemeId = (typeof THEMES)[number]["id"];

/** Default for people who have never chosen and whose device does not ask for a light look. */
export const DEFAULT_THEME: ThemeId = "dark-blue";

/** localStorage key that remembers the visitor's choice on this browser. */
export const THEME_STORAGE_KEY = "mbm-theme";

/** Browser-bar colour (meta theme-color) for each theme; matches --base in globals.css. */
export const THEME_BAR_COLOURS: Record<ThemeId, string> = {
  "dark-blue": "#060a13",
  "dark-grey": "#0e0e10",
  white: "#f5f7fa",
};

export function isThemeId(value: unknown): value is ThemeId {
  return THEMES.some(theme => theme.id === value);
}
