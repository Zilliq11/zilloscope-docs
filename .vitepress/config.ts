/* The user documentation site of Zilloscope (VitePress): English at the root, French under /fr/, the same page
   names in both trees (scripts/check-languages.mjs).
   DOCS_BASE: the path the site is served under ("/<repository>/" on GitHub Pages, "/" by default).
   DOCS_SITE_URL: its absolute address, for the hreflang links and the sitemap (optional).
   DOCS_VERSION: the version of the Zilloscope base the site is written for (else the last git tag, else "dev").
   The navigation and the sidebar come from the table of contents (toc.ts); its pages not written yet are served as
   "under construction" pages (stubs.ts). */
import { execSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, utimesSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import type { Plugin } from 'vite';
import { defineConfig, type DefaultTheme, type HeadConfig, type MarkdownRenderer } from 'vitepress';

import { languageScript, LANGUAGES, pagePath, twinPath, type Language } from './language';
import { link, STUBS, writeStubs, written } from './stubs';
import { allPages, GUIDES, TOC, type Guide, type TocPage, type TocSection } from './toc';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
writeStubs(ROOT);

const base = normalizeBase(process.env.DOCS_BASE ?? '/');
const siteUrl = (process.env.DOCS_SITE_URL ?? '').replace(/\/$/, '');
const version = process.env.DOCS_VERSION ?? gitVersion();

function normalizeBase(path: string): string {
  return `/${path.replace(/^\/+|\/+$/g, '')}/`.replace(/^\/\/$/, '/');
}

function gitVersion(): string {
  try {
    return execSync('git describe --tags --abbrev=0', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim();
  } catch {
    return 'dev';
  }
}

/* ---- navigation, from the table of contents */
const LABELS = {
  en: { toSort: 'to sort', construction: 'under construction' },
  fr: { toSort: 'à trier', construction: 'en construction' },
};
function sidebarItem(page: TocPage, lang: Language, prefix: string): DefaultTheme.SidebarItem {
  const marks = [
    written(ROOT, page.path, prefix) ? ''
      : `<span class="zs-wip" title="${LABELS[lang].construction}" aria-label="${LABELS[lang].construction}"></span>`,
    page.toSort ? `<span class="zs-to-sort">${LABELS[lang].toSort}</span>` : '',
  ].join('');
  return { text: `${page.title[lang]}${marks}`, link: link(page.path, prefix) };
}

/* One sidebar per guide: /user/ and /dev/ (/fr/user/, /fr/dev/) */
function sidebar(lang: Language, guide: Guide): DefaultTheme.SidebarItem[] {
  const prefix = lang === 'fr' ? 'fr/' : '';
  return TOC.filter((section) => section.guide === guide).map((section: TocSection) => ({
    text: section.title[lang] + (section.toSort ? `<span class="zs-to-sort">${LABELS[lang].toSort}</span>` : ''),
    collapsed: false,
    items: [
      ...(section.pages ?? []).map((page) => sidebarItem(page, lang, prefix)),
      ...(section.groups ?? []).map((group) => ({
        text: group.title[lang],
        collapsed: false,
        items: group.pages.map((page) => sidebarItem(page, lang, prefix)),
      })),
    ],
  }));
}

function sidebars(lang: Language): DefaultTheme.Sidebar {
  const prefix = lang === 'fr' ? 'fr/' : '';
  return Object.fromEntries((Object.keys(GUIDES) as Guide[]).map((guide) =>
    [`/${prefix}${guide}/`, sidebar(lang, guide)]));
}

/* The navigation bar: one entry per guide, to its first page */
function nav(lang: Language): DefaultTheme.NavItem[] {
  const prefix = lang === 'fr' ? 'fr/' : '';
  return (Object.keys(GUIDES) as Guide[]).map((guide) => {
    const section = TOC.find((s) => s.guide === guide)!;
    return {
      text: GUIDES[guide].title[lang],
      link: link((section.pages ?? section.groups![0].pages)[0].path, prefix),
      activeMatch: `^/${prefix}${guide}/`,
    };
  });
}

const SITE_NAME = 'Zilloscope';
/* The repository of the code the site describes: linked from the navigation bar and the footer */
const SDK_REPOSITORY = 'https://github.com/docteurzoidberg/zilloscope-sdk';
const LICENSE = 'https://creativecommons.org/licenses/by/4.0/';
const FOOTERS: Record<Language, DefaultTheme.Footer> = {
  en: {
    message: `The Zilloscope code is on GitHub: <a href="${SDK_REPOSITORY}">docteurzoidberg/zilloscope-sdk</a> (MIT license).`,
    copyright: `Documentation © 2026 DrZoid, under the <a href="${LICENSE}">CC BY 4.0</a> license.`,
  },
  fr: {
    message: `Le code du Zilloscope est sur GitHub : <a href="${SDK_REPOSITORY}">docteurzoidberg/zilloscope-sdk</a> (licence MIT).`,
    copyright: `Documentation © 2026 DrZoid, sous licence <a href="${LICENSE}">CC BY 4.0</a>.`,
  },
};
const DESCRIPTIONS: Record<Language, string> = {
  en: 'LED matrix displays for Home Assistant, built on ESPHome',
  fr: 'Des afficheurs à matrice de LED pour Home Assistant, sur ESPHome',
};

/* The address of a page path ("fr/guide/x"), absolute when DOCS_SITE_URL is given */
function address(path: string): string {
  const url = `${base}${path}`;
  return siteUrl ? `${siteUrl}${url.slice(base.length - 1)}` : url;
}

/* Dev server: a page of the table of contents created or deleted changes its stub and the "not written" marks of
   the sidebar, both computed when the configuration loads. Touching this file makes VitePress reload it, as after an
   edit, so the new page shows without restarting the server by hand. Edits of a page's content need nothing: they
   are reloaded as they are. */
function restartOnNewPage(): Plugin {
  const pages = new Set(allPages().map(({ page }) => page.path));
  const config = join(ROOT, '.vitepress', 'config.ts');
  // Pages written together (a translation, a move) arrive within moments: one reload once they have all landed,
  // since the files added while the server restarts would be missed.
  let timer: ReturnType<typeof setTimeout> | undefined;
  const onAddOrDelete = (file: string) => {
    const path = relative(ROOT, file).replace(/\\/g, '/');
    if (!path.endsWith('.md') || path.startsWith(`${STUBS}/`)) return;
    if (!pages.has(path.replace(/^fr\//, '').replace(/\.md$/, ''))) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      const now = new Date();
      utimesSync(config, now, now);
    }, 1500);
  };
  return {
    name: 'zs-restart-on-new-page',
    apply: 'serve',
    configureServer(server) {
      server.watcher.on('add', onAddOrDelete);
      server.watcher.on('unlink', onAddOrDelete);
    },
  };
}

/* The width and height of an image of public/, in pixels (WebP, PNG); undefined for another file */
function imageSize(src: string): [number, number] | undefined {
  const file = join(ROOT, 'public', src);
  if (!src.startsWith('/') || !existsSync(file)) return undefined;
  const data = readFileSync(file);
  const chunk = data.toString('latin1', 12, 16);
  if (chunk === 'VP8X') return [data.readUIntLE(24, 3) + 1, data.readUIntLE(27, 3) + 1];
  if (chunk === 'VP8 ') return [data.readUInt16LE(26) & 0x3fff, data.readUInt16LE(28) & 0x3fff];
  if (chunk === 'IHDR') return [data.readUInt32BE(16), data.readUInt32BE(20)];
  return undefined;
}

/* The size of the largest image of a folder of public/media/ */
const folderSizes = new Map<string, [number, number]>();
function largestSize(folder: string): [number, number] {
  let largest = folderSizes.get(folder);
  if (!largest) {
    largest = [0, 0];
    for (const name of readdirSync(join(ROOT, 'public', folder))) {
      const size = name.endsWith('.webp') ? imageSize(`${folder}/${name}`) : undefined;
      if (size && size[0] > largest[0]) largest = size;
    }
    folderSizes.set(folder, largest);
  }
  return largest;
}

/* The images load as they come near the screen (markdown.image.lazyLoading). Each one carries its size, so that the
   page keeps its height until then: a link to a section lands on it. An animation of a display too heavy at its full
   size is made with smaller LEDs (max_mb of illustrations/): it is shown as large as the others of its folder, with
   sharp pixels (.zs-enlarged). */
function sizedImages(md: MarkdownRenderer) {
  const render = md.renderer.rules.image!;
  md.renderer.rules.image = (tokens, idx, options, env, self) => {
    const token = tokens[idx];
    const src = token.attrGet('src') ?? '';
    let size = token.attrGet('width') ? undefined : imageSize(src);
    if (size && src.startsWith('/media/') && src.endsWith('.webp')) {
      const largest = largestSize(dirname(src));
      if (largest[0] > size[0] && largest[0] * size[1] === largest[1] * size[0]) {
        size = largest;
        token.attrJoin('class', 'zs-enlarged');
      }
    }
    if (size) {
      token.attrSet('width', String(size[0]));
      token.attrSet('height', String(size[1]));
    }
    return render(tokens, idx, options, env, self);
  };
}

export default defineConfig<DefaultTheme.Config & { version: string }>({
  base,
  cleanUrls: true,
  lastUpdated: true,
  title: SITE_NAME,
  srcExclude: ['**/README.md', '**/CLAUDE*.md', 'plans/**', 'scripts/**', 'node_modules/**', 'illustrations/**'],
  // The "under construction" pages at their own address
  rewrites: { [`${STUBS}/:page(.*)`]: ':page' },
  vite: { plugins: [restartOnNewPage()] },
  markdown: { image: { lazyLoading: true }, config: sizedImages },
  sitemap: siteUrl ? { hostname: `${siteUrl}/` } : undefined,
  head: [
    // The pixel font of the displays' own texts, the text and code fonts (theme/style.css)
    ['link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' }],
    ['link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' }],
    ['link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Tiny5&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap' }],
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}favicon.svg` }],
    // The color of the link previews (Discord's embed border): the amber of the logo
    ['meta', { name: 'theme-color', content: '#f5b83d' }],
    // Before the first paint: the page in the language chosen, or else in the browser's (language.ts).
    ['script', {}, languageScript(base)],
  ],
  // One address per language, each page pointing at its twin.
  transformHead({ pageData }): HeadConfig[] {
    if (pageData.isNotFound) return [];
    const own = pagePath(pageData.relativePath);
    const twin = twinPath(own);
    const english = own.startsWith('fr/') || own === 'fr' ? twin : own;
    const french = english === own ? twin : own;
    // The preview of a link posted on Discord, Mastodon, Slack... (Open Graph): the page's title and description,
    // and the social card of its language (scripts/social-card.py); the image needs an absolute address.
    const lang: Language = own === english ? 'en' : 'fr';
    const title = pageData.title && pageData.title !== SITE_NAME ? `${pageData.title} | ${SITE_NAME}` : SITE_NAME;
    const description = pageData.description || DESCRIPTIONS[lang];
    const meta = (property: string, content: string): HeadConfig => ['meta', { property, content }];
    return [
      ['link', { rel: 'alternate', hreflang: 'en', href: address(english) }],
      ['link', { rel: 'alternate', hreflang: 'fr', href: address(french) }],
      ['link', { rel: 'alternate', hreflang: 'x-default', href: address(english) }],
      meta('og:type', 'website'),
      meta('og:site_name', SITE_NAME),
      meta('og:title', title),
      meta('og:description', description),
      meta('og:url', address(own)),
      meta('og:locale', lang === 'en' ? 'en_US' : 'fr_FR'),
      meta('og:locale:alternate', lang === 'en' ? 'fr_FR' : 'en_US'),
      meta('og:image', address(`social-card-${lang}.png`)),
      meta('og:image:type', 'image/png'),
      meta('og:image:width', '1200'),
      meta('og:image:height', '630'),
      meta('og:image:alt', lang === 'en' ? `${SITE_NAME}: ${DESCRIPTIONS.en}`
        : `${SITE_NAME} : ${DESCRIPTIONS.fr.charAt(0).toLowerCase()}${DESCRIPTIONS.fr.slice(1)}`),
      ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ];
  },
  themeConfig: {
    // Shown in the navigation bar (theme/Layout.vue)
    version,
    logo: { light: '/logo-light.svg', dark: '/logo-dark.svg', alt: '' },
    socialLinks: [{ icon: 'github', link: SDK_REPOSITORY, ariaLabel: 'GitHub: zilloscope-sdk' }],
    search: {
      provider: 'local',
      options: {
        locales: {
          fr: {
            translations: {
              button: { buttonText: 'Rechercher', buttonAriaLabel: 'Rechercher' },
              modal: {
                displayDetails: 'Afficher la liste détaillée',
                resetButtonTitle: 'Effacer la recherche',
                backButtonTitle: 'Fermer la recherche',
                noResultsText: 'Aucun résultat pour',
                footer: { selectText: 'choisir', navigateText: 'naviguer', closeText: 'fermer' },
              },
            },
          },
        },
      },
    },
  },
  locales: {
    root: {
      label: LANGUAGES.en.label,
      lang: 'en',
      description: DESCRIPTIONS.en,
      themeConfig: { nav: nav('en'), sidebar: sidebars('en'), footer: FOOTERS.en },
    },
    fr: {
      label: LANGUAGES.fr.label,
      lang: 'fr',
      link: '/fr/',
      description: DESCRIPTIONS.fr,
      themeConfig: {
        nav: nav('fr'),
        sidebar: sidebars('fr'),
        footer: FOOTERS.fr,
        langMenuLabel: 'Changer de langue',
        returnToTopLabel: 'Retour en haut',
        sidebarMenuLabel: 'Menu',
        darkModeSwitchLabel: 'Apparence',
        lightModeSwitchTitle: 'Passer au thème clair',
        darkModeSwitchTitle: 'Passer au thème sombre',
        outline: { label: 'Sur cette page' },
        docFooter: { prev: 'Page précédente', next: 'Page suivante' },
        lastUpdated: { text: 'Mis à jour le' },
        notFound: {
          title: 'PAGE INTROUVABLE',
          quote: 'Cette adresse ne mène à aucune page de la documentation.',
          linkText: 'Retour à l’accueil',
        },
      },
    },
  },
});
