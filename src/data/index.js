export const services = [
  {
    id: 'corporate',
    num: '01',
    title: 'Corporate Films',
    desc: 'Brand films, internal communications, and executive interviews that make your company impossible to ignore. We translate business goals into cinematic language.',
    icon: 'corporate',
  },
  {
    id: 'marketing',
    num: '02',
    title: 'Marketing & Brand',
    desc: 'Product launches, testimonials, social ads. We build trust between your business and your audience — because seeing is believing, and a personal touch converts.',
    icon: 'marketing',
  },
  {
    id: 'youtube',
    num: '03',
    title: 'YouTube Production',
    desc: 'We know the platform. We know retention. From concept to thumbnail, we produce content that builds audiences and grows channels over time.',
    icon: 'youtube',
  },
  {
    id: 'documentary',
    num: '04',
    title: 'Documentaries & Interviews',
    desc: 'Real voices. Real stories. We create space for people to speak honestly on camera — capturing emotion and authenticity for long-form content.',
    icon: 'documentary',
  },
  {
    id: 'music',
    num: '05',
    title: 'Music, Arts & Fashion',
    desc: 'Music videos, live sessions, experimental visual work. We enhance the feeling of your music without overpowering it — letting the visuals serve the sound.',
    icon: 'music',
  },
  {
    id: 'events',
    num: '06',
    title: 'Events & Weddings',
    desc: 'Some moments only happen once. We capture every detail of your wedding, anniversary, or live event with the cinematic quality it deserves.',
    icon: 'events',
  },
]

// ─────────────────────────────────────────────────────────────
// VIDEO URL FORMAT
//
// YouTube:  "https://www.youtube.com/watch?v=VIDEO_ID"
//       or  "https://youtu.be/VIDEO_ID"
//
// Vimeo:    "https://vimeo.com/VIDEO_ID"
//
// Set videoUrl to null if no video is available yet.
// ─────────────────────────────────────────────────────────────
export const portfolio = [
  {
    id: 1,
    type: 'Documentary',
    year: '2026',
    title: "A Family Business Documentary",
    client: 'Tacos Express — A family-run mexican restaurants in Montréal',
    color: '#0f9427',
    featured: true,
    videoUrl: 'https://vimeo.com/1131712427',
    image: '/images/portfolio/tacos-express.jpg',    // ← drop image path here, e.g. '/images/portfolio/ol-sweet-pastry.jpg'
  },
  {
    id: 2,
    type: 'Brand Film',
    year: '2024',
    title: "Ol' Sweet Pastry — The Art of Small Things",
    client: 'Promotional film for a Montréal artisan pastry shop',
    color: '#1a1208',
    featured: false,
    videoUrl: 'https://www.vimeo.com/742398327',
    image: '/images/portfolio/olsweet-1.jpg',    // ← drop image path here, e.g. '/images/portfolio/ol-sweet-pastry.jpg'
  },
  {
    id: 3,
    type: 'Brand Film',
    year: '2023',
    title: 'Photographer Promotional Video',
    client: 'Manuela Gomez',
    color: '#08120e',
    featured: false,
    videoUrl: 'https://vimeo.com/864593520', // ← replace with real URL
    image: '/images/portfolio/manuela-gomez.jpg',    // ← drop image path here
  },
  {
    id: 4,
    type: 'Marketing',
    year: '2024',
    title: 'Product Launch Video for MegaBowl',
    client: 'MegaBowl - The Good Food for your Pet ',
    color: '#0e0a1a',
    featured: false,
    videoUrl: 'https://vimeo.com/879577075', // ← replace with real URL
    image: '/images/portfolio/mega-bowl.jpg',    // ← drop image path here
  },
  {
    id: 5,
    type: 'Music, Art & Fashion',
    year: '2026',
    title: 'Promotional Video for Levanta — A Dance School in Montréal',
    client: 'Levanta',
    color: '#b2126f',
    featured: false,
    videoUrl: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', // ← replace with real URL
    image: '/images/portfolio/levanta.jpg',    // ← drop image path here
  },
  {
    id: 6,
    type: 'YouTube',
    year: '2025',
    title: 'Lifestyle YouTube Content Creation',
    client: 'Full YouTube channel production overhaul',
    color: '#081422',
    featured: false,
    videoUrl: 'https://www.youtube.com/watch?v=LW5rqJW2Ohg',
    image: '/images/portfolio/geno-marquis.png',    // ← drop image path here
  },
  {
    id: 7,
    type: 'Documentary',
    year: '2023-2026',
    title: 'A documentary film following the training of a competitive ice dancer in Montréal.',
    client: 'Elysia Campbell - The passion behind ice dancing',
    color: '#8adec9',
    featured: true,
    videoUrl: 'https://vimeo.com/875407186',
    image: '/images/portfolio/elysia-campbell.jpg',   
  },
  {
    id: 8,
    type: 'Music, Art & Fashion',
    year: '2022',
    title: 'Going to the mountains is like going home',
    client: 'Grecia Ontiveros',
    color: '#97cbe4',
    featured: false,
    videoUrl: 'https://vimeo.com/508245801',
    image: '/images/portfolio/grecia.jpg',   
  },
  {
    id: 9,
    type: 'YouTube',
    year: '2026',
    title: 'Food & Recipes YouTube Content Creation',
    client: 'Full YouTube channel production overhaul',
    color: '#081422',
    featured: false,
    videoUrl: 'https://www.youtube.com/watch?v=pml-JDOI35E',
    image: '/images/portfolio/voila-delicioso.png',   
  },
  {
    id: 9,
    type: 'Events & Weddings',
    year: '2023',
    title: 'Destination Wedding Film in Mexico City',
    client: 'Svetlana + Eugene',
    color: '#cdfaf1',
    featured: false,
    videoUrl: 'https://vimeo.com/411197751',
    image: '/images/portfolio/svetlana-eugene.jpg',   
  },
  {
    id: 10,
    type: 'Events & Weddings',
    year: '2024',
    title: 'Wedding Film in Toronto',
    client: 'Paris + Anthony',
    color: '#faedcd',
    featured: false,
    videoUrl: 'https://vimeo.com/1018139810',
    image: '/images/portfolio/paris-anthony.jpg',   
  },
  {
    id: 11,
    type: 'Events & Weddings',
    year: '2025',
    title: "Wedding Film in Vignoble de l'Orpailleur, Quebec",
    client: 'Valeria + Juan Camilo',
    color: '#cde4fa',
    featured: false,
    videoUrl: 'https://vimeo.com/1040610205',
    image: '/images/portfolio/valeria-juan.jpg',   
  },
  {
    id: 12,
    type: 'Events & Weddings',
    year: '2020',
    title: "Destination Wedding Film in Mexico City",
    client: 'The Mollers',
    color: '#eed2e6',
    featured: false,
    videoUrl: 'https://vimeo.com/435109452',
    image: '/images/portfolio/the-mollers.jpg',   
  },
  {
    id: 13,
    type: 'YouTube',
    year: '2025',
    title: 'Lifestyle YouTube Content Creation',
    client: 'A wonderful trip to Queretaro, Mexico',
    color: '#081422',
    featured: false,
    videoUrl: 'https://www.youtube.com/watch?v=D0uORqz24cs',
    image: '/images/portfolio/geno-marquis-2.jpg',    // ← drop image path here
  }
]

