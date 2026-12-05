import { business } from '../data/business';

export function whatsappLink({ product, size, quantity, pageUrl, name, phone, email, message }: {
  product?: string; size?: string; quantity?: string; pageUrl?: string;
  name?: string; phone?: string; email?: string; message?: string;
} = {}) {
  const details = [
    product && `Product: ${product}`,
    size && `Required Size: ${size}`,
    quantity && `Required Quantity: ${quantity} pieces`,
    name && `Name: ${name}`,
    phone && `Phone: ${phone}`,
    email && `Email: ${email}`,
    message && `Message: ${message}`,
    pageUrl && `Product Link: ${pageUrl}`,
  ].filter(Boolean);

  const text = details.length
    ? ['Hello Ghosh Exim,', '', product ? `I am interested in your ${product}.` : 'I would like to enquire about your copper ritualware.', '', ...details, '', 'Please share pricing and availability.', '', 'Thank you.'].join('\n')
    : 'Hello Ghosh Exim, I am interested in your copper ritualware products. Please share more details regarding available products, sizes and pricing.';

  return `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
}
