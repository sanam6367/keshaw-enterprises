export const siteConfig = {
  companyName: 'Keshaw Enterprises',
  shortName: 'Keshaw',
  domain: 'https://keshawenterprises.com',
  tagline: 'Road Construction Spare Parts Supplier',
  description:
    'Keshaw Enterprises supplies reliable spare parts for milling machines and road rollers across India. We help contractors and workshops source quality parts with responsive support.',
  establishedYear: 2023,
  owners: ['Hemant Singh', 'Anoop Singh'],
  contact: {
    address: 'C-10 GANDHI PATH, VAISHALI NAGAR, JAIPUR RAJASTHAN-302021',
    phones: ['8078608408', '8448113717'],
    email: 'hemant@keshawenterprises.com',
    whatsapp: '918078608408',
  },
  businessHours: [
    'Monday - Saturday: 9:00 AM - 7:00 PM',
    'Sunday: Closed',
  ],
  heroHighlights: ['Milling Machine Parts', 'Road Roller Parts', 'Offline B2B Supply'],
};

export const categoryMeta = {
  'milling-machine': {
    name: 'Milling Machine Parts',
    description:
      'Picks, support parts, filters, nozzles, conveyor components and other milling machine spares.',
    image: '/Images/keshaw enterprises/milling machine/MILLING MACHINE.png',
  },
  'road-roller': {
    name: 'Road Roller Parts',
    description:
      'Couplings, vibration parts, filters, pumps and mechanical spares for road rollers.',
    image: '/Images/keshaw enterprises/road roller/Tandem roller.png',
  },
};

export const navigationLinks = [
  { href: '/', label: 'Home' },
  { href: '/products', label: 'Products' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
  { href: '/inquiry', label: 'Send Inquiry' },
];

export function getMapEmbedUrl() {
  const query = encodeURIComponent(siteConfig.contact.address);
  return `https://maps.google.com/maps?q=${query}&output=embed`;
}

export function getWhatsAppLink(message) {
  const text = encodeURIComponent(message || 'Hello, I want to inquire about spare parts.');
  return `https://wa.me/${siteConfig.contact.whatsapp}?text=${text}`;
}

export function formatPhoneForDisplay(phone) {
  const cleaned = phone.replace(/\D/g, '');
  if (cleaned.length === 10) {
    return `${cleaned.slice(0, 5)} ${cleaned.slice(5)}`;
  }
  return phone;
}

export function formatPhoneForTel(phone) {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.startsWith('91') ? `+${cleaned}` : `+91${cleaned}`;
}
