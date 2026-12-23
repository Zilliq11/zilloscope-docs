/* The default theme, with the language choice kept (language.ts), the banner of the pages not yet translated, and the
   section of the address kept in place while the fonts load */
import DefaultTheme from 'vitepress/theme';
import type { Theme } from 'vitepress';

import { languageOf, STORAGE_KEY } from '../language';
import Layout from './Layout.vue';
import ZsConstruction from './ZsConstruction.vue';
import ZsGuides from './ZsGuides.vue';
import ZsHome from './ZsHome.vue';
import ZsProjects from './ZsProjects.vue';
import './style.css';

/* A click on a link to the other language (the language menu) is the visitor's choice: kept for the next visits,
   and for the links opened in the other language. */
function keepLanguageChoice(base: string): void {
  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest?.('a');
    if (!link?.href) return;
    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || !url.pathname.startsWith(base) || !location.pathname.startsWith(base))
      return;
    const target = languageOf(url.pathname.slice(base.length));
    if (target === languageOf(location.pathname.slice(base.length))) return;
    try {
      localStorage.setItem(STORAGE_KEY, target);
    } catch {
      // private browsing: the choice lasts for this page only
    }
  }, true);
}

/* The fonts of the text, when they arrive after the page is in place, change the height of what comes before the
   section of the address: its title is put back in place (scroll-margin-top, style.css), unless the reader has moved. */
function keepSectionInPlace(): void {
  if (!location.hash) return;
  const moved = new AbortController();
  const stop = () => moved.abort();
  for (const event of ['wheel', 'touchstart', 'pointerdown', 'keydown', 'popstate'])
    window.addEventListener(event, stop, { passive: true, signal: moved.signal });
  setTimeout(stop, 10_000);
  document.fonts.addEventListener('loadingdone', () => {
    try {
      document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
    } catch {
      // not a valid address of a section
    }
  }, { signal: moved.signal });
}

export default {
  extends: DefaultTheme,
  Layout,
  enhanceApp({ app, siteData }) {
    app.component('ZsHome', ZsHome);
    app.component('ZsConstruction', ZsConstruction);
    app.component('ZsGuides', ZsGuides);
    app.component('ZsProjects', ZsProjects);
    if (typeof window === 'undefined') return;
    keepLanguageChoice(siteData.value.base);
    keepSectionInPlace();
  },
} satisfies Theme;
