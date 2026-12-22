import selection from './selection.json';

export function currentEdition(now = Date.now()) {
  return selection.filter(
    item => Date.parse(item.selected) + 30 * 86400000 > now
  );
}
