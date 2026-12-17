export const CLINIC_MAP_URL = 'https://www.google.com/maps/place/S.T.+Laser+Dental+and+Skin+Care./@24.3726866,91.7540209,17z/data=!4m14!1m7!3m6!1s0x375175004a682ad7:0xe47862e6574071ee!2sS.T.+Laser+Dental+and+Skin+Care.!8m2!3d24.3726866!4d91.7540209!16s%2Fg%2F11nr3m1c4q!3m5!1s0x375175004a682ad7:0xe47862e6574071ee!8m2!3d24.3726866!4d91.7540209!16s%2Fg%2F11nr3m1c4q';
export const CLINIC_EMBED_URL = 'https://www.google.com/maps?q=24.3726866,91.7540209&z=17&output=embed';

export const toWaNumber = (raw = '') => {
  const d = String(raw).replace(/\D/g, '');
  if (!d) return '';
  if (d.startsWith('880')) return d;
  if (d.startsWith('0')) return '88' + d;
  return d;
};

export const getMapHref = (info = {}) => {
  const link = (info.mapLink || '').trim();
  return /^https?:\/\//i.test(link) ? link : CLINIC_MAP_URL;
};
