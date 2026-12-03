/**
 * All copy, projects, imagery and numbers for the Sheltech concept.
 *
 * IMPORTANT: this is an independent design concept. Every project, dimension,
 * handover date and figure below is demonstration content unless it is labelled
 * otherwise. Sheltech (Pvt.) Ltd. has not supplied or verified any of it.
 */

export const SITE = {
  name: 'Sheltech',
  role: 'Developments that define skylines',
  founded: 1988,
  phone: '+880 1711 000 000',
  phoneHref: 'tel:+8801711000000',
  email: 'enquiries@sheltech.example',
  address: ['Sheltech Tower, 5th Floor', 'Gulshan Avenue, Dhaka 1212', 'Bangladesh'],
  hours: 'Sunday–Thursday, 10:00–18:00',
  social: [
    { label: 'Facebook', href: 'https://www.facebook.com/' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
    { label: 'YouTube', href: 'https://www.youtube.com/' },
    { label: 'Instagram', href: 'https://www.instagram.com/' },
  ],
  conceptNotice:
    'Independent design concept. Not an official Sheltech website, and not affiliated with or endorsed by Sheltech (Pvt.) Ltd.',
}

export const NAV = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Projects', to: '/projects' },
  { label: 'Residential', to: '/residential' },
  { label: 'Commercial', to: '/commercial' },
  { label: 'Sapphire Series', to: '/sapphire' },
  { label: 'Landowner', to: '/landowner' },
  { label: 'Media Center', to: '/media' },
  { label: 'Career', to: '/career' },
  { label: 'Contact', to: '/contact' },
] as const

export type Image = { src: string; alt: string; ratio?: string }

/**
 * Photography direction: the hero pair is the primary architectural reference
 * (white stone, reflective blue glass, deep projections, corner commercial
 * frontage). The plot and the completed building share one camera position so
 * the construction sequence keeps a single, consistent geometry.
 */
export const IMAGES = {
  plot: { src: '/images/hero-plot.jpg', alt: 'Aerial view of the empty corner plot, marked out with survey stakes and a fenced excavation.' },
  building: {
    src: '/images/hero-building.jpg',
    alt: 'The completed eight-storey commercial building: white stone bands, blue reflective glass and a deep entrance canopy.',
  },
  corporate: { src: '/images/corporate.jpg', alt: 'A light grey corporate tower with fluted concrete fins and a recessed entrance plaza.' },
  residential: { src: '/images/residential.jpg', alt: 'A pale stone residential tower at blue hour with warm balconies above a reflecting pool.' },
  sapphire: { src: '/images/sapphire.jpg', alt: 'A dark navy and bronze residential building at night with a glowing double-height lobby.' },
  facade: { src: '/images/facade.jpg', alt: 'Close view of a blue glass curtain wall framed by deep white stone ledges.' },
  lobby: { src: '/images/lobby.jpg', alt: 'A double-height lobby in travertine, navy metal and glass, opening onto a courtyard.' },
  studio: { src: '/images/studio.webp', alt: 'The development team reviewing drawings in a studio.' },
  workshop: { src: '/images/workshop.webp', alt: 'Model making in the design studio.' },
  stair: { src: '/images/stair.webp', alt: 'A sculptural concrete stair in a completed development.' },
  courtyard: { src: '/images/courtyard.webp', alt: 'A landscaped courtyard between two wings.' },
  pavilion: { src: '/images/pavilion.webp', alt: 'A stone pavilion beside water in a residential garden.' },
  cantilever: { src: '/images/cantilever.webp', alt: 'A cantilevered concrete volume against the sky.' },
} satisfies Record<string, Image>

export type ImageKey = keyof typeof IMAGES

/**
 * The hero construction film. These are real MP4 files, not an animation:
 * see docs/hero-video-production.md for the shot brief and encoding commands.
 * The poster is painted first and stays if the film cannot load.
 */
export const HERO_VIDEO = {
  desktop: '/videos/construction-hero-1080.mp4',
  mobile: '/videos/construction-hero-720.mp4',
  /** First frame of the film — painted while the MP4 loads, so playback starts seamlessly. */
  poster: IMAGES.plot.src,
  /** Shown instead of the film when it is missing or motion is reduced. */
  fallback: IMAGES.building.src,
  duration: 15,
  caption: 'Architectural construction film · 15 seconds',
}

