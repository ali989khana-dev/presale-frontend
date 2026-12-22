import test from 'node:test';
import assert from 'node:assert/strict';
import { select, rss } from './news.mjs';
const first = {
  title: 'Security update',
  url: 'https://example.org/story',
  source: 'Test',
  date: '2026-12-21'
};
test('RSS accepts publisher links only and strips tracking', () => {
  const item = url =>
    `<item><title><![CDATA[Security update]]></title><link>${url}</link><pubDate>Mon, 21 Dec 2026 12:00:00 GMT</pubDate></item>`;
  const rows = rss(
    item(first.url + '?utm_medium=test') +
      item('javascript:alert(1)') +
      item('https://fake.example.org/'),
    'Test',
    'https://example.org/feed'
  );
  assert.deepEqual(rows, [{ ...first, image: '/images/home/shield.png' }]);
});
test('two weekly slots, no repeats or future dates, 30 days from selection', () => {
  const second = {
    ...first,
    title: 'Another story',
    url: first.url + '2',
    date: '2026-12-24'
  };
  const candidates = [first, second];
  const mon = select([], candidates, '2026-12-21');
  assert.equal(mon.length, 1);
  assert.deepEqual(select(mon, candidates, '2026-12-23'), mon);
  const thu = select(mon, candidates, '2026-12-24');
  assert.equal(thu.length, 2);
  assert.equal(thu[0].title, second.title);
  assert.deepEqual(select(thu, candidates, '2026-12-28'), thu);
  assert.equal(select(thu, [], '2027-01-20').length, 1);
  assert.equal(select(thu, [], '2027-01-23').length, 0);
});
