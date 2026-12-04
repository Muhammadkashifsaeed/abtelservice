export function whatsappLink(content) {
  const number = content['settings.whatsapp'].replace(/\D/g, '');
  return number && `https://wa.me/${number}?text=${encodeURIComponent(content['settings.whatsapp_greeting'])}`;
}

export const telLink = (phone) => `tel:${phone.replace(/[^\d+]/g, '')}`;

export function readableOn(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const v = parseInt(hex.slice(i, i + 2), 16) / 255;
    return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.179 ? '#070707' : '#ffffff';
}

export function formatDate(value) {
  if (!value) return '';
  return new Date(`${value.replace(' ', 'T')}Z`)
    .toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}