import { parse } from 'node-html-parser';
import { readFile, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const day = 86400000;
const publishers = [
  ['NIST', 'https://www.nist.gov/news-events/news/rss.xml'],
  ['Google', 'https://blog.google/technology/ai/rss/'],
  ['Cloudflare', 'https://blog.cloudflare.com/rss/'],
  ['Microsoft Security', 'https://www.microsoft.com/en-us/security/blog/feed/'],
  ['Hugging Face', 'https://huggingface.co/blog/feed.xml']
];
const releases = [
  ['Google Quantum AI • Cirq', 'quantumlib/Cirq'],
  ['Ethereum • Geth', 'ethereum/go-ethereum'],
  ['Core Lightning', 'ElementsProject/lightning'],
  ['BTCPay Server', 'btcpayserver/btcpayserver']
];
async function read(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(12000) });
  if (!response.ok) throw Error('HTTP ' + response.status);
  return response.text();
}
function image(title) {
  if (/quantum|cirq/i.test(title)) return '/images/home/processor.png';
  if (/agent|model|\bai\b/i.test(title)) return '/images/company/agents.webp';
  if (/ethereum|bitcoin|lightning|btcpay/i.test(title))
    return '/images/home/network.png';
  return '/images/home/shield.png';
}
export function rss(xml, source, feed) {
  const field = (node, key) =>
    parse(
      (node.querySelector(key)?.innerHTML || '').replace(
        /<!\[CDATA\[([\s\S]*?)\]\]>/g,
        '$1'
      )
    )
      .text.replace(/\s+/g, ' ')
      .trim();
  // HTML parsers treat link as a void element, unlike RSS.
  const items = parse(
    xml.replace(/<(\/?)link(?=[\s>])/gi, '<$1storylink')
  ).querySelectorAll('item');
  if (!items.length) throw Error('No RSS items');
  return items.flatMap(item => {
    const title = field(item, 'title');
    const text = title + ' ' + field(item, 'description');
    if (
      !title ||
      title.length > 240 ||
      !/quantum|cryptograph|cyber|security|blockchain|identity|\bai\b|agentic|artificial intelligence|encryption|wallet|threat|malware|ransomware|language model/i.test(
        text
      )
    )
      return [];
    const date = Date.parse(field(item, 'pubdate'));
    if (!Number.isFinite(date)) return [];
    let url;
    try {
      url = new URL(field(item, 'storylink'));
    } catch {
      return [];
    }
    if (url.origin !== new URL(feed).origin || url.username || url.password)
      return [];
    url.hash = '';
    for (const key of [...url.searchParams.keys()])
      if (key.startsWith('utm_')) url.searchParams.delete(key);
    return [
      {
        title,
        source,
        date: new Date(date).toISOString().slice(0, 10),
        url: url.href,
        image: image(title)
      }
    ];
  });
}
// The publisher keeps a dated public index alongside the article Markdown.
async function hubArchive() {
  const base = 'https://raw.githubusercontent.com/huggingface/blog/main/';
  const index = await read(base + '_blog.yml');
  const matches = [
    ...index.matchAll(
      /^- local: ([a-z0-9-]+)\s+date: ([A-Za-z]+ \d{1,2}, \d{4})\s*$/gm
    )
  ].slice(-6);
  const posts = await Promise.allSettled(
    matches.map(async ([, slug, rawDate]) => {
      const article = await read(base + slug + '.md');
      const title = article
        .match(/^title:\s*(.+)$/m)?.[1]
        .trim()
        .replace(/^["']|["']$/g, '');
      if (!title || title.length > 240) throw Error('Missing title');
      return {
        source: 'Hugging Face',
        title,
        url: 'https://huggingface.co/blog/' + slug,
        date: new Date(rawDate + ' UTC').toISOString().slice(0, 10),
        image: image(title)
      };
    })
  );
  const stories = posts.flatMap(post =>
    post.status === 'fulfilled' ? [post.value] : []
  );
  if (!stories.length) throw Error('Hub archive unavailable');
  return stories;
}
async function publisher(source, url) {
  try {
    const items = rss(await read(url), source, url);
    if (items.length || source !== 'Hugging Face') return items;
  } catch (error) {
    if (source !== 'Hugging Face') throw error;
  }
  return hubArchive();
}
async function release(source, repo) {
  const data = JSON.parse(
    await read('https://api.github.com/repos/' + repo + '/releases/latest')
  );
  if (
    !data.html_url?.startsWith(
      'https://github.com/' + repo + '/releases/tag/'
    ) ||
    data.prerelease ||
    data.draft
  )
    return [];
  return [
    {
      source,
      title: source + ' ' + data.tag_name,
      date: data.published_at.slice(0, 10),
      url: data.html_url,
      image: image(source)
    }
  ];
}
// One selection per Monday–Wednesday and Thursday–Sunday UTC window.
// Run daily so a missed day or a publisher outage can recover within the slot.
function slot(date) {
  const time = Date.parse(date);
  const weekday = (new Date(time).getUTCDay() + 6) % 7;
  return time - (weekday >= 3 ? weekday - 3 : weekday) * day;
}
export function select(previous, candidates, today) {
  const now = Date.parse(today);
  const active = previous.filter(a => Date.parse(a.selected) > now - 30 * day);
  const sorted = items => items.sort((a, b) => b.date.localeCompare(a.date));
  if (active.some(a => slot(a.selected) === slot(today))) return sorted(active);
  const latest = sorted(
    candidates.filter(
      a =>
        Date.parse(a.date) <= now &&
        Date.parse(a.date) > now - 7 * day &&
        !previous.some(
          old =>
            old.url === a.url ||
            old.title.toLowerCase() === a.title.toLowerCase()
        )
    )
  );
  const pick =
    latest.find(
      a => a.date === latest[0].date && a.source !== active[0]?.source
    ) ?? latest[0];
  if (pick) active.push({ ...pick, selected: today });
  return sorted(active);
}
async function update() {
  const file = new URL(
    '../src/app/api/home-news/selection.json',
    import.meta.url
  );
  const previous = JSON.parse(await readFile(file, 'utf8'));
  const feeds = await Promise.allSettled([
    ...publishers.map(pair => publisher(...pair)),
    ...releases.map(pair => release(...pair))
  ]);
  const candidates = feeds.flatMap((result, i) => {
    if (result.status === 'fulfilled') return result.value;
    console.warn([...publishers, ...releases][i][0], result.reason.message);
    return [];
  });
  if (!candidates.length) throw Error('No news sources returned entries');
  const items = select(
    previous,
    candidates,
    new Date().toISOString().slice(0, 10)
  );
  console.log(candidates.length, 'candidates,', items.length, 'stories');
  if (process.argv.includes('--write'))
    await writeFile(file, JSON.stringify(items, null, 2) + '\n');
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  await update();
