export function getBadgeClass(cat) {
  if (cat === 'WRK') return 'badge-wrk';
  if (cat === 'SR') return 'badge-sr';
  if (cat === 'JR') return 'badge-jr';
  return '';
}