export type Division = 'Residential' | 'Commercial' | 'Mixed Use'
export type ProjectStatus = 'Completed' | 'Under Construction' | 'Upcoming'

export type Project = {
  slug: string
  name: string
  index: string
  division: Division
  type: string
  status: ProjectStatus
  areaName: string
  city: string
  address: string
  cover: ImageKey
  gallery: ImageKey[]
  year: string
  handover: string
  storeys: number
  units: number
  plot: string
  sizes: string[]
  bedrooms: string
  progress: number
  summary: string
  description: string
  features: string[]
  specs: { label: string; value: string }[]
  map: { x: number; y: number }
  featured?: boolean
  series?: boolean
  demo: true
}

export const PROJECTS: Project[] = [
  {
    slug: 'meridian-square',
    name: 'Meridian Square',
    index: '01',
    division: 'Commercial',
    type: 'Corporate headquarters',
    status: 'Completed',
    areaName: 'Gulshan Avenue',
    city: 'Dhaka',
    address: 'Plot 12, Gulshan Avenue, Dhaka 1212',
    cover: 'building',
    gallery: ['building', 'facade', 'corporate', 'lobby'],
    year: '2024',
    handover: 'Delivered Q4 2024',
    storeys: 8,
    units: 24,
    plot: '18 katha',
    sizes: ['1,850–4,200 sq ft floors'],
    bedrooms: 'Not applicable',
    progress: 100,
    summary:
      'A corner commercial landmark in white stone and reflective blue glass, with eight office floors above a double-height retail frontage.',
    description:
      'Meridian Square turns a busy corner into a calm, precise piece of city. White stone bands wrap each floor and shade the blue glass behind them, so the building reads as a stack of crisp horizontal planes. The mass steps back at the top floor to give the upper offices a planted terrace, and the corner is carved away for the main entrance canopy. Ground level is given over to retail and a public colonnade.',
    features: [
      'Blue reflective glass curtain wall with stone solar shading',
      'Double-height entrance canopy and retail colonnade',
      'Column-free office floor plates from 1,850 sq ft',
      'Rooftop terrace and plant screen',
      'Two-level basement parking with 96 bays',
      'Rainwater harvesting and solar-ready roof',
    ],
    specs: [
      { label: 'Structure', value: 'RCC frame with post-tensioned slabs' },
      { label: 'Facade', value: 'Double-glazed low-E unitised curtain wall' },
      { label: 'Lifts', value: '4 passenger + 1 service' },
      { label: 'Power', value: 'Dual feed with 500 kVA backup' },
      { label: 'Certification', value: 'Designed to LEED Silver criteria (demo)' },
    ],
    map: { x: 63, y: 37 },
    featured: true,
    demo: true,
  },
  {
    slug: 'sapphire-residences',
    name: 'Sapphire Residences',
    index: '02',
    division: 'Residential',
    type: 'Sapphire Series apartments',
    status: 'Under Construction',
    areaName: 'Banani',
    city: 'Dhaka',
    address: 'Road 11, Banani, Dhaka 1213',
    cover: 'sapphire',
    gallery: ['sapphire', 'lobby', 'residential', 'pavilion'],
    year: '2027',
    handover: 'Anticipated Q2 2027',
    storeys: 22,
    units: 44,
    plot: '1 bigha 4 katha',
    sizes: ['3,180 sq ft', '4,050 sq ft', '5,600 sq ft duplex'],
    bedrooms: '3–5 bedrooms',
    progress: 62,
    summary:
      'The flagship of the Sapphire Series: 44 residences, two per floor, wrapped in bronze, navy stone and full-height glass.',
    description:
      'Sapphire Residences is built around privacy. Two apartments share each floor, both corner-facing, with a private lift lobby between them. Living rooms open onto deep balconies with bronze screens, and the podium holds a 25-metre pool, a residents’ lounge and a gym under a planted roof. The material palette is deliberately quiet: honed navy stone, bronze, and warm travertine in the lobby.',
    features: [
      'Two residences per floor with private lift lobbies',
      'Full-height glazing with bronze solar screens',
      '25 m podium pool, gym and residents’ lounge',
      'Triple-height entrance lobby in travertine',
      'Dedicated service core and separate staff entry',
      'Smart building management and 100% generator backup',
    ],
    specs: [
      { label: 'Structure', value: 'RCC shear-wall frame, seismic zone 2' },
      { label: 'Facade', value: 'Unitised glass with bronze anodised fins' },
      { label: 'Lifts', value: '2 passenger + 1 service + 2 fire' },
      { label: 'Parking', value: '2 bays per residence' },
      { label: 'Handover', value: 'Demo schedule — not a commitment' },
    ],
    map: { x: 55, y: 44 },
    featured: true,
    series: true,
    demo: true,
  },
  {
    slug: 'the-glasshouse',
    name: 'The Glasshouse',
    index: '03',
    division: 'Commercial',
    type: 'Office and retail',
    status: 'Completed',
    areaName: 'Tejgaon',
    city: 'Dhaka',
    address: 'Kazi Nazrul Islam Avenue, Tejgaon, Dhaka 1215',
    cover: 'corporate',
    gallery: ['corporate', 'facade', 'building', 'stair'],
    year: '2022',
    handover: 'Delivered Q2 2022',
    storeys: 14,
    units: 38,
    plot: '22 katha',
    sizes: ['950–3,600 sq ft'],
    bedrooms: 'Not applicable',
    progress: 100,
    summary:
      'A fluted concrete and blue-grey glass tower that gives a mid-rise commercial district a new vertical marker.',
    description:
      'Fourteen floors of workspace sit above a recessed public plaza. Vertical concrete fins shade the west elevation, cutting cooling load without closing the view, while the north face is almost entirely glass. The lobby is a single quiet volume in stone and brushed metal, with a direct route through to the plaza.',
    features: [
      'Fluted concrete solar fins on the west elevation',
      'Recessed entrance plaza with mature planting',
      'Efficient 3,600 sq ft column-free plates',
      'Shared meeting suite and roof garden',
      'Bicycle parking and EV charging bays',
    ],
    specs: [
      { label: 'Structure', value: 'RCC frame with flat slab' },
      { label: 'Facade', value: 'Glass curtain wall with precast fins' },
      { label: 'Lifts', value: '6 passenger, destination control' },
      { label: 'Power', value: 'Dual substation, 750 kVA backup' },
      { label: 'Certification', value: 'Designed to EDGE criteria (demo)' },
    ],
    map: { x: 48, y: 57 },
    featured: true,
    demo: true,
  },
  {
    slug: 'aurora-heights',
    name: 'Aurora Heights',
    index: '04',
    division: 'Residential',
    type: 'Residential tower',
    status: 'Upcoming',
    areaName: 'Bashundhara R/A',
    city: 'Dhaka',
    address: 'Block C, Bashundhara Residential Area, Dhaka 1229',
    cover: 'residential',
    gallery: ['residential', 'pavilion', 'courtyard', 'lobby'],
    year: '2028',
    handover: 'Anticipated 2028',
    storeys: 18,
    units: 72,
    plot: '2 bigha',
    sizes: ['1,650 sq ft', '2,100 sq ft', '2,850 sq ft'],
    bedrooms: '3–4 bedrooms',
    progress: 8,
    summary:
      'Eighteen floors of family apartments around a landscaped podium garden and reflecting pool.',
    description:
      'Aurora Heights is planned as a garden first and a building second. Two wings step around a podium courtyard, so every living room looks over planting rather than another facade. Apartments are cross-ventilated, with wide balconies and a shared roof terrace for residents.',
    features: [
      'Two wings around a landscaped podium garden',
      'Cross-ventilated apartments with wide balconies',
      'Reflecting pool and children’s play terrace',
      'Community hall and prayer room',
      'Rainwater harvesting and greywater reuse',
    ],
    specs: [
      { label: 'Structure', value: 'RCC shear-wall frame' },
      { label: 'Facade', value: 'Stone-clad piers with aluminium glazing' },
      { label: 'Lifts', value: '4 passenger + 2 service' },
      { label: 'Parking', value: '1.5 bays per apartment' },
      { label: 'Status', value: 'Design stage — demonstration content' },
    ],
    map: { x: 71, y: 22 },
    demo: true,
  },
  {
    slug: 'stone-and-light',
    name: 'Stone & Light',
    index: '05',
    division: 'Mixed Use',
    type: 'Retail podium and offices',
    status: 'Under Construction',
    areaName: 'Uttara',
    city: 'Dhaka',
    address: 'Sector 7, Uttara, Dhaka 1230',
    cover: 'facade',
    gallery: ['facade', 'building', 'stair', 'courtyard'],
    year: '2026',
    handover: 'Anticipated Q4 2026',
    storeys: 11,
    units: 46,
    plot: '14 katha',
    sizes: ['620–2,400 sq ft'],
    bedrooms: 'Not applicable',
    progress: 41,
    summary:
      'A stone-clad retail podium with seven office floors above, arranged around a shaded public arcade.',
    description:
      'Stone & Light brings a covered arcade back to a car-led part of the city. The podium holds small retail units around a shaded walkway, with the office floors set back behind a deep stone frame. The glass is pulled back from the stone edge, so the facade changes character through the day.',
    features: [
      'Shaded public arcade at ground level',
      'Deep stone frame with recessed glazing',
      'Small-format retail units from 620 sq ft',
      'Shared roof terrace for tenants',
      'Secure basement parking',
    ],
    specs: [
      { label: 'Structure', value: 'RCC frame, 8 m retail grid' },
      { label: 'Facade', value: 'Hand-set stone with unitised glazing' },
      { label: 'Lifts', value: '3 passenger + 1 service' },
      { label: 'Power', value: '400 kVA backup' },
      { label: 'Status', value: 'Under construction — demonstration content' },
    ],
    map: { x: 46, y: 14 },
    demo: true,
  },
  {
    slug: 'harbourline',
    name: 'Harbourline',
    index: '06',
    division: 'Residential',
    type: 'Sapphire Series apartments',
    status: 'Completed',
    areaName: 'Purbachal',
    city: 'Dhaka',
    address: 'Purbachal New Town, Sector 4, Dhaka',
    cover: 'lobby',
    gallery: ['lobby', 'sapphire', 'pavilion', 'residential'],
    year: '2023',
    handover: 'Delivered Q1 2023',
    storeys: 16,
    units: 32,
    plot: '1 bigha',
    sizes: ['2,900 sq ft', '3,750 sq ft'],
    bedrooms: '3–4 bedrooms',
    progress: 100,
    summary:
      'A low-density Sapphire Series address with a travertine lobby, private courtyards and long garden views.',
    description:
      'Harbourline is arranged as two short wings so that every apartment has a corner. The lobby is a quiet, double-height room in travertine that opens directly onto a water garden. Residences have private lift access and deep, shaded terraces facing the garden.',
    features: [
      'Two short wings, all corner apartments',
      'Travertine lobby opening onto a water garden',
      'Private lift access per residence',
      'Shaded terraces facing the garden',
      'Residents’ gym and lounge',
    ],
    specs: [
      { label: 'Structure', value: 'RCC shear-wall frame' },
      { label: 'Facade', value: 'Stone piers with bronze-framed glazing' },
      { label: 'Lifts', value: '3 passenger + 1 service' },
      { label: 'Parking', value: '2 bays per residence' },
      { label: 'Handover', value: 'Delivered Q1 2023 (demo)' },
    ],
    map: { x: 82, y: 54 },
    demo: true,
  },
]

