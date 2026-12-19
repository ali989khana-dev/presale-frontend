'use client';
import { localizePage } from '../locales/content';
import '../locales/languages.css';
import { useEffect, useState } from 'react';
import * as Select from '@radix-ui/react-select';
import { Globe, Check, ChevronDown, Languages } from 'lucide-react';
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
  useEffect(() => localizePage(lang), [lang]);
  const t = (key: string) => {
    if (lang === 'en') return key;
    const labels: Record<string, string> = messages[lang];
    return labels[key] ?? key;
  };
  return {
    lang,
    t,
    selector: (
      <Select.Root
        value={lang}
        onValueChange={next => {
          if (!isLanguage(next)) return;
          set(next);
          try {
            localStorage.setItem('mn-nav', next);
          } catch {
            /* Keep the in-memory choice. */
          }
        }}
      >
        <Select.Trigger
          className="mn-language"
          aria-label={t('Website language') + ' · ' + languages[lang]}
          title={languages[lang]}
        >
          <Globe size={16} aria-hidden />
          {shortCode(lang)}
          <Select.Icon>
            <ChevronDown size={14} />
          </Select.Icon>
        </Select.Trigger>
        <Select.Portal>
          <Select.Content
            position="popper"
            sideOffset={10}
            align="end"
            collisionPadding={12}
            className="mn-language-list font-spaceGrotesk"
            lang={lang}
            aria-label={t('Website language')}
          >
            <Select.Viewport>
              <Select.Group>
                <Select.Label className="mn-language-title" dir="auto">
                  <Languages size={18} />
                  {t('Website language')}
                </Select.Label>
                {Object.entries(languages).map(([id, name]) => (
                  <Select.Item key={id} value={id} textValue={name} lang={id}>
                    <span className="mn-locale" aria-hidden>
                      {shortCode(id)}
                    </span>
                    <Select.ItemText>
                      <bdi>{name}</bdi>
                    </Select.ItemText>
                    <Select.ItemIndicator>
                      <Check size={17} />
                    </Select.ItemIndicator>
                  </Select.Item>
                ))}
              </Select.Group>
            </Select.Viewport>
          </Select.Content>
        </Select.Portal>
      </Select.Root>
    )
  };
}
function shortCode(id: string) {
  return id === 'zh-Hans'
    ? '简体'
    : id === 'zh-Hant'
    ? '繁體'
    : id.toUpperCase();
}
