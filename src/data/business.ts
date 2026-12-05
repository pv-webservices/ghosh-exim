export const business = {
  name: 'Ghosh Exim',
  telephone: '+919007940567',
  displayPhone: '+91 9007940567',
  whatsapp: '919007940567',
  email: 'ghoshexim1960@gmail.com',
  location: 'Kolkata, India',
  description: 'Traditional copper ritualware and ceremonial products for Buddhist offerings, prayer and ceremonies.',
};

export const navigation = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about-us' },
  { label: 'Products', href: '/products' },
  { label: 'Our Craft', href: '/our-craft' },
  { label: 'Quality', href: '/quality' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Enquiry', href: '/contact' },
];

export const sizes = [3, 4, 5, 6];
export const highlights = [
  { icon: 'copper', title: '99.9% Pure Copper', detail: 'Material purity' },
  { icon: 'layers', title: '18 Gauge', detail: 'Copper thickness' },
  { icon: 'ruler', title: '3″ to 6″', detail: 'Multiple size options' },
  { icon: 'lotus', title: 'Traditional Ritualware', detail: 'For Buddhist ceremonies' },
] as const;
