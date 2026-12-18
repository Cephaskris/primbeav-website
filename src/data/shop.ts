export type ShopCategory =
  | 'Available Apps'
  | 'Website Templates'
  | 'Design & Logo Kits'
  | 'Canva Templates';

export interface ShopProduct {
  slug: string;
  number: string;
  title: string;
  category: ShopCategory;
  badge: string;
  excerpt: string;
  coverImage: string;
  featured?: boolean;
  description: string;
  features: string[];
  format: string;
}

export const SHOP_WHATSAPP_NUMBER = '2348120212149';

export function buildShopWhatsAppUrl(product: ShopProduct): string {
  const text = [
    `Hello PRIMBEAV Services, I would like to purchase / request:`,
    '',
    `Product: ${product.title}`,
    `Category: ${product.category}`,
    '',
    `Please let me know pricing and how to proceed.`,
  ].join('\n');
  return `https://wa.me/${SHOP_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    slug: 'afiapos-app',
    number: '00',
    title: 'AfiaPOS — Smart Retail & POS App',
    category: 'Available Apps',
    badge: 'Featured App',
    excerpt:
      'A ready-to-use point-of-sale and inventory management app built to help retail stores track sales, stock, and daily profit effortlessly.',
    coverImage: '/Afia-POS-case-study-16x9.png',
    featured: true,
    description:
      'AfiaPOS is built by PRIMBEAV Services for retail shops, supermarkets, and growing businesses that want fast checkout, automatic inventory tracking, and clear daily sales reports without complicated setup.',
    features: [
      'Fast checkout & instant digital receipts',
      'Real-time stock & low-inventory alerts',
      'AI-powered daily sales & profit summaries',
      'Multi-device access for owners and staff',
      'Guided onboarding & setup support from PRIMBEAV',
    ],
    format: 'Web & Mobile App License',
  },
  {
    slug: 'relaxo-app',
    number: '01',
    title: 'Relaxxoo — Verified Wellness & Stays Platform',
    category: 'Available Apps',
    badge: 'Live Web App',
    excerpt:
      'Connects clients directly with 100% ID-verified massage therapists and boutique short-stay rooms across Lagos, Abuja, and 36 Nigerian states.',
    coverImage: '/relaxxo-cover.png',
    description:
      'Built by PRIMBEAV Services, Relaxxoo pairs location-first neighborhood discovery with manual ID & selfie verification, Paystack Connection Credits, 48-hour auto-clearing private chat, and zero commission cuts for providers.',
    features: [
      '100% government ID & live selfie verification flow',
      '36 States + Abuja neighborhood & Near Me discovery',
      'Paystack-powered Connection Credits & WhatsApp unlock',
      '48-hour auto-clearing private inbox & Massage School',
    ],
    format: 'Live Web App (Cloudflare Workers)',
  },
  {
    slug: 'primbeav-studio-template',
    number: '02',
    title: 'Studio Obsidian — Agency Website Template',
    category: 'Website Templates',
    badge: 'React + Vite',
    excerpt:
      'A bold dark-mode creative agency website template with smooth motion, interactive sections, and full responsive layout.',
    coverImage: 'https://framerusercontent.com/images/3X5KD8aZX0LqMALehhUzqTwtno8.jpg',
    description:
      'Built for agencies, studios, and freelancers who want a premium, fast-loading web presence out of the box. Includes Home, About, Services, Portfolio, Shop, and WhatsApp-ready Contact pages.',
    features: [
      'Clean React + TypeScript + Vite codebase',
      'Smooth Framer Motion page & scroll animations',
      'Easy color token & typography customization',
      'Mobile-responsive navigation & grids',
      'SEO-ready structure & fast build output',
    ],
    format: 'Full Source Code (.zip)',
  },
  {
    slug: 'launchflow-ai-template',
    number: '03',
    title: 'LaunchFlow — AI Startup & SaaS Template',
    category: 'Website Templates',
    badge: 'Web Template',
    excerpt:
      'A high-converting website template engineered for AI tools, tech startups, and digital products that need to launch fast.',
    coverImage: 'https://framerusercontent.com/images/dEMgXdx1FDh7YTALQCLhUvEECg.jpg',
    description:
      'Present your product clearly with crisp feature blocks, interactive pricing tables, demo CTAs, and clean dark/light contrast designed for modern tech buyers.',
    features: [
      'Conversion-focused hero & feature sections',
      'Interactive pricing toggle & FAQ accordion',
      'Responsive across desktop, tablet, and mobile',
      'Quick text, color, and asset replacement',
    ],
    format: 'Web Template Source',
  },
  {
    slug: 'brandcore-logo-kit',
    number: '04',
    title: 'BrandCore — Logo & Identity Design Kit',
    category: 'Design & Logo Kits',
    badge: 'Vector + Figma',
    excerpt:
      '25+ customizable vector logo marks, typography pairings, color palettes, and brand guideline layouts for new businesses.',
    coverImage: 'https://framerusercontent.com/images/DHkPWe0WPdaLFapkajOKpHZElI.jpg',
    description:
      'Give your brand a sharp, professional visual identity in minutes. Every mark is delivered in clean, scalable SVG, Figma, and high-res PNG formats.',
    features: [
      '25+ editable minimal & modern logo templates',
      'Curated font pairings & dark/light palettes',
      'Ready-to-use brand guidelines presentation',
      'Social media avatar & banner layouts',
    ],
    format: 'SVG, Figma & PNG Pack',
  },
  {
    slug: 'adcraft-canva-pack',
    number: '05',
    title: 'AdCraft — Social & Paid Ad Canva Pack',
    category: 'Canva Templates',
    badge: '60+ Templates',
    excerpt:
      '60+ scroll-stopping Canva templates built for Instagram ads, carousels, stories, and product promos—no design software required.',
    coverImage: 'https://framerusercontent.com/images/QmizIZc8uvoItm716YlsAbWADdI.jpg',
    description:
      'Designed specifically for business owners and marketers who want agency-grade social visuals in minutes. Simply open in Canva, drop in your product photos, and publish.',
    features: [
      '60+ fully editable Canva ad & post layouts',
      'Square (1:1), Portrait (4:5), and Story (9:16) sizes',
      'High-contrast typography built to stop the scroll',
      'Works with free and Pro Canva accounts',
    ],
    format: 'Direct Canva Template Links',
  },
  {
    slug: 'creatordeck-canva-bundle',
    number: '06',
    title: 'CreatorDeck — Pitch & Brand Canva Bundle',
    category: 'Canva Templates',
    badge: 'Canva Bundle',
    excerpt:
      'Polished client proposal decks, service rate cards, and brand launch templates ready to customize in Canva.',
    coverImage: 'https://framerusercontent.com/images/SGYauSUXV1OWeoDu293YwSICOfc.jpg',
    description:
      'Win more clients with clean, structured proposals and visual presentations that look like they came from a top creative studio.',
    features: [
      '40+ proposal, pitch deck, and pricing slides',
      'Matching social launch & announcement graphics',
      'Easy one-click brand color & font swaps in Canva',
      'Lifetime access & free future updates',
    ],
    format: 'Direct Canva Template Links',
  },
];
