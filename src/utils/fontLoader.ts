import { FontFamilyKey } from '../types';

const FONT_STYLESHEETS: Record<FontFamilyKey, string> = {
  jakarta:
    'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap',
  inter: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap',
  playfair:
    'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&display=swap',
  roboto: 'https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap',
  lora: 'https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap',
  fira: 'https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600&display=swap',
  jetbrains:
    'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap',
};

const loadedFonts = new Set<FontFamilyKey>(['jakarta']);

export function ensureFontLoaded(font: FontFamilyKey): void {
  if (typeof document === 'undefined') return;
  if (loadedFonts.has(font)) return;

  const href = FONT_STYLESHEETS[font];
  if (!href) return;

  if (document.querySelector(`link[data-font="${font}"]`)) {
    loadedFonts.add(font);
    return;
  }

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = href;
  link.dataset.font = font;
  document.head.appendChild(link);
  loadedFonts.add(font);
}
