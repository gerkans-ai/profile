import type { Skill, Experience, Project, NavItem, StatItem } from '@/types'

export const PROFILE_IMAGE = '/gerardus-kanters.png'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/gerard-kanters/'
export const EMAIL = 'gerarduskanters@gmail.com'

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#skills' },
  { label: 'Experience', href: '#experience' },
  { label: 'Impact', href: '#projects' },
  { label: 'Toolkit', href: '#techstack' },
  { label: 'Contact', href: '#contact' },
]

export const STATS: StatItem[] = [
  { value: '+70%', label: 'Instagram Followers / 6 Months' },
  { value: '+66%', label: 'TikTok Followers / 6 Months' },
  { value: '+59%', label: 'YoY Growth at Binawan' },
  { value: '40+', label: 'Content Pieces / 4 Brands' },
]

// Self-assessed portfolio proficiency based on demonstrated work, not certification scores.
export const SKILLS: Skill[] = [
  { name: 'Social Media Strategy', level: 88, category: 'Strategy', proficiencyLabel: 'Portfolio proficiency' },
  { name: 'Content Strategy', level: 86, category: 'Strategy', proficiencyLabel: 'Portfolio proficiency' },
  { name: 'Audience Research', level: 82, category: 'Strategy', proficiencyLabel: 'Portfolio proficiency' },

  { name: 'Content Planning', level: 90, category: 'Content', proficiencyLabel: 'Portfolio proficiency' },
  { name: 'Copywriting', level: 88, category: 'Content', proficiencyLabel: 'Portfolio proficiency' },
  { name: 'Content Production', level: 87, category: 'Content', proficiencyLabel: 'Portfolio proficiency' },
  { name: 'Video Editing', level: 82, category: 'Content', proficiencyLabel: 'Portfolio proficiency' },

  { name: 'Campaign Analytics', level: 84, category: 'Analytics', proficiencyLabel: 'Portfolio proficiency' },
  { name: 'Performance Reporting', level: 82, category: 'Analytics', proficiencyLabel: 'Portfolio proficiency' },
  { name: 'Marketing Research', level: 80, category: 'Analytics', proficiencyLabel: 'Portfolio proficiency' },

  { name: 'Organic Growth', level: 88, category: 'Campaigns', proficiencyLabel: 'Portfolio proficiency' },
  { name: 'Campaign Execution', level: 85, category: 'Campaigns', proficiencyLabel: 'Portfolio proficiency' },
  { name: 'Digital Advertising', level: 78, category: 'Campaigns', proficiencyLabel: 'Portfolio proficiency' },

  { name: 'Brand Communication', level: 88, category: 'Collaboration', proficiencyLabel: 'Portfolio proficiency' },
  {
    name: 'Cross-functional Collaboration',
    level: 86,
    category: 'Collaboration',
    proficiencyLabel: 'Portfolio proficiency',
  },
  { name: 'Project Management', level: 82, category: 'Collaboration', proficiencyLabel: 'Portfolio proficiency' },
]

export const EXPERIENCES: Experience[] = [
  {
    id: 'exp-1',
    company: 'Binawan Inti Utama',
    position: 'Marketing Communications',
    duration: 'May 2025 – Jan 2026',
    startDate: '2025-05',
    endDate: '2026-01',
    description:
      'Developed social media and digital advertising strategies for LPK Binawan and Binawan Technic, produced marketing materials, supported offline events and partner programs, managed the Journey to Japan community, and tracked marketing performance. LinkedIn reports +70% Instagram followers, +66% TikTok followers, and up to +59% YoY growth.',
    technologies: [
      'Social Media Strategy',
      'Digital Advertising',
      'Community Management',
      'Event Marketing',
      'Performance Reporting',
    ],
  },
  {
    id: 'exp-2',
    company: 'Ximply',
    position: 'Social Media Designer · Freelance',
    duration: 'Jul 2025 – Sep 2025',
    startDate: '2025-07',
    endDate: '2025-09',
    description:
      'Delivered remote social media design support during a three-month freelance engagement in Jakarta.',
    technologies: ['Social Media Design', 'Visual Content', 'Remote Collaboration'],
  },
  {
    id: 'exp-3',
    company: 'Digimarly',
    position: 'Social Media Content Creator · Internship',
    duration: 'Apr 2024 – Sep 2024',
    startDate: '2024-04',
    endDate: '2024-09',
    description:
      'Handled content writing, production, and editing with the creative team for four brands across different industries, producing 40+ Instagram and TikTok content pieces in six months.',
    technologies: ['Multi-brand Content', 'Content Writing', 'Content Production', 'Video Editing', 'Brand Communication'],
  },
  {
    id: 'exp-4',
    company: 'PT Erajaya Swasembada Tbk',
    position: 'Digital Marketing · Project Based Internship',
    duration: 'Apr 2024 – May 2024',
    startDate: '2024-04',
    endDate: '2024-05',
    description:
      'Planned channel timelines and content formats, analyzed target markets for an Erafone product case study, and developed a one-month product campaign plan.',
    technologies: ['Digital Marketing', 'Content Planning', 'Target Market Analysis', 'Campaign Planning'],
  },
  {
    id: 'exp-5',
    company: 'HiColleagues',
    position: 'Social Media Specialist · Internship',
    duration: 'Aug 2023 – Dec 2023',
    startDate: '2023-08',
    endDate: '2023-12',
    description:
      'Executed end-to-end daily content work—from research and planning through shooting, editing, copywriting, and insight reporting. LinkedIn reports 1,500+ organic followers and a 120,000-like increase over five months.',
    technologies: ['Social Media Strategy', 'Content Production', 'Copywriting', 'Organic Growth', 'Marketing Research'],
  },
  {
    id: 'exp-6',
    company: 'Korea International Cooperation Agency (KOICA)',
    position: 'Humanitarian Ambassador',
    duration: 'Feb 2022 – Aug 2023',
    startDate: '2022-02',
    endDate: '2023-08',
    description:
      'Worked across a six-person team in a multi-campus humanitarian program, developing public-health education initiatives and community assistance for Cibeureum village in Bandung.',
    technologies: ['Project Management', 'Team Coordination', 'Public Education', 'Community Programs'],
  },
  {
    id: 'exp-7',
    company: 'PT Saptaloka Digital Indonesia',
    position: 'Digital Marketing Specialist · Internship',
    duration: 'Mar 2023 – May 2023',
    startDate: '2023-03',
    endDate: '2023-05',
    description:
      'Created and presented a company profile using PowerPoint Morph, while handling TikTok editing and marketing content for the company.',
    technologies: ['Digital Marketing', 'TikTok', 'Video Editing', 'PowerPoint', 'Presentation'],
  },
  {
    id: 'exp-8',
    company: 'HIMMA FEB Universitas Pasundan',
    position: 'Student Organization Staff · Seasonal',
    duration: 'Jul 2021 – May 2023',
    startDate: '2021-07',
    endDate: '2023-05',
    description:
      'Contributed across student-interest, sports, design/publication, and event roles, supporting communication, team coordination, and campus programs.',
    technologies: ['Communication', 'Team Coordination', 'Publications', 'Event Support'],
  },
]

