import Image from 'next/image'
import { Eczar } from 'next/font/google'
import {
  Award, Car, ChefHat, Factory, FlaskConical, GraduationCap, HeartHandshake, HeartPulse, Hotel, Landmark,
  Lightbulb, Linkedin, MapPin, MessageSquare, Phone, Globe, Scale, ShieldCheck, ShoppingCart, Truck, Users,
  Recycle, ScrollText, Youtube, type LucideIcon,
} from 'lucide-react'
import { companyInfo, companyStats } from '@/lib/data/company'
import { services, getServiceIcon } from '@/lib/data/services'
import { products, productStatusLabel } from '@/lib/data/products'
import { technologies, categories } from '@/lib/data/technologies'
import { clients } from '@/data/clients'
import {
  aboutCopy, aiPrecision, contact, deckMeta, decisionOutputs, domains, humanWisdom, serviceBlurbs, serviceOrder,
  storyCopy, values, visionMission, type DeckPhaseId,
} from '@/lib/data/portfolio-deck'
import { GradientText } from '@/components/ui/GradientText'
import { Blue, Eyebrow, Green, SlideBackground, SlideBody, SlideTitle } from './primitives'

const eczar = Eczar({ subsets: ['devanagari', 'latin'], weight: ['500'], display: 'swap' })

export interface DeckSlide {
  id: string
  phase: DeckPhaseId
  title: string
  background?: { image: string; className?: string }
  render: () => React.ReactNode
}

const card = 'rounded-2xl border border-deck-line bg-deck-card backdrop-blur-sm'

/* 1 ─ Cover */
function Cover() {
  return (
    <>
      <div className="deck-dark-only absolute inset-0 bg-[#040b1c]/45" aria-hidden="true" />
      <SlideBody className="flex flex-col items-center justify-center pt-0 text-center">
        <Image src="/images/logo-light.png" alt="Pātheya Technologies" width={780} height={320} loading="eager" className="deck-dark-only h-auto w-[260px]" />
        <Image src="/images/logo-dark.png" alt="" width={771} height={323} loading="eager" className="deck-light-only h-auto w-[260px]" />
        <h2 className="mt-10 max-w-[900px] text-[68px] font-bold leading-[1.05] tracking-tight text-deck-fg">
          Where <Green>human wisdom</Green> meets <Blue>AI precision.</Blue>
        </h2>
        <p className="mt-6 text-[28px] font-medium text-deck-strong">{deckMeta.subline}</p>
        <p className="mt-10 rounded-full border border-deck-line bg-deck-card px-6 py-2 text-[20px] text-deck-soft">
          {deckMeta.title} · {deckMeta.location}
        </p>
      </SlideBody>
    </>
  )
}

/* 2 ─ About */
function About() {
  return (
    <SlideBody className="grid grid-cols-[1fr_1.15fr] items-center gap-16">
      <div>
        <Eyebrow>About us</Eyebrow>
        <p lang="sa-Deva" className={`${eczar.className} mt-6 text-[120px] leading-none text-deck-fg`}>
          पाथेय
        </p>
        <p className="mt-5 text-[22px] text-deck-muted">Pātheya · Sanskrit</p>
        <p className="mt-3 text-[34px] font-medium italic leading-snug text-deck-green">{aboutCopy.meaning}</p>
      </div>
      <div className="space-y-8">
        <p className="text-[28px] leading-snug text-deck-strong">{aboutCopy.intro}</p>
        <div className={`${card} p-7`}>
          <p className="text-[18px] font-semibold uppercase tracking-[0.18em] text-deck-muted">Our philosophy</p>
          <p className="mt-2 text-[34px] font-bold text-deck-fg">
            Technology for <Blue>Everyone</Blue>
          </p>
          <p className="mt-3 text-[22px] leading-snug text-deck-soft">{aboutCopy.approach}</p>
        </div>
      </div>
    </SlideBody>
  )
}

/* 3 ─ Story in numbers */
function Story() {
  const stats = [
    { value: companyStats.clients, label: 'Happy clients' },
    { value: companyStats.projects, label: 'Projects delivered' },
    { value: companyStats.teamMembers, label: 'Team members' },
    { value: companyStats.yearsExperience, label: 'Years of experience' },
  ]
  return (
    <SlideBody>
      <Eyebrow>Our story</Eyebrow>
      <SlideTitle>Five years of building, in <GradientText>numbers</GradientText></SlideTitle>
      <p className="mt-6 max-w-[1000px] text-[26px] leading-snug text-deck-soft">{storyCopy}</p>
      <div className="mt-14 grid grid-cols-4 gap-6">
        {stats.map((s) => (
          <div key={s.label} className={`${card} px-7 py-8`}>
            <p className="bg-gradient-to-r from-brand-green-hi to-brand-blue-hi bg-clip-text text-[88px] font-bold leading-none text-transparent print:bg-none print:text-deck-green">
              {s.value}+
            </p>
            <p className="mt-4 text-[24px] font-medium text-deck-strong">{s.label}</p>
          </div>
        ))}
      </div>
    </SlideBody>
  )
}