export const FEATURED = PROJECTS.filter((p) => p.featured)

export const STATUSES: ProjectStatus[] = ['Completed', 'Under Construction', 'Upcoming']
export const DIVISIONS: Division[] = ['Residential', 'Commercial', 'Mixed Use']
export const LOCATIONS = Array.from(new Set(PROJECTS.map((p) => p.areaName)))

/* ---------- Hero construction sequence ---------- */

export type Milestone = {
  id: string
  time: string
  title: string
  detail: string
  progress: number
}

export const MILESTONES: Milestone[] = [
  { id: '01', time: '0–2s', title: 'Site & survey', detail: 'Plot cleared, levels set, stakes driven.', progress: 4 },
  { id: '02', time: '2–4s', title: 'Foundation', detail: 'Piles, raft and basement walls.', progress: 22 },
  { id: '03', time: '4–7s', title: 'Structure', detail: 'Columns and slabs rise floor by floor.', progress: 52 },
  { id: '04', time: '7–10s', title: 'Envelope', detail: 'Stone bands and blue glass installed.', progress: 74 },
  { id: '05', time: '10–13s', title: 'Final reveal', detail: 'Lighting activates across the facade.', progress: 92 },
  { id: '06', time: '13–15s', title: 'Aerial reveal', detail: 'The completed building in its city.', progress: 100 },
]

