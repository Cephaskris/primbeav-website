export interface ServiceDiscipline {
  number: string;
  title: string;
  subtitle: string;
  homeDescription: string;
  homeTags: string;
  capabilities: string[];
  image: string;
}

export const SERVICES: ServiceDiscipline[] = [
  {
    number: '01',
    title: 'AI Automations',
    subtitle: 'Turn repetitive business bottlenecks into smart, automated workflows.',
    homeDescription:
      'We build custom AI automations and intelligent agents that streamline operations, handle routine tasks, and save your team hours every week.',
    homeTags: 'Workflow Automation · AI Agents · Integrations',
    capabilities: [
      'Custom AI Workflows',
      'Business Process Automation',
      'AI Customer Support Agents',
      'CRM & Tool Integrations',
      'Operational Efficiency Audits',
    ],
    image: 'https://framerusercontent.com/images/1Y0xHaDreQIE0Dw0sISf0dsYFAg.jpg',
  },
  {
    number: '02',
    title: 'AI-Powered Apps',
    subtitle: 'Practical, intelligent applications built to solve real-world problems.',
    homeDescription:
      'From retail tools like AfiaPOS to everyday lifestyle apps like Relaxo, we use AI to design and build reliable apps that genuinely benefit users and businesses.',
    homeTags: 'Web & Mobile Apps · AI Products · AfiaPOS & Relaxo',
    capabilities: [
      'AI Application Development',
      'Product Strategy & Scoping',
      'Web & Mobile Interfaces',
      'Smart Analytics & Dashboards',
      'Ongoing Scaling & Support',
    ],
    image: 'https://framerusercontent.com/images/IB19ZTW9QiSJ0dyE3lYjTIUcAg.jpg',
  },
  {
    number: '03',
    title: 'Websites & Digital Design',
    subtitle: 'Modern websites and visual systems designed to build instant trust.',
    homeDescription:
      'We combine AI-assisted speed with thoughtful human craft to create fast, responsive websites, brand identities, and digital designs that convert.',
    homeTags: 'Websites · UI/UX Design · Visual Identity',
    capabilities: [
      'Custom Business Websites',
      'UI/UX & Product Design',
      'Brand & Visual Identity',
      'Landing Pages & Funnels',
      'Interactive Design Systems',
    ],
    image: 'https://framerusercontent.com/images/DHkPWe0WPdaLFapkajOKpHZElI.jpg',
  },
  {
    number: '04',
    title: 'Content Creation',
    subtitle: 'Clear, engaging content that keeps your brand visible and memorable.',
    homeDescription:
      'We craft scroll-stopping social visuals, campaign concepts, and digital storytelling tailored to communicate your value clearly to your audience.',
    homeTags: 'Social Content · Brand Storytelling · Campaigns',
    capabilities: [
      'Social Media Content Systems',
      'Creative Campaign Concepts',
      'Brand Visuals & Graphics',
      'Copywriting & Messaging',
      'Launch Assets',
    ],
    image: 'https://framerusercontent.com/images/QmizIZc8uvoItm716YlsAbWADdI.jpg',
  },
  {
    number: '05',
    title: 'Ad Videography',
    subtitle: 'High-impact video ads produced to capture attention and drive sales.',
    homeDescription:
      'From concept and scripting to shooting and editing, we produce sharp, high-converting ad videos designed to perform across social and digital channels.',
    homeTags: 'Commercial Ads · Short-Form Video · Post-Production',
    capabilities: [
      'Ad Concept & Scripting',
      'Commercial Videography',
      'Short-Form Social Ads',
      'Product Showcase Videos',
      'Editing, Motion & Color',
    ],
    image: 'https://framerusercontent.com/images/hEH9ye9A9IMExTCK6ZuCBVRe8g.jpg',
  },
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Discover',
    description:
      'We listen closely to understand your business, your audience, and the exact problems slowing you down.',
  },
  {
    number: '02',
    title: 'Strategize',
    description:
      'We map out the smartest creative and AI-driven solution—whether it is an automation, an app, a website, or an ad campaign.',
  },
  {
    number: '03',
    title: 'Design & Create',
    description:
      'We craft clean interfaces, compelling brand visuals, and high-impact video content tailored to your goals.',
  },
  {
    number: '04',
    title: 'Build & Automate',
    description:
      'We bring everything to life using modern development and AI tools built for speed, reliability, and everyday use.',
  },
  {
    number: '05',
    title: 'Launch & Scale',
    description:
      'We test every detail, launch with confidence, and help you refine and grow as your business evolves.',
  },
];

export const TESTIMONIALS = [
  {
    quote:
      '“PRIMBEAV Services automated our daily client workflows and rebuilt our website from the ground up. Everything runs faster and our inquiries jumped almost immediately.”',
    author: 'Chidi Okafor',
    role: 'Operations Lead, AfiaPOS Partner',
    avatar: 'https://framerusercontent.com/images/wwkZXw0K8edJel8Saprklpr16zE.jpg',
  },
  {
    quote:
      '“Their ad videography and content creation completely changed how people see our brand online. Clean visuals, clear messaging, and real results.”',
    author: 'Amara Mensah',
    role: 'Founder, Pulse Retail',
    avatar: 'https://framerusercontent.com/images/JVWNmGiTgC8i0BQP84Vlk1gLhXA.jpg',
  },
  {
    quote:
      '“What sets PRIMBEAV apart is how clearly they think. They take complex AI tools and turn them into simple, practical products that anyone on our team can use.”',
    author: 'David Adeyemi',
    role: 'Director, FlowOps Group',
    avatar: 'https://framerusercontent.com/images/vZsy82t5CD1YmUOtDjeMUFERcM.jpg',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Alex Morgan',
    role: 'Creative & AI Director',
    image: 'https://framerusercontent.com/images/JudPkJ9NjEf789VbgLOcKbMPS8.jpg',
  },
  {
    name: 'Sofia Bennett',
    role: 'AI Solutions Strategist',
    image: 'https://framerusercontent.com/images/sbUwgQtI6OKYTzeHXhoYjkiMC6M.jpg',
  },
  {
    name: 'Ethan Cole',
    role: 'Lead Videographer',
    image: 'https://framerusercontent.com/images/mjV2fbAFHHFVI14qZb6UWZV6Bo.jpg',
  },
  {
    name: 'Maya Wilson',
    role: 'Digital & Product Designer',
    image: 'https://framerusercontent.com/images/qmyWeri75eSqsgGyqBFjsw5PXOU.jpg',
  },
  {
    name: 'Noah Carter',
    role: 'App & Automation Engineer',
    image: 'https://framerusercontent.com/images/3pekgA6k4VDTShO1rwoWWkcL8s4.jpg',
  },
];

export const CLIENTS = [
  'AFIAPOS',
  'RELAXXOO',
  'TOWNAIJA',
  'J BEAUTY',
  'FRUITFUL-FIELD',
  'VERVE',
  'NEXA',
  'SOLIS',
];
