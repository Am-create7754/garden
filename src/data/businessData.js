/**
 * GREENHAVEN — CENTRALIZED BUSINESS DATA
 * ------------------------------------------------------------------
 * Every piece of business information, contact detail and piece of
 * demonstration content lives in this file. Edit here, and the whole
 * site updates.
 *
 * IMPORTANT: Greenhaven is a fictional demonstration brand. Values marked
 * PLACEHOLDER / DEMO must be replaced with the real business's verified
 * information before this site goes live. Do not publish claims (insurance,
 * ratings, reviews, guarantees) that the business has not confirmed.
 */

// Base path the site is served from ('/' locally, '/garden/' on GitHub Pages).
export const BASE = import.meta.env?.BASE_URL ?? '/'

const img = (name) => ({
  sm: `${BASE}images/${name}-sm.webp`,
  lg: `${BASE}images/${name}-lg.webp`,
})

export const business = {
  name: 'Greenhaven',
  fullName: 'Greenhaven Landscaping & Lawn Care',
  tagline: 'Beautiful Lawns. Better Living.',
  description:
    'Residential lawn care, landscaping, seasonal cleanups and outdoor property care across Greater Columbus, Ohio.',

  // PLACEHOLDER — 555-01XX numbers are reserved for fictional use.
  phone: {
    display: '(614) 555-0123',
    tel: '+16145550123',
  },
  // Number that receives text messages (often the same as the main line).
  sms: {
    display: '(614) 555-0123',
    number: '+16145550123',
    photoMessage:
      "Hi Greenhaven! I'd like a quote. Here's a photo of my yard. My address is: ",
  },
  // PLACEHOLDER — ".example" is a reserved, non-routable domain.
  email: 'hello@greenhaven.example',

  location: {
    city: 'Columbus',
    region: 'OH',
    regionName: 'Ohio',
    country: 'US',
    areaLabel: 'Greater Columbus',
    // Leave empty unless the business has a public street address.
    streetAddress: '',
    postalCode: '',
  },

  // PLACEHOLDER hours
  hours: [
    { days: 'Monday – Friday', time: '7:00 AM – 6:00 PM' },
    { days: 'Saturday', time: '8:00 AM – 2:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  hoursShort: 'Mon–Sat · 7 AM – 6 PM',

  // PLACEHOLDER — point these at the real profiles.
  social: [
    { name: 'Facebook', href: 'https://www.facebook.com/' },
    { name: 'Instagram', href: 'https://www.instagram.com/' },
    { name: 'Google Business Profile', href: 'https://www.google.com/business/' },
  ],

  // Set to the business's real Google reviews URL to show a "Read reviews" link.
  googleReviewsUrl: '',

  siteUrl: 'https://am-create7754.github.io/garden',
  foundedNote: '', // e.g. "Family-owned since 2014" — only if true.
}

/**
 * Credibility strip. Only enable items the business has CONFIRMED.
 * `confirmed: false` items are hidden automatically.
 */
export const trustItems = [
  { id: 'insured', label: 'Fully Insured', icon: 'ShieldCheck', confirmed: true, note: 'Confirm before launch' },
  { id: 'estimates', label: 'Free Estimates', icon: 'ClipboardCheck', confirmed: true },
  { id: 'scheduling', label: 'Reliable Scheduling', icon: 'CalendarCheck', confirmed: true },
  { id: 'local', label: 'Locally Operated', icon: 'MapPin', confirmed: true },
  { id: 'contracts', label: 'No Long-Term Contracts', icon: 'FileX', confirmed: false },
]

/**
 * Google rating component. Keep `value` and `count` null until real
 * numbers are supplied — the UI then shows a clearly-labelled placeholder.
 */
export const googleRating = {
  enabled: true,
  value: null, // e.g. 4.9
  count: null, // e.g. 127
}

export const services = [
  {
    id: 'mowing',
    number: '01',
    title: 'Lawn Mowing & Maintenance',
    shortTitle: 'Mowing',
    summary: 'Weekly and bi-weekly mowing, edging and driveway blow-off.',
    description:
      'Consistent, sharp-looking mowing on a schedule you can count on. Every visit includes string-trimming around obstacles, crisp edging along walks and driveways, and a full blow-off of hard surfaces so nothing is left behind.',
    includes: ['Weekly or bi-weekly visits', 'Edging along walks & drives', 'String-trimming', 'Driveway & walkway blow-off'],
    image: img('svc-mowing'),
    alt: 'Landscaper on a riding mower creating clean stripes across a large green lawn',
    formValue: 'Lawn Mowing',
  },
  {
    id: 'mulching',
    number: '02',
    title: 'Mulching & Flower Beds',
    shortTitle: 'Mulching',
    summary: 'Fresh mulch installation, bed cleanup and garden maintenance.',
    description:
      'Dark, freshly-installed mulch is the fastest way to make a property look cared for. We weed and clean out beds, cut natural edges, and lay mulch at the right depth around your plants.',
    includes: ['Bed weeding & cleanout', 'Natural spade edging', 'Fresh mulch installation', 'Seasonal bed upkeep'],
    image: img('svc-mulch'),
    alt: 'Flower bed with fresh brown mulch, white ornamental kale and violas',
    formValue: 'Mulching',
  },
  {
    id: 'cleanups',
    number: '03',
    title: 'Spring & Fall Cleanups',
    shortTitle: 'Cleanups',
    summary: 'Leaf removal, debris clearing and seasonal yard preparation.',
    description:
      'Start spring clean and close out fall without spending your weekends raking. We clear leaves and storm debris, tidy beds and get the lawn ready for the season ahead.',
    includes: ['Leaf removal', 'Branch & debris clearing', 'Bed cleanout', 'Seasonal lawn prep'],
    image: img('svc-cleanup'),
    alt: 'Fall leaf cleanup with leaves being blown off a lawn under autumn trees',
    formValue: 'Yard Cleanup',
  },
  {
    id: 'hedges',
    number: '04',
    title: 'Shrub & Hedge Trimming',
    shortTitle: 'Hedges',
    summary: 'Neat trimming and maintenance of shrubs and hedges.',
    description:
      'Shaped shrubs and straight hedge lines give a home structure and curb appeal. We trim to healthy, natural forms and clean up every clipping before we leave.',
    includes: ['Hedge shaping', 'Shrub trimming', 'Overgrowth reduction', 'Full clipping cleanup'],
    image: img('svc-hedge'),
    alt: 'Close-up of a hedge trimmer shaping a round green shrub',
    formValue: 'Hedge Trimming',
  },
  {
    id: 'lawn-install',
    number: '05',
    title: 'Lawn Installation & Overseeding',
    shortTitle: 'Sod & Seed',
    summary: 'New sod installation, overseeding and lawn improvement.',
    description:
      'Thin, patchy or brand-new lawns get a fresh start. We install new sod and overseed existing turf to help you build a thicker, greener lawn.',
    includes: ['New sod installation', 'Overseeding', 'Bare-patch repair', 'Lawn improvement plans'],
    image: img('svc-sod'),
    alt: 'Hands pressing a fresh roll of green sod into prepared soil',
    formValue: 'Sod / Overseeding',
  },
  {
    id: 'snow',
    number: '06',
    title: 'Seasonal Snow Removal',
    shortTitle: 'Snow',
    summary: 'Residential snow clearing for driveways and walkways.',
    description:
      'Ohio winters arrive fast. We clear residential driveways and walkways so you can get out the door safely. Ask about availability in your area.',
    includes: ['Driveway clearing', 'Walkway & step clearing', 'Residential properties', 'Seasonal availability'],
    image: img('svc-snow'),
    alt: 'Person clearing a snowy residential driveway with a snow blower',
    formValue: 'Snow Removal',
  },
]

/**
 * BEFORE & AFTER PROJECTS — DEMONSTRATION CONTENT
 * The "after" images are real photographs. The "before" images are DIGITAL
 * SIMULATIONS generated from the same photo (same property, same viewpoint)
 * to illustrate the slider. They are NOT real customer projects.
 * Replace with genuine project pairs and set `simulated: false`.
 */
export const projects = [
  {
    id: 'front-yard',
    category: 'Lawn & Bed Care',
    title: 'Front yard refresh',
    description: 'Lawn mowed and edged, shrubs shaped and beds re-mulched for a crisp, finished front entrance.',
    before: img('before-yard'),
    after: img('why-yard'),
    alt: 'Front yard with a curved retaining wall, trimmed shrubs and a freshly mowed lawn',
    simulated: true,
  },
  {
    id: 'stripes',
    category: 'Lawn Mowing',
    title: 'Backyard lawn restoration',
    description: 'A shaggy, uneven backyard brought back to a clean, striped cut with tidy edges.',
    before: img('before-stripes'),
    after: img('ba-stripes'),
    alt: 'Large backyard lawn with fresh mowing stripes framed by trees',
    simulated: true,
  },
  {
    id: 'mulch',
    category: 'Mulching & Beds',
    title: 'Flower bed renewal',
    description: 'Faded, sun-bleached mulch replaced with a rich, dark layer that makes the plantings stand out.',
    before: img('before-mulch'),
    after: img('svc-mulch'),
    alt: 'Flower bed with ornamental kale and violas in fresh dark mulch',
    simulated: true,
  },
  {
    id: 'farmhouse',
    category: 'Lawn Maintenance',
    title: 'Farmhouse lawn tune-up',
    description: 'An overgrown front lawn cut back to an even height with clean lines along the walk.',
    before: img('before-porch'),
    after: img('home-porch'),
    alt: 'Grey farmhouse with a porch, mature trees and a wide, evenly mowed front lawn',
    simulated: true,
  },
]

export const whyPoints = [
  {
    title: 'Dependable Scheduling',
    text: 'We understand that your time matters. You will know when we are coming, and we show up when we say we will.',
    icon: 'CalendarClock',
  },
  {
    title: 'Clean, Professional Results',
    text: 'We leave your lawn and surrounding areas looking neat — clippings blown off, beds tidy, gates closed.',
    icon: 'Sparkles',
  },
  {
    title: 'Clear Communication',
    text: 'Easy communication and straightforward estimates. Call, text or email — whatever works for you.',
    icon: 'MessagesSquare',
  },
  {
    title: 'Attention to Detail',
    text: 'From crisp lawn edges to clean flower beds, the small things are what make a property look cared for.',
    icon: 'Ruler',
  },
]

export const processSteps = [
  {
    number: '01',
    title: 'Request Your Estimate',
    text: 'Call, text a photo or submit your property details online. It only takes a couple of minutes.',
  },
  {
    number: '02',
    title: 'Get Your Quote',
    text: 'We review the property and discuss the services you need — no pressure and no obligation.',
  },
  {
    number: '03',
    title: 'Enjoy a Beautiful Lawn',
    text: 'Agree on the schedule and let our team take care of the work. You just enjoy the view.',
  },
]

/**
 * DEMO service areas — confirm with the business.
 * lat/lng are used to position markers on the stylized coverage map.
 */
export const serviceAreas = [
  { name: 'Columbus', lat: 39.9612, lng: -82.9988 },
  { name: 'Dublin', lat: 40.0992, lng: -83.1141 },
  { name: 'Hilliard', lat: 40.0334, lng: -83.1588 },
  { name: 'Westerville', lat: 40.1262, lng: -82.9291 },
  { name: 'Worthington', lat: 40.0931, lng: -83.018 },
  { name: 'Grove City', lat: 39.8815, lng: -83.093 },
  { name: 'Upper Arlington', lat: 39.9945, lng: -83.0624 },
  { name: 'Gahanna', lat: 40.0192, lng: -82.8793 },
]

/**
 * SAMPLE TESTIMONIALS — NOT REAL REVIEWS.
 * Clearly labelled as sample content in the UI. Replace with genuine
 * customer reviews (with permission) or embed real Google reviews.
 */
export const testimonials = [
  {
    id: 't1',
    name: 'Customer Name',
    area: 'Dublin, OH',
    rating: 5,
    service: 'Weekly Mowing',
    text: 'Our lawn has never looked this consistent. They come on the same day every week, the edges are sharp, and the driveway is always blown clean when they leave.',
  },
  {
    id: 't2',
    name: 'Customer Name',
    area: 'Westerville, OH',
    rating: 5,
    service: 'Mulching & Beds',
    text: 'I sent a photo by text on a Monday and had a clear quote that afternoon. The beds look completely transformed.',
  },
  {
    id: 't3',
    name: 'Customer Name',
    area: 'Upper Arlington, OH',
    rating: 5,
    service: 'Fall Cleanup',
    text: 'Friendly crew, easy to reach, and they left the yard spotless. Exactly what you want from a lawn company.',
  },
  {
    id: 't4',
    name: 'Customer Name',
    area: 'Hilliard, OH',
    rating: 5,
    service: 'Hedge Trimming',
    text: 'Straightforward pricing and great communication. Our shrubs finally look intentional again.',
  },
]

export const formOptions = {
  contactMethods: ['Call', 'Text', 'Email'],
  services: ['Lawn Mowing', 'Mulching', 'Yard Cleanup', 'Hedge Trimming', 'Sod / Overseeding', 'Snow Removal', 'Other'],
  frequencies: ['One-Time Service', 'Weekly', 'Bi-Weekly', 'Seasonal'],
  upload: {
    maxFiles: 4,
    maxSizeMB: 10,
    accept: ['image/jpeg', 'image/png', 'image/webp', 'image/heic', 'image/heif'],
    acceptLabel: 'JPG, PNG, WEBP or HEIC',
  },
}

export const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'Services', href: '#services' },
  { label: 'Our Work', href: '#our-work' },
  { label: 'About', href: '#about' },
  { label: 'Service Areas', href: '#service-areas' },
  { label: 'Contact', href: '#estimate' },
]