export const HERO = {
  label: 'Project 01',
  title: 'The future takes shape.',
  subtitle: 'From foundation to landmark.',
  cta: 'Build this project',
  doneTitle: 'Built to define the skyline.',
  doneSubtitle:
    'Meridian Square — eight storeys of white stone and blue glass on Gulshan Avenue. Concept sequence, built from the reference aerial photograph.',
  partsTotal: 12480,
}

/* ---------- About ---------- */

export const ABOUT = {
  intro:
    'We are a property developer working across commercial, residential and mixed-use buildings in Dhaka. The work is simple to describe and slow to do well: buy the right land, design a building that gives something back to the street, and build it precisely.',
  body: [
    'Sheltech began in 1988 with a single apartment building and a preference for doing the drawing before the selling. Three and a half decades later the method has not changed much. Every project starts with the site: how the light falls, where the traffic goes, what the street needs at ground level.',
    'Our commercial work is built around long-term ownership, so the facade, the servicing and the lobby have to age well. Our residential work is built around privacy and daylight. The Sapphire Series is where both approaches meet: fewer apartments, more generous rooms, and a material palette that stays quiet.',
  ],
  stats: [
    { value: '1988', label: 'Founded in Dhaka' },
    { value: '120+', label: 'Buildings delivered' },
    { value: '7.4M', label: 'Sq ft developed' },
    { value: '1,900', label: 'Homes handed over' },
  ],
  values: [
    { title: 'Site first', body: 'The building is a response to the plot, the light and the street — not a plan repeated from the last project.' },
    { title: 'Built as drawn', body: 'Detailed drawings, named materials and site supervision from the first pile to the final handover.' },
    { title: 'Quiet durability', body: 'Stone, glass and concrete chosen to look better in ten years than they do on opening day.' },
    { title: 'Partnership', body: 'Landowners, consultants and buyers are part of the process from the first sketch, not the last signature.' },
  ],
  history: [
    { year: '1988', title: 'The first building', body: 'Sheltech is founded and delivers a six-storey apartment building in Dhanmondi.' },
    { year: '1997', title: 'Into commercial', body: 'The first office building is completed on Motijheel, establishing the commercial studio.' },
    { year: '2006', title: 'In-house engineering', body: 'Structural, electrical and plumbing teams are brought in-house to control build quality.' },
    { year: '2014', title: 'Sapphire Series', body: 'The Sapphire Series launches with a low-density residential brief: two homes per floor.' },
    { year: '2021', title: 'Facade studio', body: 'A dedicated facade team is formed to design, mock up and test every envelope.' },
    { year: '2026', title: 'Meridian Square', body: 'The corner commercial landmark completes on Gulshan Avenue.' },
  ],
  leadership: [
    { name: 'Ayesha Rahman', role: 'Managing Director', note: 'Joined 2003. Leads land, finance and long-term partnerships.' },
    { name: 'Imran Chowdhury', role: 'Director, Development', note: 'Architect and project director across the commercial portfolio.' },
    { name: 'Nusrat Jahan', role: 'Head of Design', note: 'Leads the in-house architecture and interiors studios.' },
    { name: 'Tanvir Hasan', role: 'Head of Construction', note: 'Civil engineer. Site delivery, quality control and handover.' },
  ],
  awards: [
    { year: '2025', title: 'Commercial Building of the Year', body: 'Meridian Square — South Asia Property Awards (concept entry)' },
    { year: '2024', title: 'Best Residential Development', body: 'Harbourline — Dhaka Real Estate Awards (concept entry)' },
    { year: '2022', title: 'Excellence in Facade Design', body: 'The Glasshouse — Regional Glass & Facade Council (concept entry)' },
    { year: '2019', title: 'Sustainable Developer of the Year', body: 'Bangladesh Green Building Council (concept entry)' },
  ],
}

