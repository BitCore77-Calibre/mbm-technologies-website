"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { DEFAULT_THEME, THEME_BAR_COLOURS, THEME_STORAGE_KEY, THEMES, isThemeId, type ThemeId } from "./theme-config";

const CHANGE_EVENT = "mbm-themechange";

function readTheme(): ThemeId {
  const value = document.documentElement.getAttribute("data-theme");
  return isThemeId(value) ? value : DEFAULT_THEME;
}

function paintTheme(theme: ThemeId) {
  document.documentElement.setAttribute("data-theme", theme);
  document.querySelectorAll('meta[name="theme-color"]').forEach(meta => meta.setAttribute("content", THEME_BAR_COLOURS[theme]));
}

function chooseTheme(theme: ThemeId) {
  paintTheme(theme);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage blocked (private mode, site data off): the theme still applies to this page.
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

function subscribe(onChange: () => void) {
  // A choice made in another tab of this site applies here too.
  const onStorage = (event: StorageEvent) => {
    if (event.key === THEME_STORAGE_KEY && isThemeId(event.newValue)) {
      paintTheme(event.newValue);
      onChange();
    }
  };
  paintTheme(readTheme());
  window.addEventListener(CHANGE_EVENT, onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onChange);
    window.removeEventListener("storage", onStorage);
  };
}

/** null while rendering on the server: the real theme is only known in the browser. */
function useTheme(): ThemeId | null {
  return useSyncExternalStore(subscribe, readTheme, () => null);
}

function ThemeIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true">
      <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 3a7 7 0 0 1 0 14Z" fill="currentColor" />
    </svg>
  );
}

function ThemeOptions({ theme, onChosen }: { theme: ThemeId | null; onChosen?: () => void }) {
  return (
    <>
      {THEMES.map(option => (
        <button
          type="button"
          className="theme-option"
          key={option.id}
          aria-pressed={theme === option.id}
          onClick={() => { chooseTheme(option.id); onChosen?.(); }}
        >
          <span className={`theme-swatch swatch-${option.id}`} aria-hidden="true" />
          <span>{option.label}</span>
          <svg className="theme-check" viewBox="0 0 20 20" aria-hidden="true">
            <path d="m5 10.5 3.2 3.2L15 6.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      ))}
    </>
  );
}

/** Top-right header button that opens the three colour themes. */
export function ThemeSwitcher() {
  const theme = useTheme();
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const activeLabel = THEMES.find(option => option.id === theme)?.label;

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="theme-switcher" data-theme-switcher="" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="theme-toggle"
        aria-expanded={open}
        aria-controls={panelId}
        title="Colour theme"
        onClick={() => setOpen(value => !value)}
      >
        <ThemeIcon />
        <span className="theme-toggle-label">Theme</span>
        <span className="visually-hidden">{activeLabel ? `Colour theme: ${activeLabel}` : "Colour theme"}</span>
      </button>
      <div className="theme-panel" id={panelId} role="group" aria-label="Colour theme" hidden={!open}>
        <span className="theme-panel-title mono">COLOUR THEME</span>
        <ThemeOptions theme={theme} onChosen={() => setOpen(false)} />
      </div>
    </div>
  );
}

/** The same three choices, laid out in a row for the mobile menu. */
export function ThemeSwitcherInline() {
  const theme = useTheme();
  return (
    <div className="theme-inline" role="group" aria-label="Colour theme">
      <span className="theme-panel-title mono">COLOUR THEME</span>
      <div className="theme-inline-options"><ThemeOptions theme={theme} /></div>
    </div>
  );
}
