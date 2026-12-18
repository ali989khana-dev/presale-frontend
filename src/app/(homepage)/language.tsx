'use client';
import { useEffect, useState } from 'react';
import { Globe } from 'lucide-react';
import { languages, messages, type Language } from './navigation-labels';

function isLanguage(code: string | null): code is Language {
  return !!code && Object.prototype.hasOwnProperty.call(languages, code);
}

export function useLanguage() {
  const [lang, set] = useState<Language>('en');
  useEffect(() => {
    try {
      const saved = localStorage.getItem('mn-nav');
      if (isLanguage(saved)) set(saved);
    } catch {
      /* Storage is optional. */
    }
  }, []);
  const t = (key: string) => {
    if (lang === 'en') return key;
    const labels: Record<string, string> = messages[lang];
    return labels[key] ?? key;
  };
  const code =
    lang === 'zh-Hans'
      ? '简体'
      : lang === 'zh-Hant'
      ? '繁體'
      : lang.toUpperCase();
  return {
    lang,
    t,
    selector: (
      <label className="mn-language" title={languages[lang]}>
        <Globe size={14} aria-hidden="true" />
        <span aria-hidden="true">{code}</span>
        <select
          aria-label={t('Navigation language')}
          value={lang}
          onChange={e => {
            const next = e.target.value;
            if (!isLanguage(next)) return;
            set(next);
            try {
              localStorage.setItem('mn-nav', next);
            } catch {
              /* Keep the in-memory choice. */
            }
          }}
        >
          {Object.entries(languages).map(([id, name]) => (
            <option key={id} lang={id} dir="auto" value={id}>
              {name}
            </option>
          ))}
        </select>
      </label>
    )
  };
}
