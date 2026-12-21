import { messages, type Language } from '../(homepage)/navigation-labels';

// Live feeds can change after deployment. Use an already-installed browser
// model when available. Never send page data to an external translation API.
interface LocalTranslator {
  translate(text: string): Promise<string>;
  destroy(): void;
}
interface TranslationAPI {
  availability(options: {
    sourceLanguage: string;
    targetLanguage: string;
  }): Promise<string>;
  create(options: {
    sourceLanguage: string;
    targetLanguage: string;
  }): Promise<LocalTranslator>;
}
async function newsTranslator(targetLanguage: string) {
  const api = (window as Window & { Translator?: TranslationAPI }).Translator;
  const options = { sourceLanguage: 'en', targetLanguage };
  if (api && (await api.availability(options)) === 'available')
    return api.create(options);
}

type Catalog = Record<string, string>;
type Change = { source: string; translated: string };
const attributes = ['aria-label', 'title', 'placeholder', 'alt'];
const exclude =
  'nav[lang], .mn-language-list, .mn-language, [translate="no"], script, style, [contenteditable], nextjs-portal';

// Server-rendered documents and client components share the same catalog.
// Keep React's nodes intact and only replace exact matches from public copy.
export function localizePage(lang: Language) {
  const root = document.documentElement;
  root.lang = lang;
  if (lang === 'en') return;
  let active = true;
  const changes = new Map<Node, Map<string, Change>>();
  let observer: MutationObserver | undefined;

  let translator: Promise<LocalTranslator | undefined> | undefined;
  const pending = new Set<string>();
  import(`./copy/${lang}.json`)
    .then(({ default: copy }) => {
      if (!active) return;
      const catalog: Catalog = { ...copy, ...messages[lang] };

      function update(node: Node, attr = '') {
        const value = attr
          ? (node as Element).getAttribute(attr)
          : node.nodeValue;
        const previous = changes.get(node);
        if (previous?.get(attr)?.translated === value) return;
        previous?.delete(attr);
        if (!value) return;
        const key = value.trim().replace(/\s+/g, ' ');
        if (!Object.prototype.hasOwnProperty.call(catalog, key)) {
          if (
            !attr &&
            node.parentElement?.hasAttribute('data-news-copy') &&
            key &&
            !pending.has(key)
          ) {
            pending.add(key);
            translator ??= newsTranslator(lang).catch(() => undefined);
            translator
              .then(async model => {
                const translated = await model?.translate(key);
                if (active && translated) {
                  catalog[key] = translated;
                  document.querySelectorAll('[data-news-copy]').forEach(visit);
                }
              })
              .catch(() => {
                /* Keep the source headline. */
              });
          }
          return;
        }
        const translation = catalog[key];
        if (!translation || translation === key) return;
        const translated = value.replace(value.trim(), () => translation);
        const entries = previous ?? new Map<string, Change>();
        entries.set(attr, { source: value, translated });
        changes.set(node, entries);
        if (attr) (node as Element).setAttribute(attr, translated);
        else node.nodeValue = translated;
      }

      function visit(node: Node) {
        if (node instanceof Text) {
          update(node);
        } else if (node instanceof Element && !node.matches(exclude)) {
          for (const attr of attributes)
            if (node.hasAttribute(attr)) update(node, attr);
          if (!(node instanceof HTMLTextAreaElement)) node.childNodes.forEach(visit);
        }
      }

      visit(document.body);
      observer = new MutationObserver(records => {
        // Dialogs, stories and article lists can be replaced many times.
        if (records.some(record => record.removedNodes.length)) {
          changes.forEach((_, node) => {
            if (!node.isConnected) changes.delete(node);
          });
        }
        for (const record of records) {
          const el =
            record.target instanceof Element
              ? record.target
              : record.target.parentElement;
          if (!el || el.closest(exclude)) continue;
          if (record.type === 'childList') {
            record.addedNodes.forEach(visit);
          } else {
            update(record.target, record.attributeName ?? '');
          }
        }
      });
      observer.observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true,
        attributeFilter: attributes
      });
    })
    .catch(() => {
      if (active) root.lang = 'en';
    });

  return () => {
    active = false;
    observer?.disconnect();
    translator?.then(model => model?.destroy());
    root.lang = 'en';
    changes.forEach((entries, node) => {
      entries.forEach(({ source, translated }, attr) => {
        if (attr) {
          const el = node as Element;
          if (el.getAttribute(attr) === translated)
            el.setAttribute(attr, source);
        } else if (node.nodeValue === translated) node.nodeValue = source;
      });
    });
  };
}