/* ---------- Sapphire Series ---------- */

export const SAPPHIRE = {
  eyebrow: 'The Sapphire Series',
  title: 'Fewer homes. More room to live.',
  intro:
    'A small collection of low-density addresses. Two residences to a floor, private lift lobbies, full-height glass and stone that will still be quiet in twenty years.',
  pillars: [
    { title: 'Two per floor', body: 'Every residence is a corner residence, with a private lift lobby and no shared corridor.' },
    { title: 'Daylight as a material', body: 'Full-height glazing, deep balconies and bronze screens that cut glare without closing the view.' },
    { title: 'A quieter palette', body: 'Honed navy stone, travertine, bronze and oak — selected for how they age, not how they photograph.' },
    { title: 'Service, planned in', body: 'Separate staff access, a dedicated service core and full backup power designed from the first sketch.' },
  ],
  facts: [
    { value: '2', label: 'Residences per floor' },
    { value: '3–5', label: 'Bedrooms' },
    { value: '3,180+', label: 'Sq ft per home' },
    { value: '24/7', label: 'Concierge' },
  ],
}

/* ---------- Landowner ---------- */

export const LANDOWNER = {
  eyebrow: 'Landowner partnerships',
  title: 'You bring the land. We build the value.',
  intro:
    'We develop joint-venture projects with landowners across Dhaka. Clear terms, an auditable construction account and a completed building you can inspect before you sign anything.',
  steps: [
    { id: '01', title: 'Site review', body: 'We assess plot size, access, soil, utilities and the applicable FAR. No cost to you.' },
    { id: '02', title: 'Feasibility & terms', body: 'A written feasibility study with a proposed apartment-share ratio and a programme.' },
    { id: '03', title: 'Agreement', body: 'A registered joint-venture agreement setting out shares, timelines and penalties.' },
    { id: '04', title: 'Design & approvals', body: 'Architecture, engineering and RAJUK approval, with you in the design reviews.' },
    { id: '05', title: 'Construction', body: 'Monthly progress reports and an open site account. You can visit at any time.' },
    { id: '06', title: 'Handover', body: 'Your share is handed over with documentation, warranties and a defects period.' },
  ],
  assurances: [
    'Registered joint-venture agreement before any work begins',
    'Open book construction account, reported monthly',
    'Named materials and a mock-up of the facade before installation',
    'Handover documentation, warranties and a 12-month defects period',
  ],
}