export const testimonials = [
  {
    id: 1,
    quote: "I can’t express enough how positive my experience was with Oko Media! I shared with them my ideas for a promotional video for my pastry shop and they captured EXACTLY my vision for this project. Jessica and Jose form an amazing team and their experience and attention to details showed 110% in the end result. The shooting day went extremely smoothly and effectively. Then, all along the editing process they were constantly asking for my insights to make sure I get what I envisioned. Not to mention, my project was delivered in a short timeframe. It was my first time working with Oko Media but certainly not the last! Thank you for everything! ",
    name: 'David A.',
    role: "Owner, Ol' Sweet Pastry · Montréal",
    initials: 'DA',
  },
  {
    id: 2,
    quote: "Oko Media delivered exceptional work in both YouTube video production and overall channel management. From the very beginning, they demonstrated a high level of professionalism, organization, and commitment to achieving project goals. The quality of their videos stands out both visually and in editing, resulting in engaging, dynamic content that aligns perfectly with the brand’s identity. Additionally, their channel management was strategic and efficient, optimizing uploads, titles, and formats to improve reach and audience engagement. Their attention to detail and ability to understand what truly connects with viewers makes a significant difference. Without a doubt, they are a reliable team that delivers high-quality results and exceeds expectations. Highly recommended for any audiovisual or YouTube growth project.",
    name: 'Tacos Express',
    role: 'Violeta P. CHEZ TACOS EXPRESS INQ. MX · Montréal',
    initials: 'VP',
  },
  {
    id: 3,
    quote: "Our YouTube channel went from 1,200 to 18,000 subscribers in eight months. They don't just film — they think about retention, format, and growth.",
    name: 'Genevieve Marquis',
    role: 'YouTube Creator · Lifestyle & Travel',
    initials: 'GM',
  },
]

export const faqs = [
  {
    q: 'How much does a video project cost in Canada?',
    a: 'Every project is scoped individually — a short social media video starts around $1,000–$3,000 CAD, while a full brand film typically ranges from $4,000 to $20,000+. We provide a detailed, no-surprise quote after our discovery call.',
  },
  {
    q: 'Do you work in French or Spanish as well as English?',
    a: 'Yes — we are a fully trilingual studio. Jose and Jessica both work natively in English and Spanish, while they can fluentely communicate in French. We can produce, script, and direct entirely in any of these languages.',
  },
  {
    q: 'How long does a typical project take?',
    a: 'A social video typically takes 2–3 weeks from brief to delivery. A corporate brand film or documentary series runs 4–8 weeks. Rush timelines are available on request.',
  },
  {
    q: 'Can you handle projects outside of Montréal?',
    a: 'Absolutely. We regularly travel across Québec and have worked in Toronto, and Ottawa. Remote pre-production works for clients anywhere in Canada.',
  },
  {
    q: 'What cameras and equipment do you use?',
    a: 'We shoot on cinema-grade cameras (Sony FX / Blackmagic ecosystem), paired with professional lighting, Sennheiser audio, and stabilisation rigs. Post-production is done in DaVinci Resolve and Adobe Creative Suite.',
  },
]

export const processSteps = [
  {
    num: '01',
    title: 'Discovery & Quote',
    desc: 'We meet to understand your goals, audience, and vision. You receive a detailed quote — no hidden fees — before anything begins.',
  },
  {
    num: '02',
    title: 'Production Planning',
    desc: 'We handle everything: scripting, storyboarding, location scouting, casting, and equipment. Your job is to show up on shoot day.',
  },
  {
    num: '03',
    title: 'Principal Photography',
    desc: 'Cinema cameras, professional lighting, and pristine audio. Detailed planning makes for a smooth, efficient shoot day.',
  },
  {
    num: '04',
    title: 'Edit & Colour Grade',
    desc: 'Our editors craft the story from the footage. Colour grading, licensed music, motion graphics — all handled in-house.',
  },
  {
    num: '05',
    title: 'Review & Delivery',
    desc: "You review versions in our client portal and request changes at any stage. We don't deliver until you're proud to share it.",
  },
]