/* 4 ─ Vision & Mission */
function VisionMission() {
  return (
    <SlideBody>
      <Eyebrow>Vision &amp; mission</Eyebrow>
      <SlideTitle>Why we <GradientText>exist</GradientText></SlideTitle>
      <div className="mt-10 grid grid-cols-2 gap-8">
        {[
          { label: 'Vision', text: visionMission.vision, accent: 'from-brand-green to-brand-green-hi' },
          { label: 'Mission', text: visionMission.mission, accent: 'from-brand-blue to-brand-blue-hi' },
        ].map((b) => (
          <div key={b.label} className={`${card} relative overflow-hidden p-9`}>
            <span className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${b.accent}`} />
            <h3 className="text-[34px] font-bold text-deck-fg">{b.label}</h3>
            <p className="mt-5 text-[24px] leading-[1.5] text-deck-strong">{b.text}</p>
          </div>
        ))}
      </div>
    </SlideBody>
  )
}

/* 5 ─ Values */
const valueIcons: Record<(typeof values)[number], LucideIcon> = {
  Communication: MessageSquare,
  Innovation: Lightbulb,
  'Social Accountability': HeartHandshake,
  Integrity: ShieldCheck,
  Quality: Award,
}
function Values() {
  return (
    <SlideBody>
      <Eyebrow>Our values</Eyebrow>
      <SlideTitle>What we <GradientText>stand for</GradientText></SlideTitle>
      <p className="mt-5 max-w-[900px] text-[26px] text-deck-soft">
        Five values guide every engagement, from the first conversation to the last release.
      </p>
      <div className="mt-16 grid grid-cols-5 gap-5">
        {values.map((v, i) => {
          const Icon = valueIcons[v]
          return (
            <div key={v} className={`${card} flex h-[230px] flex-col justify-between p-6`}>
              <span
                className={`inline-flex h-16 w-16 items-center justify-center rounded-2xl ${i % 2 ? 'bg-brand-blue/20 text-deck-blue' : 'bg-brand-green/15 text-deck-green'}`}
              >
                <Icon className="h-8 w-8" aria-hidden="true" />
              </span>
              <p className="text-[23px] font-semibold leading-tight text-deck-fg">{v}</p>
            </div>
          )
        })}
      </div>
    </SlideBody>
  )
}

/* 6 ─ Solutions */
function Solutions() {
  const ordered = serviceOrder.map((slug) => services.find((s) => s.slug === slug)).filter((s) => s !== undefined)
  return (
    <SlideBody>
      <Eyebrow>What we do</Eyebrow>
      <SlideTitle>
        Solutions, led by <Green>data</Green> and <Blue>AI</Blue>
      </SlideTitle>
      <div className="mt-10 grid grid-cols-3 gap-6">
        {ordered.map((s, i) => {
          const Icon = getServiceIcon(s.icon)
          return (
            <div key={s.slug} className={`${card} p-7 ${i < 2 ? 'border-brand-blue/40 bg-brand-blue/[0.08]' : ''}`}>
              <div className="flex items-center gap-4">
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-green to-brand-blue text-slate-950">
                  {Icon && <Icon className="h-6 w-6" aria-hidden="true" />}
                </span>
                <h3 className="text-[25px] font-semibold leading-tight text-deck-fg">{s.title}</h3>
              </div>
              <p className="mt-4 text-[20px] leading-snug text-deck-soft">{serviceBlurbs[s.slug]}</p>
            </div>
          )
        })}
      </div>
    </SlideBody>
  )
}

/* 7 ─ Human wisdom + AI precision */
function HumanPlusAI() {
  const col = (title: React.ReactNode, items: string[], tone: 'green' | 'blue') => (
    <div className={`${card} flex-1 p-8 ${tone === 'green' ? 'border-brand-green/40' : 'border-brand-blue/50'}`}>
      <h3 className="text-[30px] font-bold">{title}</h3>
      <ul className="mt-6 space-y-4">
        {items.map((it) => (
          <li key={it} className="flex items-center gap-3 text-[22px] text-deck-strong">
            <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${tone === 'green' ? 'bg-deck-green' : 'bg-deck-blue'}`} />
            {it}
          </li>
        ))}
      </ul>
    </div>
  )
  return (
    <SlideBody>
      <Eyebrow>How we work</Eyebrow>
      <SlideTitle>
        <Green>Human wisdom</Green> + <Blue>AI precision</Blue> = better decisions
      </SlideTitle>
      <div className="mt-12 flex items-stretch gap-5">
        {col(<Green>Human wisdom</Green>, humanWisdom, 'green')}
        <span className="self-center text-[56px] font-light text-deck-muted" aria-hidden="true">+</span>
        {col(<Blue>AI precision</Blue>, aiPrecision, 'blue')}
        <span className="self-center text-[56px] font-light text-deck-muted" aria-hidden="true">=</span>
        <div className="flex-1 rounded-2xl bg-gradient-to-br from-brand-green/90 to-brand-blue p-8 text-slate-950">
          <h3 className="text-[30px] font-bold">Decisions</h3>
          <ul className="mt-6 space-y-4">
            {decisionOutputs.map((it) => (
              <li key={it} className="flex items-center gap-3 text-[22px] font-medium">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-slate-950" />
                {it}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </SlideBody>
  )
}

/* 8 ─ Domains */
const domainIcons: Record<string, LucideIcon> = {
  'Policy & Governance': ScrollText, FinTech: Landmark, 'Health Care': HeartPulse, 'Life Sciences': FlaskConical, 'E-Commerce': ShoppingCart,
  'Cloud Kitchens': ChefHat, EdTech: GraduationCap, Automobile: Car, Legal: Scale, Manufacturing: Factory,
  Transportation: Truck, Hospitality: Hotel, NGO: Recycle, 'Social Networking': Users,
}
function Domains() {
  return (
    <SlideBody>
      <Eyebrow>Where we&apos;ve worked</Eyebrow>
      <SlideTitle>Domains we <GradientText>know</GradientText></SlideTitle>
      <div className="mt-7 grid grid-cols-4 gap-3">
        {domains.map((d) => {
          const Icon = domainIcons[d.name] ?? Globe
          return (
            <div key={d.name} className={`${card} flex items-start gap-3 px-4 py-3.5`}>
              <Icon className="mt-0.5 h-7 w-7 shrink-0 text-deck-green" aria-hidden="true" />
              <div>
                <p className="whitespace-nowrap text-[21px] font-semibold leading-tight text-deck-fg">{d.name}</p>
                <p className="mt-1 text-[17px] leading-snug text-deck-muted">{d.description}</p>
              </div>
            </div>
          )
        })}
      </div>
    </SlideBody>
  )
}

/* 9 ─ Customers */
function Customers() {
  return (
    <SlideBody>
      <Eyebrow>Where we&apos;ve worked</Eyebrow>
      <SlideTitle>Our valued <GradientText>customers</GradientText></SlideTitle>
      <ul className="mt-12 flex flex-wrap justify-center gap-5">
        {clients.map((c) => (
          <li key={c.id} className="flex h-[112px] w-[208px] items-center justify-center rounded-2xl bg-white px-6 shadow-lg shadow-black/30 ring-1 ring-inset ring-deck-line">
            <Image
              src={c.logo}
              alt={c.alt ?? c.name}
              width={c.width}
              height={c.height}
              loading="eager"
              className="h-auto max-h-[64px] w-auto max-w-[160px] object-contain"
            />
          </li>
        ))}
      </ul>
    </SlideBody>
  )
}

/* 10 ─ Products */
function Products() {
  return (
    <SlideBody>
      <Eyebrow>What we build</Eyebrow>
      <SlideTitle>Our <GradientText>products</GradientText></SlideTitle>
      <div className="mt-10 grid grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.slug} className={`${card} flex flex-col overflow-hidden`}>
            <div className="flex h-[150px] items-center justify-center bg-white px-10">
              <Image src={p.logo.src} alt={`${p.name} logo`} width={p.logo.width} height={p.logo.height} loading="eager" className="h-auto max-h-[100px] w-auto max-w-[260px]" />
            </div>
            <div className="flex flex-1 flex-col p-7">
              <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                <h3 className="text-[28px] font-bold text-deck-fg">{p.name}</h3>
                <span
                  className={`whitespace-nowrap rounded-full px-3 py-1 text-[16px] font-semibold ${p.status === 'live' ? 'bg-brand-green/15 text-deck-green' : 'bg-deck-line text-deck-soft'}`}
                >
                  {productStatusLabel[p.status]}
                </span>
              </div>
              <p className="mt-3 text-[21px] leading-snug text-deck-soft">{p.oneLiner}</p>
              {p.url && (
                <p className="mt-auto pt-5 text-[19px] font-medium text-deck-blue">{p.url.replace(/^https?:\/\/(www\.)?/, '')}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </SlideBody>
  )
}

/* 11 ─ Technology */
function Technology() {
  return (
    <SlideBody>
      <Eyebrow>What we build with</Eyebrow>
      <SlideTitle>Technology <GradientText>stack</GradientText></SlideTitle>
      <dl className="mt-10 space-y-4">
        {categories.map((cat) => (
          <div key={cat.id} className="grid grid-cols-[220px_1fr] items-center gap-6">
            <dt className={`text-[22px] font-semibold ${cat.id === 'ai-tools' ? 'text-deck-blue' : 'text-deck-strong'}`}>{cat.label}</dt>
            <dd className="flex flex-wrap gap-2.5">
              {technologies
                .filter((t) => t.category === cat.id)
                .map((t) => (
                  <span
                    key={t.name}
                    className={`rounded-lg border px-3.5 py-1.5 text-[19px] ${cat.id === 'ai-tools' ? 'border-brand-blue/40 bg-brand-blue/10 text-deck-fg' : 'border-deck-line bg-deck-card text-deck-strong'}`}
                  >
                    {t.name}
                  </span>
                ))}
            </dd>
          </div>
        ))}
      </dl>
    </SlideBody>
  )
}

/* 12 ─ Work with us */
function WorkWithUs() {
  const row = 'flex items-center gap-3 text-[24px] text-deck-strong'
  return (
    <>
      <div className="deck-dark-only absolute inset-0 bg-[#040b1c]/40" aria-hidden="true" />
      <SlideBody className="flex flex-col items-center justify-center pt-0 text-center">
        <Image src="/images/logo-light.png" alt="Pātheya Technologies" width={780} height={320} loading="eager" className="deck-dark-only h-auto w-[220px]" />
        <Image src="/images/logo-dark.png" alt="" width={771} height={323} loading="eager" className="deck-light-only h-auto w-[220px]" />
        <h2 className="mt-8 text-[60px] font-bold leading-tight tracking-tight text-deck-fg">
          Let&apos;s turn your <Green>data</Green> into <Blue>decisions.</Blue>
        </h2>
        <a href={`mailto:${companyInfo.email}`} className="mt-8 text-[36px] font-semibold text-deck-blue underline-offset-8 hover:underline">
          {companyInfo.email}
        </a>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-3">
          <a href={contact.phoneHref} className={row}>
            <Phone className="h-6 w-6 text-deck-green" aria-hidden="true" /> {contact.phone}
          </a>
          <span className={row}>
            <Globe className="h-6 w-6 text-deck-green" aria-hidden="true" /> {contact.sites.join(' · ')}
          </span>
          <a href={companyInfo.linkedin} className={row} target="_blank" rel="noopener noreferrer">
            <Linkedin className="h-6 w-6 text-deck-green" aria-hidden="true" /> LinkedIn
          </a>
          <a href={companyInfo.youtube} className={row} target="_blank" rel="noopener noreferrer">
            <Youtube className="h-6 w-6 text-deck-green" aria-hidden="true" /> YouTube
          </a>
        </div>
        <p className="mt-5 flex items-center gap-3 text-[20px] text-deck-muted">
          <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
          {companyInfo.address.locality}, {companyInfo.address.city}, Bharat (India)
        </p>
      </SlideBody>
    </>
  )
}

export const deckSlides: DeckSlide[] = [
  { id: 'cover', phase: 'who', title: 'Cover', background: { image: '/images/hero/home.jpg' }, render: Cover },
  { id: 'about', phase: 'who', title: 'About Pātheya', render: About },
  { id: 'story', phase: 'who', title: 'Our story in numbers', render: Story },
  { id: 'vision', phase: 'who', title: 'Vision and mission', render: VisionMission },
  { id: 'values', phase: 'who', title: 'Our values', render: Values },
  { id: 'solutions', phase: 'what', title: 'Solutions', render: Solutions },
  { id: 'human-ai', phase: 'what', title: 'Human wisdom plus AI precision', render: HumanPlusAI },
  { id: 'domains', phase: 'where', title: 'Domains', render: Domains },
  { id: 'customers', phase: 'where', title: 'Our valued customers', render: Customers },
  { id: 'products', phase: 'build', title: 'Our products', render: Products },
  { id: 'technology', phase: 'build', title: 'Technology stack', render: Technology },
  { id: 'contact', phase: 'work', title: 'Work with us', background: { image: '/images/hero/about.jpg' }, render: WorkWithUs },
]

export { SlideBackground }