/* ---------- Media ---------- */

export type MediaItem = {
  slug: string
  kind: 'News' | 'Event' | 'Project update' | 'Gallery' | 'Video'
  title: string
  date: string
  place: string
  image: ImageKey
  excerpt: string
  body?: string[]
  gallery?: ImageKey[]
}

export const MEDIA: MediaItem[] = [
  {
    slug: 'meridian-square-completes',
    kind: 'News',
    title: 'Meridian Square completes on Gulshan Avenue',
    date: '2026-11-14',
    place: 'Dhaka',
    image: 'building',
    excerpt:
      'Eight floors of white stone and blue glass, a double-height retail frontage and a corner that finally works as a public entrance.',
    body: [
      'Meridian Square has been handed over to its anchor tenants after a 31-month programme. The building replaces a single-storey commercial plot on one of Gulshan’s busiest corners.',
      'The project’s defining move is the deep stone band that wraps each floor. It shades the glass, hides the slab edge, and gives the building a horizontal rhythm that reads clearly from a moving car.',
    ],
    gallery: ['building', 'facade', 'lobby'],
  },
  {
    slug: 'sapphire-topping-out',
    kind: 'Project update',
    title: 'Sapphire Residences reaches its final slab',
    date: '2026-09-02',
    place: 'Banani',
    image: 'sapphire',
    excerpt: 'The 22-storey structure tops out on programme, with the facade mock-up approved for production.',
    body: [
      'The final slab was poured on 28 August. Facade installation begins on the north elevation next month, starting with the approved two-storey mock-up.',
    ],
    gallery: ['sapphire', 'lobby'],
  },
  {
    slug: 'landowner-open-house',
    kind: 'Event',
    title: 'Landowner open house — autumn series',
    date: '2026-10-18',
    place: 'Gulshan office',
    image: 'studio',
    excerpt:
      'A small-format session on joint-venture terms, feasibility and what a completed building actually costs to run.',
    body: ['Two hours, twelve places, no sales presentation. Bring a plot document if you have one.'],
  },
  {
    slug: 'stone-and-light-progress',
    kind: 'Project update',
    title: 'Stone & Light: stonework begins on the podium',
    date: '2026-08-21',
    place: 'Uttara',
    image: 'facade',
    excerpt: 'The first hand-set stone panels are up around the public arcade.',
    gallery: ['facade', 'building'],
  },
  {
    slug: 'material-library',
    kind: 'Gallery',
    title: 'Inside the material library',
    date: '2026-07-09',
    place: 'Design studio',
    image: 'workshop',
    excerpt: 'Stone, glass, bronze and concrete samples kept for every project we build.',
    gallery: ['workshop', 'studio', 'stair', 'courtyard'],
  },
  {
    slug: 'construction-film',
    kind: 'Video',
    title: 'From foundation to landmark',
    date: '2026-06-30',
    place: 'Meridian Square',
    image: 'plot',
    excerpt:
      'The 15-second construction sequence built for this concept — an interactive film on the home page rather than a rendered video.',
    body: [
      'This concept rebuilds the construction story in the browser: the empty plot and the completed building are two aerial stills from the same camera position, revealed floor by floor with a live progress readout.',
      'No AI video has been generated for this build. The Higgsfield production plan and prompts are prepared separately for approval.',
    ],
  },
]

