import { parse } from 'node-html-parser';
import { NextResponse } from 'next/server';

const nist = 'https://www.nist.gov';
const baseline =
  nist +
  '/news-events/news/2024/08/nist-releases-first-3-finalized-post-quantum-encryption-standards';

async function read(url: string) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(4500),
    next: { revalidate: 3600 }
  });
  if (!response.ok) throw new Error('Source unavailable');
  return parse(await response.text());
}

async function articles() {
  const links = new Set([baseline]);
  const listing = await read(nist + '/cybersecurity').catch(() => null);
  for (const a of listing?.querySelectorAll('a[href]') ?? []) {
    const path = a
      .getAttribute('href')
      ?.replace(/^https:\/\/www\.nist\.gov/, '');
    if (
      path &&
      /^\/news-events\/news\/\d{4}\/\d{2}\/[a-z0-9-]+$/.test(path) &&
      /cyber|quantum|cryptograph|encryption|digital-identity/.test(path)
    )
      links.add(nist + path);
    if (links.size >= 5) break;
  }
  const results = await Promise.all(
    [...links].map(async url => {
      const page = await read(url).catch(() => null);
      if (!page) return null;
      const meta = (key: string) =>
        page.querySelector(`meta[property="${key}"]`)?.getAttribute('content');
      const title = page.querySelector('h1')?.text.trim();
      const date =
        meta('article:published_time') ||
        page.querySelector('time[datetime]')?.getAttribute('datetime');
      const image = meta('og:image');
      if (!title || !date || isNaN(Date.parse(date))) return null;
      return {
        url,
        title,
        date: date.slice(0, 10),
        summary: meta('og:description')?.slice(0, 220),
        image:
          image && /^https:\/\/www\.nist\.gov\//.test(image) ? image : undefined
      };
    })
  );
  return results
    .filter(a => a !== null)
    .sort((a, b) => b.date.localeCompare(a.date));
}

async function telegram() {
  const page = await read('https://t.me/s/MetaNewsCom');
  const message = page
    .querySelectorAll('[data-post]')
    .reverse()
    .find(m => m.querySelector('.tgme_widget_message_text')?.text.trim());
  const post = message?.getAttribute('data-post');
  if (!post || !/^MetaNewsCom\/\d+$/i.test(post)) return null;
  const photo = message
    ?.querySelector('.tgme_widget_message_photo_wrap')
    ?.getAttribute('style')
    ?.match(/https:\/\/[\w.-]+\.cdn-telegram\.org\/[^'") ]+/)?.[0];
  return {
    url: 'https://t.me/' + post,
    title: message
      ?.querySelector('.tgme_widget_message_text')
      ?.text.trim()
      .slice(0, 110),
    image: photo
  };
}

async function youtube() {
  const channel = await read('https://www.youtube.com/@MetaNewsCOM');
  const id = channel
    .querySelector('link[type="application/rss+xml"]')
    ?.getAttribute('href')
    ?.match(/channel_id=(UC[\w-]{22})/)?.[1];
  if (!id) return null;
  const feed = await read(
    'https://www.youtube.com/feeds/videos.xml?channel_id=' + id
  );
  const entry = feed.querySelector('entry');
  const video = entry
    ?.querySelector('id')
    ?.text.match(/^yt:video:([\w-]{11})$/)?.[1];
  if (!video) return null;
  return {
    title: entry?.querySelector('title')?.text,
    url: 'https://www.youtube.com/watch?v=' + video,
    image: 'https://i.ytimg.com/vi/' + video + '/hqdefault.jpg'
  };
}

// Pinned posts for platforms that require authenticated access to timelines.
function pinned(url: string | undefined, pattern: RegExp, title: string) {
  return url && pattern.test(url) ? { url, title } : null;
}

export async function GET() {
  const [news, tg, yt] = await Promise.all([
    articles().catch(() => []),
    telegram().catch(() => null),
    youtube().catch(() => null)
  ]);
  return NextResponse.json(
    {
      news,
      posts: {
        Telegram: tg,
        YouTube: yt,
        X: pinned(
          process.env.METANEWS_X_POST_URL,
          /^https:\/\/x\.com\/metanews_com\/status\/\d+\/?(?:\?.*)?$/i,
          'Featured post from @metanews_com'
        ),
        Instagram: pinned(
          process.env.METANEWS_INSTAGRAM_POST_URL,
          /^https:\/\/(?:www\.)?instagram\.com\/(?:p|reel)\/[\w-]+\/?(?:\?.*)?$/i,
          'Featured post from @metanewsblockchain'
        )
      }
    },
    {
      headers: {
        'Cache-Control':
          'public, max-age=300, s-maxage=3600, stale-while-revalidate=600'
      }
    }
  );
}
