export interface Project {
  slug: string;
  number: string;
  title: string;
  categories: string[];
  tagLine: string;
  summary: string;
  client: string;
  year: string;
  sector: string;
  services: string[];
  coverImage: string;
  galleryImages: string[];
  overview: string;
  challenge: string;
  approach: string;
  result: string;
}

export const PROJECTS: Project[] = [
  {
    slug: 'afiapos',
    number: '01',
    title: 'Afia POS',
    categories: ['AI Apps', 'Digital Design', 'Websites'],
    tagLine: 'Offline POS App · Retail Software · Nigeria',
    summary:
      'An offline point-of-sale app for small Nigerian shops—sell, track stock, and see real daily profit on any Android phone or tablet.',
    client: 'PRIMBEAV Product',
    year: '2026',
    sector: 'Retail Software · Offline POS · Nigeria',
    services: ['Android App (React Native)', 'Brand & UI Design', 'Website', 'Licensing & Marketing'],
    coverImage: '/Afia-POS-case-study-16x9.png',
    galleryImages: [
      'https://framerusercontent.com/images/d8xmnZUFLetWH2eYaUIwjj6TpI.jpg',
      'https://framerusercontent.com/images/dEMgXdx1FDh7YTALQCLhUvEECg.jpg',
    ],
    overview: `Afia POS is a simple point-of-sale app for small businesses in Nigeria: provision stores, pharmacies, boutiques, kiosks and mini-marts. It does three things for them:

• Keeps a clear record of every sale.
• Shows the owner exactly where the business stands.
• Keeps working when there is no light or network.

It runs on any Android phone or tablet, and we designed and built all of it.`,
    challenge: `Many small business owners can't fully account for their sales. Records sit in exercise books or in their heads, so it is hard to answer simple questions. How much did I sell today? How much did I actually make? Which products are moving, and what is about to finish? Without those answers, the owner can't see the real state of the business or plan its growth.

Power makes it harder. In Nigeria, many small shops don't have electricity 24 hours a day, and network is unreliable too. Most POS software needs both, so it fails the businesses that need it most.`,
    approach: `We built Afia around accountability and visibility:

• Every sale is recorded with how the customer paid (cash, transfer or card).
• Every product stores its cost price, so profit figures are real, not guesses.
• Stock updates with every sale, and the owner gets alerts before items finish.
• Reports show daily, weekly and monthly sales, profit and best sellers in one tap.

For the power problem, we made Afia fully offline. It needs internet only once, to activate. After that it runs on a phone or tablet battery: no network, no generator, no light needed. All records stay safely on the owner's device, and an encrypted backup protects them if the phone is lost.`,
    result: `Small business owners can now account for every sale and know their real position at any time: what they sold, what they made and what needs restocking. Power cuts and bad network no longer stop them from selling or keeping records. It costs ₦15,000 once, with no monthly fees, so even the smallest shop can afford proper records.

We are already planning more for small businesses: an Afia hardware kit (coming soon) and features like staff accounts and credit sales, so Afia can grow as they grow. See it at afiapos.com.`,
  },
  {
    slug: 'relaxo',
    number: '02',
    title: 'Relaxxoo',
    categories: ['AI Apps', 'Digital Design', 'Websites'],
    tagLine: 'Wellness & Boutique Stays App · Nigeria',
    summary:
      'A verified platform connecting clients directly with ID-vetted massage therapists and boutique short-stay rooms across Lagos, Abuja, and 36 Nigerian states.',
    client: 'PRIMBEAV Product',
    year: '2026',
    sector: 'Wellness & Hospitality · Web App · Nigeria',
    services: ['Full-Stack Web App', 'UI/UX Design', 'Paystack Credits System', 'Verification & Privacy'],
    coverImage: '/relaxxo-cover.png',
    galleryImages: ['/relaxxo-app.png', '/relaxxo-mobile.png'],
    overview: `Relaxxoo is a wellness and hospitality platform built for Nigeria—live in Lagos and Abuja and covering all 36 states plus Abuja. It connects people directly with verified massage therapists and boutique short-stay rooms in under two minutes:

• 100% government ID and live selfie vetted massage therapists for home visits or private studios.
• Vetted boutique hotels and short-stay rooms with live room availability.
• Direct access with 0% commission cut taken from therapists or hotels.`,
    challenge: `Finding a trusted massage therapist or a clean, discreet short-stay room in Lagos or Abuja usually meant going through unreliable middleman agencies, dealing with unverified listings, or waiting hours for replies. Meanwhile, independent therapists and boutique hotels lost a large cut of their earnings to intermediaries.`,
    approach: `We designed and built Relaxxoo around trust, speed, and discretion:

• Human verification: every therapist submits a government ID, live selfie, and real portfolio photos reviewed manually before going live.
• Location-first discovery: pick your state, scroll neighborhoods (like Ikoyi, Yaba, Lekki, or Maitama), or tap Near Me to see who is online right now.
• Connection Credits (CC): browsing is free, and users buy non-expiring credits via Paystack to unlock direct chat and WhatsApp in seconds.
• Privacy by default: inbox messages automatically clear after 48 hours, paired with verified reviews, one-tap reporting, and Relaxxoo Massage School training for therapists.`,
    result: `A fast, mobile-first dark-mode web app running on Cloudflare Workers that brings together nine massage disciplines (Swedish, Deep Tissue, Sports Recovery, Aromatherapy, Hot Stone, Thai Stretch, Reflexology, Prenatal, and Lymphatic Drainage), live hotel availability, and Paystack-powered Connection Credits—while letting therapists and hotels keep 100% of their rates. See it live at relaxxo-app.cephaskris2023.workers.dev.`,
  },
  {
    slug: 'flowops-ai',
    number: '03',
    title: 'FlowOps AI',
    categories: ['AI Automations', 'Websites'],
    tagLine: 'AI Automation · Workflow & Lead Systems',
    summary:
      'An end-to-end AI automation system that handles client onboarding, lead follow-ups, and weekly reporting automatically.',
    client: 'FlowOps Group',
    year: '2026',
    sector: 'Operations · AI Automation · B2B',
    services: ['AI Automations', 'Workflow Architecture', 'CRM Integration', 'Web Portal'],
    coverImage: 'https://framerusercontent.com/images/dEMgXdx1FDh7YTALQCLhUvEECg.jpg',
    galleryImages: [
      'https://framerusercontent.com/images/dEMgXdx1FDh7YTALQCLhUvEECg.jpg',
      'https://framerusercontent.com/images/DHkPWe0WPdaLFapkajOKpHZElI.jpg',
    ],
    overview:
      'FlowOps Group needed to eliminate hours of manual data entry and slow response times across their sales and client service teams.',
    challenge:
      'Leads were slipping through the cracks between email, spreadsheets, and messaging apps because every follow-up depended on manual work.',
    approach:
      'We connected their tools with custom AI automations that qualify inquiries, send instant personalized responses, and log clean summaries for their team.',
    result:
      'Over 15 hours saved per week per team member and dramatically faster response times for every new client inquiry.',
  },
  {
    slug: 'pulse-ads',
    number: '04',
    title: 'Pulse Commercial',
    categories: ['Ad Videography', 'Content Creation'],
    tagLine: 'Ad Videography · Social Campaign',
    summary:
      'A high-energy commercial video ad series crafted to stop the scroll and drive measurable product sales.',
    client: 'Pulse Retail',
    year: '2025',
    sector: 'Consumer Brand · Ad Videography · Paid Social',
    services: ['Ad Videography', 'Creative Direction', 'Scripting', 'Post-Production'],
    coverImage: 'https://framerusercontent.com/images/RoOk0pMIGUepiGRzEbHRAUkOyE.jpg',
    galleryImages: [
      'https://framerusercontent.com/images/RoOk0pMIGUepiGRzEbHRAUkOyE.jpg',
      'https://framerusercontent.com/images/1Y0xHaDreQIE0Dw0sISf0dsYFAg.jpg',
    ],
    overview:
      'Pulse Retail wanted fresh, attention-grabbing video ads that could stand out in crowded social feeds and clearly showcase their products in seconds.',
    challenge:
      'Previous ad creatives were getting skipped within two seconds, driving up customer acquisition costs.',
    approach:
      'We scripted tight visual hooks, shot crisp studio and lifestyle footage, and delivered tailored vertical and widescreen cuts built for paid ad performance.',
    result:
      'Higher watch-through rates, stronger brand recall, and a noticeable lift in direct conversions across social campaigns.',
  },
  {
    slug: 'kinetik-web',
    number: '05',
    title: 'Kinetik Studio',
    categories: ['Websites', 'Digital Design'],
    tagLine: 'Website Design · Digital Identity',
    summary:
      'A bold, fast-loading website and digital design system built to turn visitors into booked clients.',
    client: 'Kinetik',
    year: '2025',
    sector: 'Services · Web Design · Brand Identity',
    services: ['Websites', 'Digital Design', 'Visual Identity', 'Copywriting'],
    coverImage: 'https://framerusercontent.com/images/nXPpvE1reQhxSvBvcIVcSupUWKw.jpg',
    galleryImages: [
      'https://framerusercontent.com/images/nXPpvE1reQhxSvBvcIVcSupUWKw.jpg',
    ],
    overview:
      'Kinetik needed a modern web presence that immediately communicated their expertise and made it effortless for prospective clients to get in touch.',
    challenge:
      'Their outdated website didn’t reflect the quality of their work and lacked a clear path from browsing to booking.',
    approach:
      'We built a sharp, high-contrast digital experience with clear service storytelling, fluid motion, and streamlined inquiry flows.',
    result:
      'A polished digital flagship that elevated client trust and doubled qualified website inquiries.',
  },
  {
    slug: 'verve-content',
    number: '06',
    title: 'Verve Social',
    categories: ['Content Creation', 'Digital Design', 'Ad Videography'],
    tagLine: 'Content Creation · Brand Storytelling',
    summary:
      'A cohesive monthly content and short-form video engine built to keep a growing brand consistent and engaging.',
    client: 'Verve Co.',
    year: '2025',
    sector: 'Lifestyle · Content Creation · Digital',
    services: ['Content Creation', 'Ad Videography', 'Social Design', 'Creative Direction'],
    coverImage: 'https://framerusercontent.com/images/P1EmPWxGPl8AOTF2NYotN63f0Z4.jpg',
    galleryImages: [
      'https://framerusercontent.com/images/P1EmPWxGPl8AOTF2NYotN63f0Z4.jpg',
    ],
    overview:
      'Verve Co. wanted a reliable creative partner to plan, design, and shoot consistent visual content that felt unmistakably theirs.',
    challenge:
      'Inconsistent posting and mismatched visuals made it difficult to build recognition across social channels.',
    approach:
      'We built a repeatable content system combining clean design templates, short-form video shoots, and AI-assisted content planning.',
    result:
      'A recognizable, cohesive feed that grew organic engagement and gave the brand a steady pipeline of ad-ready visuals.',
  },
];
