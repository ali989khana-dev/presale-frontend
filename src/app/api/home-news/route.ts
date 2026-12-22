import { parse } from 'node-html-parser';
import { NextResponse } from 'next/server';

import { currentEdition } from './edition';

async function read(url: string) {
  const response = await fetch(url, {
    signal: AbortSignal.timeout(4500),
    next: { revalidate: 3600 }
  });
  if (!response.ok) throw new Error('Source unavailable');
  return parse(await response.text());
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
  const [tg, yt] = await Promise.all([
    telegram().catch(() => null),
    youtube().catch(() => null)
  ]);
  return NextResponse.json(
    {
      news: currentEdition(),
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
