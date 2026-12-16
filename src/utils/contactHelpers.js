export const toWaNumber = (raw = '') => {
  const d = String(raw).replace(/\D/g, '');
  if (!d) return '';
  if (d.startsWith('880')) return d;
  if (d.startsWith('0')) return '88' + d;
  return d;
};

export const getMapHref = (info = {}) => {
  const link = (info.mapLink || '').trim();
  if (/^https?:\/\//i.test(link)) return link;
  const q = [link, info.address].filter(Boolean).join(' ');
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
};
