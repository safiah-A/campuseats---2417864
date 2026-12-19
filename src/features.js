export function filterBySpice(items, maxSpice = 3) {
  return items.filter((item) => (item.spiceLevel ?? 0) <= maxSpice);
}
