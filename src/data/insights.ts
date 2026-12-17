export interface InsightArticle {
  slug: string;
  number: string;
  title: string;
  category: string;
  readTime: string;
  date: string;
  excerpt: string;
  coverImage: string;
  featured?: boolean;
  intro: string;
  sections: { heading: string; body: string }[];
  takeaway: string;
}

export const INSIGHTS: InsightArticle[] = [
  {
    slug: 'how-ai-automations-solve-everyday-business-problems',
    number: '00',
    title: 'How AI Automations Solve Everyday Business Problems',
    category: 'AI Automations',
    readTime: '6 min read',
    date: 'July 04, 2026',
    excerpt:
      'Practical ways modern businesses are using AI workflows to save hours, reduce errors, and grow without burning out their teams.',
    coverImage: 'https://framerusercontent.com/images/3X5KD8aZX0LqMALehhUzqTwtno8.jpg',
    featured: true,
    intro:
      'AI does not have to be complicated to be valuable. The biggest wins come from automating the repetitive tasks that quietly drain your team’s time every single day.',
    sections: [
      {
        heading: 'Start with real bottlenecks',
        body: 'Before picking any tool, look at where your team loses time—lead follow-ups, invoicing, customer replies, or manual reporting. That is where AI delivers immediate return.',
      },
      {
        heading: 'Connect the tools you already use',
        body: 'Great automations work behind the scenes across your website, CRM, and messaging apps so your team does not have to learn an entirely new workflow.',
      },
      {
        heading: 'Keep humans in charge of relationships',
        body: 'Automation handles the repetitive busywork so your people can spend more time serving customers and making smart decisions.',
      },
    ],
    takeaway: 'The best AI automation feels invisible—it simply gives you your time back.',
  },
  {
    slug: 'building-ai-powered-apps-people-actually-use',
    number: '01',
    title: 'Building AI-Powered Apps People Actually Use',
    category: 'AI Apps',
    readTime: '5 min read',
    date: 'June 29, 2026',
    excerpt:
      'Lessons from building products like AfiaPOS and Relaxo—why simplicity always beats hype.',
    coverImage: 'https://framerusercontent.com/images/DHkPWe0WPdaLFapkajOKpHZElI.jpg',
    intro:
      'Users do not open an app because it uses AI—they open it because it makes their life or business noticeably easier. Technology should serve the experience, never complicate it.',
    sections: [
      {
        heading: 'Solve one clear problem well',
        body: 'Whether it is tracking store sales in AfiaPOS or helping someone unwind in Relaxo, focus and clarity make an app indispensable.',
      },
      {
        heading: 'Design for everyday clarity',
        body: 'Clean layouts, fast load times, and intuitive controls ensure anyone can pick up the app and get value in seconds.',
      },
    ],
    takeaway: 'Useful apps win through clarity, speed, and genuine everyday benefit.',
  },
  {
    slug: 'what-makes-ad-videography-actually-convert',
    number: '02',
    title: 'What Makes Ad Videography Actually Convert?',
    category: 'Videography',
    readTime: '6 min read',
    date: 'June 24, 2026',
    excerpt:
      'Why great lighting is only half the story—and how strong hooks and clear pacing turn viewers into buyers.',
    coverImage: 'https://framerusercontent.com/images/QmizIZc8uvoItm716YlsAbWADdI.jpg',
    intro:
      'In a fast-moving social feed, you have less than three seconds to earn attention. Effective ad videography blends sharp production quality with clear, persuasive storytelling.',
    sections: [
      {
        heading: 'Win the first three seconds',
        body: 'Lead with movement, contrast, or a relatable problem so viewers immediately know why they should keep watching.',
      },
      {
        heading: 'Show the benefit, not just the product',
        body: 'People buy outcomes. Demonstrate how your product or service improves their day in clear, visual moments.',
      },
    ],
    takeaway: 'Great ad video grabs attention fast and makes the next step obvious.',
  },
  {
    slug: 'why-your-website-is-your-best-salesperson',
    number: '03',
    title: 'Why Your Website Is Your Hardest-Working Salesperson',
    category: 'Websites',
    readTime: '5 min read',
    date: 'June 21, 2026',
    excerpt:
      'How modern design, clear copy, and smart automation turn a website into a 24/7 growth engine.',
    coverImage: 'https://framerusercontent.com/images/Doyq9tgguYovAR7Tu7DsZjKEqQ.jpg',
    intro:
      'Before a client ever messages you, they check your website. In seconds, your design and messaging tell them whether they can trust you with their business.',
    sections: [
      {
        heading: 'Clarity builds instant confidence',
        body: 'Visitors should understand what you do, who you help, and how to work with you within five seconds of landing on your homepage.',
      },
      {
        heading: 'Connect your site to smart follow-up',
        body: 'Pairing a strong website with automated inquiry routing ensures no potential client waits days for a reply.',
      },
    ],
    takeaway: 'A great website explains your value clearly and works for you around the clock.',
  },
  {
    slug: 'content-creation-that-builds-real-trust',
    number: '04',
    title: 'Content Creation That Builds Real Trust',
    category: 'Content',
    readTime: '5 min read',
    date: 'June 19, 2026',
    excerpt:
      'How consistent visuals and clear brand storytelling help businesses stand out without chasing every trend.',
    coverImage: 'https://framerusercontent.com/images/dEMgXdx1FDh7YTALQCLhUvEECg.jpg',
    intro:
      'Posting just to stay active rarely moves the needle. The brands that grow are the ones whose content feels intentional, helpful, and visually unmistakable.',
    sections: [
      {
        heading: 'Consistency beats randomness',
        body: 'When your typography, tone, and visuals stay cohesive across every post, people start recognizing your brand before they even read your name.',
      },
      {
        heading: 'Create with a clear purpose',
        body: 'Every piece of content should either educate, inspire, or guide your audience closer to working with you.',
      },
    ],
    takeaway: 'Consistent, purposeful content turns casual viewers into loyal clients.',
  },
  {
    slug: 'combining-human-creativity-with-ai-speed',
    number: '05',
    title: 'Combining Human Creativity With AI Speed',
    category: 'Creative',
    readTime: '6 min read',
    date: 'June 18, 2026',
    excerpt:
      'Why the future belongs to creative agencies that pair human taste and strategy with intelligent AI execution.',
    coverImage: 'https://framerusercontent.com/images/h6HmBpbtoBWUl587hiIXiWiYuI.jpg',
    intro:
      'AI on its own produces generic results. Human creativity on its own can be slow to scale. When you combine both, businesses get sharper ideas delivered in a fraction of the time.',
    sections: [
      {
        heading: 'Taste still makes the difference',
        body: 'Tools can generate options, but human creative direction decides what actually resonates with real people.',
      },
    ],
    takeaway: 'AI accelerates the build; human creativity makes it memorable.',
  },
  {
    slug: 'what-makes-a-digital-brand-feel-premium',
    number: '06',
    title: 'What Makes a Digital Brand Feel Premium?',
    category: 'Digital Design',
    readTime: '5 min read',
    date: 'June 18, 2026',
    excerpt:
      'Restraint, pace, and attention to the small details most people feel before they consciously notice.',
    coverImage: 'https://framerusercontent.com/images/SGYauSUXV1OWeoDu293YwSICOfc.jpg',
    intro:
      'Premium is hard to define and easy to feel. It usually comes down to restraint, pace, and attention to things most people never consciously notice.',
    sections: [
      {
        heading: 'Space is a signal',
        body: 'Generous spacing tells people you are confident in what you offer. It gives your message room to breathe.',
      },
      {
        heading: 'Typography carries the tone',
        body: 'A well-set headline does more than any gimmick. Size, weight, and rhythm set the mood of the whole experience.',
      },
      {
        heading: 'Speed is part of the design',
        body: 'A beautiful page or app that loads slowly does not feel premium. Performance is a design decision.',
      },
      {
        heading: 'Sweat the transitions',
        body: 'How things appear, move, and respond is where craft shows. Smooth, considered motion makes an interface feel effortless.',
      },
    ],
    takeaway: 'Quality is felt before it is seen.',
  },
];