export const FEATURED_PROJECTS: Project[] = [
  {
    id: 'proj-1',
    name: 'Binawan Social Growth',
    description:
      'A social media growth case study recording +70% Instagram growth, +66% TikTok growth, and +59% year-over-year growth.',
    longDescription:
      'Combined channel strategy, content planning, production coordination, publishing, and performance review across Instagram and TikTok.',
    technologies: ['Social Media Strategy', 'Instagram', 'TikTok', 'Content Planning', 'Campaign Analytics'],
    featured: true,
  },
  {
    id: 'proj-2',
    name: 'HiColleagues Organic Community Growth',
    description:
      'An organic social media initiative that added 1.5K followers and generated 120K likes through consistent, audience-led content.',
    longDescription:
      'Focused on an organic publishing rhythm, community management, platform-native formats, and performance-led content iteration.',
    technologies: ['Organic Growth', 'Community Management', 'Content Planning', 'Instagram', 'TikTok'],
    featured: true,
  },
  {
    id: 'proj-3',
    name: 'Digimarly Multi-Brand Content',
    description:
      'Produced 40+ content pieces for four brands over six months while maintaining distinct brand voices and campaign needs.',
    longDescription:
      'Managed ideation, copywriting, visual coordination, and production across multiple brand contexts and content formats.',
    technologies: ['Multi-brand Content', 'Content Writing', 'Content Production', 'Video Editing', 'Brand Communication'],
    featured: true,
  },
  {
    id: 'proj-4',
    name: 'Web3WeekAsia 2024 Crew Contribution',
    description:
      'Contributed as a freelance crew member at Web3WeekAsia 2024 in Jakarta and collaborated with the onsite event team.',
    longDescription:
      'Gerardus described the experience in a featured LinkedIn post as an opportunity to lead his team, learn from Web3 professionals, and help deliver the event.',
    technologies: ['Event Delivery', 'Team Leadership', 'Collaboration', 'Web3'],
    featured: true,
  },
]

export const TECH_MARQUEE = [
  { name: 'Social Media Strategy', color: '#7C3AED' },
  { name: 'Content Planning', color: '#2563EB' },
  { name: 'Copywriting', color: '#0EA5E9' },
  { name: 'Content Production', color: '#06B6D4' },
  { name: 'Video Editing', color: '#14B8A6' },
  { name: 'Community Management', color: '#10B981' },
  { name: 'Digital Advertising', color: '#84CC16' },
  { name: 'Campaign Analytics', color: '#EAB308' },
  { name: 'Marketing Research', color: '#F59E0B' },
  { name: 'Brand Communication', color: '#F97316' },
  { name: 'Instagram', color: '#E1306C' },
  { name: 'TikTok', color: '#25F4EE' },
  { name: 'PowerPoint', color: '#D24726' },
  { name: 'Event Marketing', color: '#A855F7' },
  { name: 'Partner Collaboration', color: '#22C55E' },
  { name: 'Lead Analysis', color: '#F43F5E' },
  { name: 'Team Coordination', color: '#14B8A6' },
  { name: 'Project Management', color: '#EC4899' },
]
