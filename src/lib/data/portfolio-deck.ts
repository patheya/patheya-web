/**
 * Content for the /portfolio slide deck (Business Portfolio 2026).
 * Replaces the old Canva PDF. Anything that already lives in another data file
 * (services, clients, products, technologies, company info and stats) is imported
 * by the slides from there, so the deck stays in sync with the rest of the site.
 */

export const deckPhases = [
  { id: 'who', label: 'Who we are' },
  { id: 'what', label: 'What we do' },
  { id: 'where', label: "Where we've worked" },
  { id: 'build', label: 'What we build' },
  { id: 'work', label: 'Work with us' },
] as const

export type DeckPhaseId = (typeof deckPhases)[number]['id']

export const deckMeta = {
  title: 'Business Portfolio 2026',
  location: 'Pune, Bharat (India)',
  headline: 'Where human wisdom meets AI precision.',
  subline: 'Build at the speed of innovation',
}

export const aboutCopy = {
  meaning: 'Supportive provisions made for a journey.',
  intro:
    'That is what we give our clients: the technology, data and strategic counsel they need at every step of their product journey.',
  philosophy: 'Technology for Everyone',
  approach:
    'We put ourselves in our clients’ shoes, think from their perspective, and partner closely until the outcome is real.',
}

export const storyCopy =
  'Founded in Pune, Pātheya Technologies has spent over five years helping businesses turn data and software into decisions, delivering 25+ projects for 25+ clients across India and beyond.'

export const visionMission = {
  vision:
    'To be a trusted global partner in software development and consulting, transforming businesses and enriching lives through innovative technology, and shaping a future where technology drives meaningful progress and sustainable success.',
  mission:
    'To empower businesses and individuals through innovative software, strategic technology consulting and end-to-end product development, while nurturing our people and consistently exceeding expectations in an ever-evolving digital landscape.',
}

export const values = ['Communication', 'Innovation', 'Social Accountability', 'Integrity', 'Quality'] as const

/** Slide 6 shows services in this order: data & AI first. */
export const serviceOrder = [
  'data-analytics',
  'ai-ml-solutions',
  'business-consultancy',
  'software-development',
  'mobile-app-development',
  'cloud-devops',
]

/** Short lines for the Solutions slide (the full descriptions live in services.ts). */
export const serviceBlurbs: Record<string, string> = {
  'data-analytics': 'Pipelines, dashboards, reporting and prediction engines built around your KPIs.',
  'ai-ml-solutions': 'Gen AI products and machine learning that turn data into insight.',
  'business-consultancy': 'Strategic technology consulting for digital transformation.',
  'software-development': 'Custom web and enterprise platforms, built AI-assisted.',
  'mobile-app-development': 'Native and cross-platform apps for iOS and Android.',
  'cloud-devops': 'Scalable cloud infrastructure and CI/CD automation.',
}

export const humanWisdom = ['Strategic consulting', 'Domain insight', 'Insights you can act on']
export const aiPrecision = ['Forecasting & prediction', 'Reliable data pipelines', 'Analytics at scale']
export const decisionOutputs = ['Web data-visualisation platforms', 'Interactive reports', 'Decision dashboards']

export const domains: { name: string; description: string }[] = [
  { name: 'Policy & Governance', description: 'Faster, more precise policy research' },
  { name: 'FinTech', description: 'Asset forecasting & portfolio reporting' },
  { name: 'Health Care', description: 'Data and analytics for care providers' },
  { name: 'Life Sciences', description: 'Platforms for life-science foundations' },
  { name: 'E-Commerce', description: 'Custom stores with integrated modules' },
  { name: 'Cloud Kitchens', description: 'Ordering, kitchen & delivery operations' },
  { name: 'EdTech', description: 'NAAC & CAS data digitisation (EASIE)' },
  { name: 'Automobile', description: 'Applications for automotive enterprises' },
  { name: 'Legal', description: 'Real-estate conveyance management' },
  { name: 'Manufacturing', description: 'Quality tracking of semi-finished goods' },
  { name: 'Transportation', description: 'Booking goods carriers between locations' },
  { name: 'Hospitality', description: 'Clients matched with approved vendors' },
  { name: 'NGO', description: 'Subscriptions & e-waste collection drives' },
  { name: 'Social Networking', description: 'A mentorship forum for the community' },
]

export const contact = {
  cta: 'Let’s turn your data into decisions.',
  phone: '+91 98811 57923',
  phoneHref: 'tel:+919881157923',
  sites: ['patheya.tech', 'patheya.co.in'],
}