export const media = {
  heroVideo: `${BASE}media/hero-mowing.mp4`,
  heroPoster: `${BASE}media/hero-poster.webp`,
  heroPosterSm: `${BASE}media/hero-poster-sm.webp`,
  heroMobile: img('hero-home'),
  heroMobileAlt: 'Two-story home with a striped front lawn and curving driveway',
  why: img('why-yard'),
  crew: img('crew-mowing'),
  crewTrimmer: img('crew-trimmer'),
  stripes: img('stripes'),
  homeShrubs: img('home-shrubs'),
}

/** Licensed stock media used in this demo (Unsplash & Pexels licences). */
export const photoCredits = [
  { use: 'Hero video — aerial lawn mowing', author: 'Ahmet Kurt', source: 'Pexels', href: 'https://www.pexels.com/video/aerial-view-of-lawn-mowing-in-springtime-32388310/' },
  { use: 'Home with striped lawn', author: 'Antonella Vilardo', source: 'Unsplash', href: 'https://unsplash.com/photos/JxicYOjeFFo' },
  { use: 'Riding-mower stripes', author: 'Michael Smith', source: 'Unsplash', href: 'https://unsplash.com/photos/bsld7GjQwjI' },
  { use: 'Mulched flower bed', author: 'Naoki Suzuki', source: 'Unsplash', href: 'https://unsplash.com/photos/MqrgkorI6p0' },
  { use: 'Fall leaf cleanup', author: 'Austin', source: 'Unsplash', href: 'https://unsplash.com/photos/ZtI6XQ40kOA' },
  { use: 'Hedge trimming', author: 'Peter Beukema', source: 'Unsplash', href: 'https://unsplash.com/photos/JB-QHEehcwI' },
  { use: 'Sod installation', author: 'FRAEM GmbH', source: 'Unsplash', href: 'https://unsplash.com/photos/5xML_2EClnA' },
  { use: 'Snow removal', author: 'Bermix Studio', source: 'Unsplash', href: 'https://unsplash.com/photos/JS5RL0XvD5Q' },
  { use: 'Landscaped front yard', author: 'MowCow Lawn & Landscape', source: 'Unsplash', href: 'https://unsplash.com/photos/IBJAFSXmBhw' },
  { use: 'Crew mowing a residential lawn', author: 'Kenny Perez', source: 'Unsplash', href: 'https://unsplash.com/photos/BKBRtbcjlxI' },
  { use: 'String trimming', author: 'Jared Muller', source: 'Unsplash', href: 'https://unsplash.com/photos/EkhWxU_pgLo' },
  { use: 'Backyard lawn stripes', author: 'MV Vacation', source: 'Unsplash', href: 'https://unsplash.com/photos/zXH4Y7bRu3Y' },
  { use: 'Farmhouse lawn', author: 'Roger Starnes Sr', source: 'Unsplash', href: 'https://unsplash.com/photos/1EXlEKjiNuo' },
  { use: 'Aerial mowing stripes', author: 'S Nieb', source: 'Unsplash', href: 'https://unsplash.com/photos/qR-m9KrVJKM' },
  { use: 'Home with manicured shrubs', author: 'QY Liu', source: 'Unsplash', href: 'https://unsplash.com/photos/RykkS_DVhPQ' },
]

export const telHref = `tel:${business.phone.tel}`
export const smsHref = (body = '') =>
  `sms:${business.sms.number}${body ? `?&body=${encodeURIComponent(body)}` : ''}`
export const mailHref = `mailto:${business.email}`
