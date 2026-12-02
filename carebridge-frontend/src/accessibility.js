// accessibility.js: read, save and apply the accessibility settings
// (Large text, High contrast). Used by AccessibilityMenu.jsx and main.jsx.

const STORAGE_KEY = "accessibility";

// Read the saved settings; if nothing is saved, both are off.
export function readAccessibility() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    return { largeText: !!saved.largeText, highContrast: !!saved.highContrast };
  } catch {
    return { largeText: false, highContrast: false };
  }
}

// Remember the settings for the next visit.
export function saveAccessibility(settings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch {
    // Storage may be blocked (private mode). The setting still works now.
  }
}

// Put a class on <html> for each setting that is on.
// The CSS (AccessibilityMenu.css) then changes the look of the whole site at once.
export function applyAccessibility(settings) {
  const html = document.documentElement;
  html.classList.toggle("a11y-large-text", settings.largeText);
  html.classList.toggle("a11y-high-contrast", settings.highContrast);
}