/* ---------- Careers ---------- */

export const ROLES = [
  { slug: 'senior-architect', title: 'Senior Architect', team: 'Design studio', type: 'Full time', place: 'Dhaka', note: 'Lead commercial projects from concept to facade mock-up.' },
  { slug: 'site-engineer', title: 'Site Engineer', team: 'Construction', type: 'Full time', place: 'Dhaka', note: 'Structural and finishing supervision across two live sites.' },
  { slug: 'facade-specialist', title: 'Facade Specialist', team: 'Facade studio', type: 'Full time', place: 'Dhaka', note: 'Detail, test and inspect unitised curtain wall systems.' },
  { slug: 'sales-advisor', title: 'Client Advisor', team: 'Sales', type: 'Full time', place: 'Gulshan', note: 'Guide buyers through the Sapphire Series and handover.' },
  { slug: 'brand-designer', title: 'Brand Designer', team: 'Marketing', type: 'Contract', place: 'Hybrid', note: 'Editorial, photography and film for launches and the media centre.' },
]

export const CAREER = {
  intro:
    'We hire people who care about how a building is put together. Most of our team has been here more than six years, and the design and construction studios sit on the same floor.',
  benefits: [
    'In-house design, engineering and facade teams',
    'Two days a week of studio time for research',
    'Site visits from the first month',
    'Medical cover for you and your family',
    'Annual material and building study trip',
  ],
}

/* ---------- Contact ---------- */

export const CONTACT = {
  intro:
    'Tell us what you are looking for — a home, an office floor, a land partnership, or a question about a live project. We reply within two working days.',
  departments: [
    { name: 'Sales & viewings', email: 'sales@sheltech.example', phone: '+880 1711 000 001' },
    { name: 'Landowner partnerships', email: 'land@sheltech.example', phone: '+880 1711 000 002' },
    { name: 'Careers', email: 'careers@sheltech.example', phone: '+880 1711 000 003' },
    { name: 'Media & press', email: 'press@sheltech.example', phone: '+880 1711 000 004' },
  ],
  offices: [
    { city: 'Head office', lines: ['Sheltech Tower, 5th Floor', 'Gulshan Avenue, Dhaka 1212'], hours: 'Sun–Thu, 10:00–18:00' },
    { city: 'Site office', lines: ['Meridian Square', 'Plot 12, Gulshan Avenue, Dhaka'], hours: 'Sat–Thu, 09:00–17:00' },
  ],
}

export const ENQUIRY_INTERESTS = [
  'Meridian Square',
  'Sapphire Residences',
  'The Glasshouse',
  'Aurora Heights',
  'Stone & Light',
  'Harbourline',
  'Sapphire Series (general)',
  'Landowner partnership',
  'Commercial leasing',
  'Careers',
  'Other',
] as const

export const FOOTER = {
  pitch:
    'Commercial landmarks, residential towers and land partnerships across Dhaka. A concept rebuild of a premium developer’s digital flagship.',
  columns: [
    {
      title: 'Company',
      links: [
        { label: 'About us', to: '/about' },
        { label: 'Landowner', to: '/landowner' },
        { label: 'Media center', to: '/media' },
        { label: 'Career', to: '/career' },
        { label: 'Contact', to: '/contact' },
      ],
    },
    {
      title: 'Portfolio',
      links: [
        { label: 'All projects', to: '/projects' },
        { label: 'Residential', to: '/residential' },
        { label: 'Commercial', to: '/commercial' },
        { label: 'Sapphire Series', to: '/sapphire' },
      ],
    },
  ],
  legal: [
    { label: 'Privacy', to: '/contact' },
    { label: 'Terms', to: '/contact' },
    { label: 'Concept notice', to: '/about' },
  ],
}
