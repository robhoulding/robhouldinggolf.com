/**
 * Central editable content for RobHouldingGolf.com.
 * Update awards, dates, links, and bio claims here — not in page components.
 */

export const site = {
  name: 'Rob Houlding',
  brand: 'Rob Houlding Golf',
  url: 'https://robhouldinggolf.com',
  email: 'ROB@ROBHOULDINGGOLF.COM',
  phone: '778-241-3672',
  locale: 'en_CA',
  social: {
    facebook: 'https://www.facebook.com/robhouldinggolf',
    instagram: 'https://www.instagram.com/robhoulding.golf/',
  },
} as const;

export const seoDefaults = {
  title: 'Rob Houlding | Golf Coach, Founder of GolfCoachOS',
  description:
    'Rob Houlding is an internationally recognized long-term player-development coach, founder of GolfCoachOS and creator of the Coaching in Context philosophy.',
  ogImage: '/images/og-default.svg',
} as const;

/** Verifiable career facts — edit carefully and keep modest. */
export const facts = {
  decadesInDevelopment: 'more than four decades',
  pgaClass: 'PGA of Canada Class “A” professional',
  nationalTeacherOfTheYear: 'PGA of Canada National Teacher of the Year',
  nationalTeacherOfTheYearYear: '2013',
  golfDigest: 'Golf Digest World Top 75 International Teacher',
  golfDigestYear: '2022',
  playersMentioned: [
    {
      name: 'Nick Taylor',
      note: 'Long-term coaching relationship through junior development to professional golf',
    },
    {
      name: 'Adam Svensson',
      note: 'Long-term coaching relationship through junior development to professional golf',
    },
  ],
} as const;

/** Credibility strip — keep claims centralized and easy to verify. */
export const credibility = [
  {
    label: 'PGA of Canada National Teacher of the Year',
    detail: '2013',
  },
  {
    label: 'Golf Digest World Top 75 International Teacher',
    detail: '2022',
  },
  {
    label: 'More than four decades',
    detail: 'in competitive player development',
  },
  {
    label: '12 National Champions · 24 Team Canada members',
    detail: 'Long-term coach and mentor',
  },
  {
    label: '3 PGA Tour players · World No. 1 amateur · 5 Junior World winners · 2 NCAA Players of the Year',
    detail: 'Players developed',
  },
  {
    label: 'Founder of GolfCoachOS.com',
    detail: 'Connected coaching ecosystem',
  },
] as const;

export const nav = [
  { label: 'Home', href: '/' },
  { label: 'My Story', href: '/my-story' },
  { label: 'Coaching in Context', href: '/coaching-in-context' },
  { label: 'GolfCoachOS', href: '/golfcoachos' },
  { label: 'Insights', href: '/insights' },
  { label: 'Speaking', href: '/speaking' },
  { label: 'Contact', href: '/contact' },
] as const;

export const ecosystem = {
  foundational: {
    id: 'golfcoachos',
    name: 'GolfCoachOS',
    blurb:
      'For serious golf coaches who want to understand the complete player and make better-informed decisions.',
    href: 'https://www.golfcoachos.com',
    cta: 'Visit GolfCoachOS',
    status: 'live' as const,
  },
  products: [
    {
      id: 'academy',
      name: 'GolfAcademyOS',
      blurb:
        'For academies that need connected player development, coach coordination and business intelligence.',
      href: 'https://www.golfacademyos.com',
      cta: 'Explore AcademyOS',
      status: 'live' as const,
    },
    {
      id: 'junior',
      name: 'JuniorGolfOS',
      blurb:
        'For committed families seeking clearer development planning, communication and support.',
      href: 'https://www.juniorgolfos.com',
      cta: 'Learn More',
      status: 'live' as const,
    },
    {
      id: 'college',
      name: 'CollegeGolfOS',
      blurb:
        'For college coaches, teams and prospective student-athletes who need recruiting and development in context.',
      href: 'https://www.collegegolfos.com',
      cta: 'Learn More',
      status: 'live' as const,
    },
    {
      id: 'varsity',
      name: 'VarsityGolfOS',
      blurb:
        'For high-school golf programs that need better structure, coach education and team-development support.',
      href: 'https://www.varsitygolfos.com',
      cta: 'Learn More',
      status: 'live' as const,
    },
  ],
  coachingInContext: {
    name: 'Coaching in Context™',
    href: 'https://www.coachingincontext.com',
    internalHref: '/coaching-in-context',
  },
} as const;

export const speakingTopics = [
  'Coaching in Context',
  'Judgment Before Technology',
  'Structuring Long-Term Junior Development',
  'AI and the Future of Golf Coaching',
  'Building a Player-Development System',
  'Helping Coaches Build Better Businesses',
] as const;

export const contactReasons = [
  { value: 'speaking', label: 'Speaking invitation' },
  { value: 'education', label: 'Coaching education' },
  { value: 'golfcoachos', label: 'GolfCoachOS' },
  { value: 'academy', label: 'Academy partnership' },
  { value: 'industry', label: 'Industry collaboration' },
  { value: 'media', label: 'Media' },
  { value: 'other', label: 'Other' },
] as const;

export const audiences = [
  {
    title: 'Coaches',
    blurb: 'Build a clearer coaching process, stronger player relationships and a more valuable business.',
    href: 'https://www.golfcoachos.com',
  },
  {
    title: 'Academy Leaders',
    blurb: 'Connect coaches, players, communication, development and business operations.',
    href: 'https://www.golfacademyos.com',
  },
  {
    title: 'Parents and Players',
    blurb: 'Understand the long-term journey and make better development decisions.',
    href: 'https://www.juniorgolfos.com',
  },
  {
    title: 'Golf Organizations',
    blurb: 'Advance coach education, technology governance and modern player-development systems.',
    href: '/contact?reason=industry',
  },
] as const;

export const insightThemes = [
  'Judgment Before Technology',
  'What Coaching in Context Really Means',
  'Why More Data Does Not Automatically Produce Better Decisions',
  'Building a Coaching Business Around Player Improvement',
  'Long-Term Development in a Short-Term World',
] as const;

export const biography = {
  short:
    'Rob Houlding is a PGA of Canada Class “A” professional whose career has been devoted to long-term player development. Recognized as a PGA of Canada National Teacher of the Year and a Golf Digest World Top 75 International Teacher, Rob has spent more than four decades helping young players progress through junior, national, collegiate and professional golf.',
  mission:
    'His experience convinced him that the next advancement in coaching would not come from collecting more disconnected data. It would come from giving coaches the context required to understand the complete player. That belief led to Coaching in Context™ and the creation of GolfCoachOS—a connected ecosystem designed to support better coaching decisions, stronger coaching businesses and healthier long-term player development.',
} as const;
