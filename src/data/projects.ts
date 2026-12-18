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
  liveUrl?: string;
  liveLabel?: string;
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
    liveUrl: 'https://afiapos.com',
    liveLabel: 'Visit Live App ↗',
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
    liveUrl: 'https://relaxxo-app.cephaskris2023.workers.dev/',
    liveLabel: 'Open Live App ↗',
  },
  {
    slug: 'townaija',
    number: '03',
    title: 'Townaija',
    categories: ['AI Apps', 'Websites', 'Digital Design'],
    tagLine: 'On-Demand Towing App & Website · Nigeria',
    summary:
      'Stuck on the road? Name your price and get towed—connecting stranded drivers in Abuja and Lagos with verified tow operators in real time.',
    client: 'PRIMBEAV Product',
    year: '2026',
    sector: 'Mobility & Roadside Assistance · Android & Web · Nigeria',
    services: ['Android App', 'Web Platform', 'UI/UX Design', 'Fleet Matching & Safety'],
    coverImage: '/townaija-cover.png',
    galleryImages: ['/townaija-cover.png', '/townaija-mobile.png'],
    overview: `Townaija is an on-demand roadside towing platform and Android app built for Nigerian drivers—live in Abuja with Lagos rolling out next. It replaces roadside stress and guesswork with a transparent, direct marketplace:

• Drop a pin where your vehicle is stranded and name your price using an honest distance-based guide.
• Nearby verified tow operators accept or counter in real time (~2 minute response).
• Track the truck live on the map, verify with a 4-digit start code, and pay directly upon delivery.`,
    challenge: `When a car breaks down on a Nigerian highway, drivers are left calling random phone numbers, facing inflated roadside quotes, and waiting hours without knowing if the right truck (wheel-lift vs flatbed) is actually on the way.`,
    approach: `We designed and built both the Townaija Android app and web experience around speed, fairness, and safety:

• Name-your-price bidding: drivers enter their vehicle location, drop-off, and offer with a transparent Naira guide range.
• Precision fleet matching: vehicles with locked steering or AWD/4WD are strictly matched with certified flatbed carriers.
• 4-digit start code & live tracking: drivers watch their assigned operator arrive in real time and only share the start code once they confirm the truck plate and loading.
• Direct pay-on-delivery via cash or bank transfer with zero hidden middleman fees.`,
    result: `A sharp, high-contrast web presence and Android app (v1.3.0, with iOS coming soon) hosted on Cloudflare Workers—giving Abuja drivers fast, transparent roadside towing and giving verified tow operators steady, direct jobs. See it live at tow-naija.cephaskris2023.workers.dev.`,
    liveUrl: 'https://tow-naija.cephaskris2023.workers.dev/',
    liveLabel: 'Visit Live Website & App ↗',
  },
  {
    slug: 'jbeauty-studio',
    number: '04',
    title: 'J Beauty Studio',
    categories: ['Websites', 'AI Automations', 'Digital Design'],
    tagLine: 'Luxury Salon Website & AI Voice Receptionist · Lagos',
    summary:
      'A 24/7 luxury beauty studio website in Lekki Phase I featuring an AI voice receptionist that lets clients check availability and book sessions by voice.',
    client: 'J Beauty Studio',
    year: '2026',
    sector: 'Beauty & Luxury Services · Website & AI Voice · Lagos',
    services: ['Website Design & Build', 'AI Voice Receptionist', 'Booking Flow', 'Digital Design'],
    coverImage: '/jbeauty-cover.png',
    galleryImages: ['/jbeauty-cover.png', '/jbeauty-mobile.png'],
    overview: `J Beauty Studio is a 24/7 luxury beauty sanctuary in Lekki Phase I, Lagos—serving over 500 happy clients across hair braiding, lash extensions, nails, and makeup. We designed and built their flagship website paired with a live AI Voice Receptionist:

• Instant Voice Booking: clients skip typing and speak directly to the 24/7 AI receptionist to check availability and book sessions.
• Curated Service Menu & Price Lists: clear Naira pricing and duration estimates for Hair Braiding, Lash Extensions, Nails, Makeup, and more.
• Mobile-first dark & gold visual identity crafted to reflect international luxury.`,
    challenge: `Operating 24 hours a day, 7 days a week meant client inquiries arrived at all hours—including late at night when reception staff were busy with in-salon guests. J Beauty Studio needed a website that matched its luxury salon experience while answering questions and booking appointments automatically around the clock.`,
    approach: `We combined editorial web design with practical AI automation:

• Built a sleek black-and-gold responsive website showcasing the salon’s interior, policies, gallery, testimonials, and interactive service menus.
• Integrated a 24/7 AI Voice Booking assistant right in the hero section so visitors can start a free voice call and book on their own schedule.
• Structured every service card with transparent duration, style options, favorites, and expandable price lists so clients arrive informed and confident.`,
    result: `A polished, always-on digital flagship at jbeautystudio.com.ng that elevates J Beauty Studio’s brand in Lekki Phase I and turns website visitors into booked 24/7 appointments—whether they prefer browsing the menu or speaking directly to the AI receptionist.`,
    liveUrl: 'https://jbeautystudio.com.ng/',
    liveLabel: 'Visit Live Website ↗',
  },
  {
    slug: 'fruitful-field-hospital',
    number: '05',
    title: 'Fruitful-Field Hospital',
    categories: ['Websites', 'Digital Design'],
    tagLine: 'Healthcare & Maternity Website · Lagos',
    summary:
      'A calm, modern digital platform for a full-spectrum Lagos hospital—showcasing maternity specialty care, 24/7 emergency departments, Jove’s Academy registration, and instant WhatsApp booking.',
    client: 'Fruitful-Field Hospital',
    year: '2026',
    sector: 'Healthcare & Maternity · Web Design · Lagos',
    services: ['Website Design & Build', 'Digital Design', 'WhatsApp Booking Flow', 'Content Architecture'],
    coverImage: '/fruitful-cover.png',
    galleryImages: ['/fruitful-cover.png', '/fruitful-mobile.png'],
    overview: `Fruitful-Field Hospital is a modern healthcare and maternity center in Lagos delivering full-spectrum clinical care—from Obstetrics & Gynecology and Medical/Surgical services to 24/7 Emergency Cases, Optometry, Physiotherapy, Dentistry, and Oncology. We designed and built a serene, patient-first web platform that makes care effortless to access:

• Clear clinical navigation across Our Approach, Services, Our Team, and Jove’s Academy registration.
• Direct WhatsApp appointment and pricing inquiries right from every department card.
• Warm, editorial teal-and-white visual language built to communicate clinical confidence and comfort.`,
    challenge: `Patients and expectant mothers searching for medical care online often encounter cluttered, outdated hospital websites that make it hard to see available specialties or book an appointment quickly. Fruitful-Field Hospital needed a clean, trustworthy site that reflected its high clinical standards and connected patients directly to the care team.`,
    approach: `We designed the experience around clarity, warmth, and immediate action:

• Structured the hero around patient peace of mind (*“Providing the care you deserve”*), highlighting the hospital’s maternity specialty and Jove’s Academy.
• Organized every department—Obstetrics & Gynecology, Medical/Surgical, 24/7 Emergency, Optometry, Physiotherapy, Dentistry, and Oncology—into scannable cards with instant WhatsApp inquiry buttons.
• Ensured responsive, fast-loading mobile layouts so families can reach the hospital from any device in seconds.`,
    result: `A calm, authoritative digital flagship at fruitfulfieldhospital.com.ng/hospital that builds immediate trust with patients and streamlines appointment bookings and Jove’s Academy registrations across desktop and mobile.`,
    liveUrl: 'https://fruitfulfieldhospital.com.ng/hospital',
    liveLabel: 'Visit Live Website ↗',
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
