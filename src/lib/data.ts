// ─────────────────────────────────────────────────────────────
// All site content (RO + EN) — single source of truth.
// Romanian is the primary language (served at "/"), English at "/en".
// ─────────────────────────────────────────────────────────────

export type Lang = 'ro' | 'en';

export const LANGS: Lang[] = ['ro', 'en'];

/** Home path for each language. */
export const homePath: Record<Lang, string> = { ro: '/', en: '/en' };

/** Full projects page for each language. */
export const portfolioPath: Record<Lang, string> = { ro: '/portofoliu', en: '/en/portfolio' };

/** How many collaborations the home page shows before the "all projects" button. */
export const FEATURED_COUNT = 6;

// ── CONTACT DETAILS ─────────────────────────────────────────
// Leave a value empty to hide it on the site.
export const INSTAGRAM_URL = 'https://www.instagram.com/evioproduction/';
export const CONTACT_EMAIL: string = ''; // e.g. 'contact@evioproduction.ro'
export const CONTACT_PHONE: string = ''; // business phone in international format, e.g. '+40712345678'
/** When true, the phone number also opens a WhatsApp chat. */
export const PHONE_HAS_WHATSAPP = true;

// ── SERVICES ────────────────────────────────────────────────
/** Service keys — shared by the Services grid, the project cards and the contact form. */
export type ServiceKey = 'strategy' | 'production' | 'social' | 'ads' | 'design' | 'web';

export const SERVICE_KEYS: ServiceKey[] = ['strategy', 'production', 'social', 'ads', 'design', 'web'];

export const serviceIcons: Record<ServiceKey, string> = {
  strategy: '◇',
  production: '▶',
  social: '◈',
  ads: '◉',
  design: '▣',
  web: '◆',
};

// ── VIDEO SELECTION (hero) ──────────────────────────────────
// Short selection of work shown right under the main message.
// `poster` lives in /public/portfolio (see tools/make_portfolio_posters.mjs).
export interface ReelItem {
  client: string;
  id: string;
  vertical: boolean;
  poster: string;
}

export const reel: ReelItem[] = [
  { client: 'Hanul Bucovinei', id: 'spvpbEa536A', vertical: true, poster: 'hanul-bucovinei.jpg' },
  { client: 'JADENT', id: 'R9DB37DXxxg', vertical: true, poster: 'jadent.jpg' },
  { client: 'Expert Music', id: 'VGEnpmKRWsM', vertical: false, poster: 'expert-music.jpg' },
  { client: 'ZONE47', id: 'W7z6kSn5rIM', vertical: true, poster: 'zone47.jpg' },
  { client: 'ZENMAN', id: 'X_aTIkxN7JU', vertical: false, poster: 'zenman.jpg' },
  { client: 'Fereastra ADF', id: 'iWudmyXWmb8', vertical: true, poster: 'fereastra-adf.jpg' },
];

// ── CLIENTS & PROJECTS ──────────────────────────────────────
// Order = order on the site; the first FEATURED_COUNT appear on the home page.
//
// `logo`:      client logo in /public/clients (SVG or transparent PNG). Until it is
//              added, the card shows the client name as text.
// `services`:  what EVIO delivered — only list what was actually done.
// `format`:    short description of the material.
// `materials`: 2–4 representative YouTube videos (vertical = 9:16 Short).
// `need`, `did`: what the client needed / what EVIO did (collaboration window).
// `caseStudy`: results — shown in the Results section (order: CASE_STUDY_ORDER) and
//              in the collaboration window. Numbers must come from account data or
//              reports, with the period stated; say when paid promotion is included.
// `testimonial`: a real recommendation (name, role) — shown once it exists.

export interface Material {
  id: string;
  vertical: boolean;
}

export interface Testimonial {
  quote: Record<Lang, string>;
  name: string;
  role: Record<Lang, string>;
}

export interface Metric {
  value: string;
  label: Record<Lang, string>;
}

export interface CaseStudy {
  /** Main figure on the results card. */
  headline: Metric;
  /** 2–3 supporting results. */
  metrics: Metric[];
  period: Record<Lang, string>;
  /** Screenshots in /public/case-studies. */
  screenshots: { src: string; alt: Record<Lang, string> }[];
}

export interface Client {
  slug: string;
  name: string;
  logo?: string;
  url: string;
  services: ServiceKey[];
  format: Record<Lang, string>;
  materials: Material[];
  need?: Record<Lang, string>;
  did?: Record<Lang, string>;
  caseStudy?: CaseStudy;
  testimonial?: Testimonial;
}

const REELS = { ro: 'Reels', en: 'Reels' };

/** Order of the case studies in the Results section. */
export const CASE_STUDY_ORDER = ['zada', 'jadent', 'zone47', 'casa-meseriasilor'];

export const clients: Client[] = [
  {
    slug: 'jadent',
    name: 'JADENT',
    url: 'https://www.youtube.com/@jadentdentalclinic2291/shorts',
    services: ['production'],
    format: REELS,
    materials: [
      { id: 'R9DB37DXxxg', vertical: true },
      { id: '3RQDkO-u4Qc', vertical: true },
      { id: '8nhEWlbt3HQ', vertical: true },
      { id: '7l1PR-OCucY', vertical: true },
    ],
    need: {
      ro: 'Explicarea serviciilor clinicii și consolidarea încrederii prin conținut video.',
      en: 'Explaining the clinic’s services and building trust through video content.',
    },
    did: {
      ro: 'În perioada colaborării cu EVIO, vizualizările organice au crescut pe ambele platforme, în timp ce vizualizările din reclame au scăzut. Contribuția EVIO a vizat conținutul; reclamele nu au fost administrate de noi.',
      en: 'During the collaboration with EVIO, organic views grew on both platforms while views from ads went down. EVIO’s contribution was the content; the ads were not managed by us.',
    },
    caseStudy: {
      headline: {
        value: '+21,7%',
        label: { ro: 'vizualizări organice pe Instagram', en: 'organic views on Instagram' },
      },
      metrics: [
        { value: '112.842', label: { ro: 'vizualizări organice pe Instagram', en: 'organic views on Instagram' } },
        { value: '116.406', label: { ro: 'vizualizări organice pe Facebook (+20,5%)', en: 'organic views on Facebook (+20.5%)' } },
      ],
      period: { ro: '1 septembrie – 10 noiembrie 2026', en: '1 September – 10 November 2026' },
      screenshots: [
        { src: 'jadent-instagram.webp', alt: { ro: 'Statistici Instagram JADENT', en: 'JADENT Instagram insights' } },
      ],
    },
  },
  {
    slug: 'zada',
    name: 'ZADA',
    url: 'https://www.youtube.com/playlist?list=PLYAkMcWaoYb4',
    services: ['production'],
    format: REELS,
    materials: [
      { id: 'PVnhIJ2rRMY', vertical: true },
      { id: '5uR3sensucA', vertical: true },
      { id: 'g2Tv7-2FxTg', vertical: true },
      { id: 'pqcpOCKayAI', vertical: true },
    ],
    need: {
      ro: 'Prezentarea produselor, a procesului de producție și a identității ZADA.',
      en: 'Showcasing ZADA’s products, production process, and identity.',
    },
    did: {
      ro: 'Cu aproximativ 5–6 clipuri pe lună, am construit o comunicare video despre produsele și povestea ZADA. Conturile au înregistrat peste 440.000 de vizualizări organice cumulate, fără vizualizări din reclame în perioada analizată.',
      en: 'With around 5–6 videos a month, we built video communication around ZADA’s products and story. The accounts recorded more than 440,000 combined organic views, with no views from ads in the period analysed.',
    },
    caseStudy: {
      headline: {
        value: '440.000+',
        label: { ro: 'vizualizări organice cumulate, fără reclame', en: 'combined organic views, no ads' },
      },
      metrics: [
        { value: '422.712', label: { ro: 'vizualizări organice pe Facebook', en: 'organic views on Facebook' } },
        { value: '17.519', label: { ro: 'vizualizări organice pe Instagram', en: 'organic views on Instagram' } },
        { value: '10.402', label: { ro: 'interacțiuni pe Facebook', en: 'interactions on Facebook' } },
      ],
      period: { ro: '1 ianuarie – 11 noiembrie 2026', en: '1 January – 11 November 2026' },
      screenshots: [
        { src: 'zada-facebook.webp', alt: { ro: 'Statistici Facebook ZADA', en: 'ZADA Facebook insights' } },
        { src: 'zada-instagram.webp', alt: { ro: 'Statistici Instagram ZADA', en: 'ZADA Instagram insights' } },
      ],
    },
  },
  {
    slug: 'zenman',
    name: 'ZENMAN',
    url: 'https://www.youtube.com/playlist?list=PLUb3bqmuKu4A',
    services: ['production'],
    format: { ro: 'Film de prezentare și reels', en: 'Brand film and reels' },
    materials: [
      { id: 'X_aTIkxN7JU', vertical: false },
      { id: 'fz8_ziBmuHU', vertical: true },
      { id: 'GAs117kVIrw', vertical: true },
      { id: 'NlvA-d9DPYI', vertical: true },
    ],
  },
  {
    slug: 'fereastra-adf',
    name: 'Fereastra ADF',
    url: 'https://www.youtube.com/playlist?list=PLBvZTh2AhiAY',
    services: ['production'],
    format: REELS,
    materials: [
      { id: 'iWudmyXWmb8', vertical: true },
      { id: 'nWXbpoCfx1k', vertical: true },
      { id: 't4NOOzT0SjQ', vertical: true },
      { id: 'tMjf9grpPkk', vertical: true },
    ],
  },
  {
    slug: 'zone47',
    name: 'ZONE47',
    url: 'https://www.youtube.com/playlist?list=PLF5KMB8TmPUo',
    services: ['production'],
    format: REELS,
    materials: [
      { id: 'W7z6kSn5rIM', vertical: true },
      { id: 'LGug0j5vl1g', vertical: true },
      { id: 'xp4-Ng5hfkc', vertical: true },
    ],
    need: {
      ro: 'Promovarea patinoarului și menținerea interesului publicului pe durata sezonului.',
      en: 'Promoting the ice rink and keeping people interested throughout the season.',
    },
    did: {
      ro: 'Am creat conținut pentru promovarea activităților ZONE47, cu accent pe distribuirea organică. În perioada analizată, conturile au înregistrat peste un milion de vizualizări organice pe Facebook și Instagram.',
      en: 'We created content promoting ZONE47’s activities, with a focus on organic reach. In the period analysed, the accounts recorded more than one million organic views on Facebook and Instagram.',
    },
    caseStudy: {
      headline: {
        value: '1.084.296',
        label: { ro: 'vizualizări organice pe Facebook și Instagram', en: 'organic views on Facebook and Instagram' },
      },
      metrics: [
        { value: '+510,8%', label: { ro: 'vizualizări organice pe Instagram', en: 'organic views on Instagram' } },
        { value: '18.954', label: { ro: 'interacțiuni pe Instagram', en: 'interactions on Instagram' } },
      ],
      period: { ro: '1 ianuarie – 31 martie 2026', en: '1 January – 31 March 2026' },
      screenshots: [
        { src: 'zone47-instagram.webp', alt: { ro: 'Statistici Instagram ZONE47', en: 'ZONE47 Instagram insights' } },
        { src: 'zone47-facebook.webp', alt: { ro: 'Statistici Facebook ZONE47', en: 'ZONE47 Facebook insights' } },
      ],
    },
  },
  {
    slug: 'hanul-bucovinei',
    name: 'Hanul Bucovinei',
    url: 'https://www.youtube.com/playlist?list=PLKK5slaX8n3w',
    services: ['production'],
    format: REELS,
    materials: [
      { id: 'spvpbEa536A', vertical: true },
      { id: 'ic8RyO8dUKc', vertical: true },
    ],
  },
  {
    slug: 'rk-med',
    name: 'RK-MED',
    url: 'https://www.youtube.com/playlist?list=PLGFqs1U5W7IM',
    services: ['production'],
    format: REELS,
    materials: [
      { id: 'BjNiM8vFm7U', vertical: true },
      { id: 'qUq3zmZ9t5Q', vertical: true },
      { id: 'vq4D-7oK054', vertical: true },
      { id: 'GVtMubmWnJ8', vertical: true },
    ],
  },
  {
    slug: 'expert-music',
    name: 'Expert Music',
    url: 'https://youtu.be/VGEnpmKRWsM',
    services: ['production'],
    format: { ro: 'Video de prezentare', en: 'Presentation video' },
    materials: [{ id: 'VGEnpmKRWsM', vertical: false }],
  },
  {
    slug: '8imo',
    name: 'Imobiliare Optimizate – 8imo',
    url: 'https://www.youtube.com/playlist?list=PLIrbpSfV7Lh8',
    services: ['production'],
    format: REELS,
    materials: [
      { id: 'jsYAUST34N4', vertical: true },
      { id: 'D9QgwAaLWCA', vertical: true },
      { id: 'EKfApL8pkF4', vertical: true },
      { id: 'dKLCBHfrbds', vertical: true },
    ],
  },
  {
    slug: 'peak-gaming',
    name: 'Peak Gaming',
    url: 'https://youtube.com/shorts/vsulGYjX-vQ',
    services: ['production'],
    format: { ro: 'Reel', en: 'Reel' },
    materials: [{ id: 'vsulGYjX-vQ', vertical: true }],
  },
  {
    slug: 'blues-festival',
    name: 'Blues Festival',
    url: 'https://www.youtube.com/playlist?list=PLeUA_inRrAms',
    services: ['production'],
    format: { ro: 'Reels de eveniment', en: 'Event reels' },
    materials: [
      { id: '9FpXBBDzI4c', vertical: true },
      { id: 'niu-qh6K8bQ', vertical: true },
      { id: 'fpTaGXMCfMs', vertical: true },
    ],
  },
  {
    slug: 'dar-daune',
    name: 'DAR DAUNE',
    url: 'https://www.youtube.com/playlist?list=PLERUHVkNATy4',
    services: ['production'],
    format: REELS,
    materials: [
      { id: '9TPXHM4UPSI', vertical: true },
      { id: 'uF5f_sWRPLA', vertical: true },
      { id: '2dDH4edWbwc', vertical: true },
    ],
  },
  {
    slug: 'busyman',
    name: 'BUSYMAN',
    url: 'https://www.youtube.com/playlist?list=PLDJ70bGNlrcg',
    services: ['production'],
    format: { ro: 'Video de produs', en: 'Product videos' },
    materials: [
      { id: 'luIpEvM3-Qk', vertical: false },
      { id: 'NtttFE48nUY', vertical: false },
      { id: '9EQjEPTGWDM', vertical: false },
      { id: 'L-7fHcF-cZg', vertical: false },
    ],
  },
  {
    slug: 'hotel-continental',
    name: 'Hotel Continental',
    url: 'https://youtube.com/shorts/vcOPNYaNENg',
    services: ['production'],
    format: { ro: 'Reel', en: 'Reel' },
    materials: [{ id: 'vcOPNYaNENg', vertical: true }],
  },
  {
    slug: 'casa-meseriasilor',
    name: 'Casa Meseriașilor',
    url: 'https://www.youtube.com/playlist?list=PLKHIP7sj5TNc',
    services: ['production', 'ads'],
    format: REELS,
    materials: [
      { id: 'eS3bSBPvprg', vertical: true },
      { id: 'yTvg4nNyiIY', vertical: true },
      { id: '7bo0-O0SdCE', vertical: true },
    ],
    need: {
      ro: 'Creșterea notorietății platformei în rândul clienților și al meseriașilor.',
      en: 'Building awareness of the platform among customers and tradespeople.',
    },
    did: {
      ro: 'Am combinat producția de conținut cu administrarea campaniilor publicitare pentru a crește vizibilitatea platformei Casa Meseriașilor.',
      en: 'We combined content production with ad campaign management to grow the visibility of the Casa Meseriașilor platform.',
    },
    caseStudy: {
      headline: {
        value: '410.725',
        label: { ro: 'vizualizări pe Facebook și Instagram', en: 'views on Facebook and Instagram' },
      },
      metrics: [
        { value: '43.054', label: { ro: 'vizualizări organice', en: 'organic views' } },
        { value: '367.671', label: { ro: 'vizualizări din reclame', en: 'views from ads' } },
      ],
      period: { ro: '15 iunie – 31 august 2026', en: '15 June – 31 August 2026' },
      screenshots: [
        { src: 'casa-meseriasilor-facebook.webp', alt: { ro: 'Statistici Facebook Casa Meseriașilor', en: 'Casa Meseriașilor Facebook insights' } },
        { src: 'casa-meseriasilor-instagram.webp', alt: { ro: 'Statistici Instagram Casa Meseriașilor', en: 'Casa Meseriașilor Instagram insights' } },
      ],
    },
  },
];

// ── DICTIONARIES ────────────────────────────────────────────

interface Pillar {
  title: string;
  text: string;
}

interface Step {
  title: string;
  description: string;
}

interface ServiceText {
  title: string;
  description: string;
}

export interface Dictionary {
  meta: { title: string; description: string };
  nav: {
    services: string;
    work: string;
    about: string;
    process: string;
    cta: string;
    toggle: string;
    toggleClose: string;
    langLabel: string;
  };
  hero: {
    eyebrow: string;
    titleLine: string;
    titleItalic: string;
    sub: string;
    primary: string;
    secondary: string;
    scroll: string;
    reel: string[];
    reelLabel: string;
    play: string;
  };
  services: {
    label: string;
    titleLine: string;
    titleItalic: string;
    intro: string;
    items: Record<ServiceKey, ServiceText>;
    cta: string;
  };
  work: {
    label: string;
    titleLine: string;
    titleItalic: string;
    intro: string;
    cardButton: string;
    viewAll: string;
    backHome: string;
    pageTitle: string;
    pageDescription: string;
    need: string;
    did: string;
    materials: string;
    result: string;
    period: string;
    screenshots: string;
    playlistLink: string;
    play: string;
    close: string;
  };
  results: {
    label: string;
    titleLine: string;
    titleItalic: string;
    intro: string;
    cardButton: string;
    proof: string;
    note: string;
  };
  about: {
    label: string;
    titleLine: string;
    titleItalic: string;
    body: string[];
    pillars: Pillar[];
    button: string;
  };
  process: {
    label: string;
    titleLine: string;
    titleItalic: string;
    intro: string;
    steps: Step[];
  };
  contact: {
    label: string;
    titleLine: string;
    titleItalic: string;
    intro: string;
    emailLabel: string;
    phoneLabel: string;
    whatsappLabel: string;
    fields: {
      name: string;
      email: string;
      phone: string;
      company: string;
      optional: string;
      service: string;
      servicePlaceholder: string;
      serviceOther: string;
      message: string;
      messagePlaceholder: string;
    };
    submit: string;
    sending: string;
    success: string;
    error: string;
    required: string;
    invalidEmail: string;
  };
  footer: {
    tagline: string;
    sub: string;
    rights: string;
    contact: string;
  };
}

const ro: Dictionary = {
  meta: {
    title: 'EVIO Production | Agenție de marketing și producție video',
    description:
      'Strategie de comunicare, conținut video și foto, administrare social media și campanii publicitare pentru afacerea ta.',
  },
  nav: {
    services: 'Servicii',
    work: 'Portofoliu',
    about: 'Despre noi',
    process: 'Cum lucrăm',
    cta: 'Discută cu noi',
    toggle: 'Deschide meniul',
    toggleClose: 'Închide meniul',
    langLabel: 'Limba site-ului',
  },
  hero: {
    eyebrow: 'Agenție de marketing · Producție video',
    titleLine: 'Marketing și conținut',
    titleItalic: 'pentru afacerea ta.',
    sub: 'Creăm conținut video și foto, administrăm comunicarea pe social media și gestionăm campanii de promovare, pornind de la obiectivele afacerii tale.',
    primary: 'Vezi proiectele',
    secondary: 'Discută cu noi',
    scroll: 'Descoperă mai mult',
    reel: ['MARKETING', 'CONȚINUT', 'PRODUCȚIE', 'SOCIAL MEDIA', 'CAMPANII', 'BRAND'],
    reelLabel: 'Din lucrările recente',
    play: 'Redă clipul',
  },
  services: {
    label: 'Servicii',
    titleLine: 'Cum te putem',
    titleItalic: 'ajuta.',
    intro:
      'Putem prelua toată comunicarea afacerii tale sau doar partea de care ai nevoie acum. Fiecare colaborare pornește de la obiectivele tale.',
    items: {
      strategy: {
        title: 'Strategie și comunicare',
        description:
          'Stabilim împreună obiectivele, publicul și mesajele, apoi le transformăm într-un plan de comunicare pe care îl urmărim lună de lună.',
      },
      production: {
        title: 'Producție video și foto',
        description:
          'Reels, prezentări de firmă, produse, evenimente și reclame. Ne ocupăm de concept, filmare, fotografie și montaj.',
      },
      social: {
        title: 'Administrare social media',
        description:
          'Planificăm postările, scriem textele, publicăm și gestionăm conturile, astfel încât prezența ta online să rămână constantă.',
      },
      ads: {
        title: 'Campanii publicitare',
        description:
          'Configurăm și administrăm campaniile plătite, testăm variante de mesaj și material și îți raportăm clar ce au adus.',
      },
      design: {
        title: 'Design grafic',
        description:
          'Materiale pentru comunicarea online și offline: postări, bannere, afișe, flyere și alte elemente de identitate vizuală.',
      },
      web: {
        title: 'Website-uri',
        description:
          'Site-uri de prezentare și pagini dedicate campaniilor, ușor de parcurs pe telefon și legate de restul comunicării tale.',
      },
    },
    cta: 'Discută cu noi despre afacerea ta',
  },
  work: {
    label: 'Proiecte',
    titleLine: 'Clienți și',
    titleItalic: 'proiecte.',
    intro:
      'Câteva dintre afacerile cu care lucrăm. Deschide o colaborare ca să vezi ce am realizat și o parte din materiale.',
    cardButton: 'Vezi colaborarea',
    viewAll: 'Vezi toate proiectele',
    backHome: 'Înapoi la pagina principală',
    pageTitle: 'Clienți și proiecte | EVIO Production',
    pageDescription:
      'Afacerile cu care lucrează EVIO Production și materialele realizate pentru ele: conținut video și foto, social media și campanii.',
    need: 'Ce avea nevoie clientul',
    did: 'Ce a făcut EVIO',
    materials: 'Materiale',
    result: 'Rezultate',
    period: 'Perioadă',
    screenshots: 'Capturi din Meta Business Suite',
    playlistLink: 'Vezi selecția completă pe YouTube',
    play: 'Redă',
    close: 'Închide',
  },
  results: {
    label: 'Rezultate',
    titleLine: 'Rezultate din',
    titleItalic: 'colaborările noastre.',
    intro:
      'Patru exemple de conținut organic și promovare plătită, cu cifre din conturile clienților.',
    cardButton: 'Vezi proiectul',
    proof: 'Dovezi: capturi din Meta Business Suite',
    note: 'Cifrele sunt vizualizări la nivelul conturilor, raportate de Meta pentru perioada indicată, nu persoane unice sau vânzări. Procentele compară cu perioada anterioară de aceeași durată.',
  },
  about: {
    label: 'Despre noi',
    titleLine: 'Merită să fii',
    titleItalic: 'relevant!',
    body: [
      'EVIO Production este o agenție de marketing cu echipă proprie de producție video și foto. Lucrăm cu afaceri care vor să comunice constant online și au nevoie de un partener care să se ocupe de tot drumul, de la plan până la publicare și promovare.',
      'Pentru că filmăm, montăm și administrăm comunicarea în aceeași echipă, materialele ajung mai repede online, iar campaniile pornesc de la conținut făcut special pentru ele.',
    ],
    pillars: [
      { title: 'Strategie', text: 'Plan de comunicare construit pe obiectivele tale.' },
      { title: 'Producție', text: 'Echipă proprie de filmare, fotografie și montaj.' },
      { title: 'Promovare', text: 'Social media și campanii administrate de noi.' },
    ],
    button: 'Discută cu noi',
  },
  process: {
    label: 'Cum lucrăm',
    titleLine: 'Cum lucrăm',
    titleItalic: 'împreună.',
    intro: 'O colaborare de marketing are cinci etape, pe care le reluăm în fiecare lună.',
    steps: [
      {
        title: 'Planificare',
        description:
          'Discutăm despre afacerea ta, public și obiective. Stabilim canalele, mesajele și un calendar de conținut pentru perioada următoare.',
      },
      {
        title: 'Producție',
        description:
          'Filmăm, fotografiem și realizăm materialele grafice după planul agreat, apoi pregătim fiecare variantă pentru platforma pe care apare.',
      },
      {
        title: 'Publicare',
        description:
          'Programăm postările, scriem textele și răspundem comunității, astfel încât conturile tale să rămână active.',
      },
      {
        title: 'Promovare',
        description:
          'Lansăm campaniile plătite către publicul potrivit, testăm mesaje și materiale și direcționăm bugetul spre ce funcționează.',
      },
      {
        title: 'Evaluarea rezultatelor',
        description:
          'Îți prezentăm cifrele importante din perioada analizată și stabilim împreună ce păstrăm și ce schimbăm în etapa următoare.',
      },
    ],
  },
  contact: {
    label: 'Contact',
    titleLine: 'Hai să discutăm despre',
    titleItalic: 'afacerea ta.',
    intro:
      'Spune-ne pe scurt cu ce se ocupă afacerea ta și de ce ai nevoie. Revenim cu o propunere de colaborare sau cu câteva întrebări ca să o putem pregăti.',
    emailLabel: 'Email',
    phoneLabel: 'Telefon',
    whatsappLabel: 'WhatsApp',
    fields: {
      name: 'Numele tău',
      email: 'Adresa de email',
      phone: 'Telefon',
      company: 'Companie',
      optional: 'opțional',
      service: 'Cu ce te putem ajuta?',
      servicePlaceholder: 'Alege un serviciu',
      serviceOther: 'Mai multe servicii / Nu sunt sigur încă',
      message: 'Despre afacerea ta',
      messagePlaceholder: 'Ce vrei să promovezi și ce obiectiv ai?',
    },
    submit: 'Trimite mesajul',
    sending: 'Se trimite…',
    success: 'Mulțumim! Mesajul tău a fost trimis. Revenim către tine cât mai curând.',
    error: 'Mesajul nu a putut fi trimis. Te rugăm să încerci din nou.',
    required: 'Te rugăm să completezi acest câmp.',
    invalidEmail: 'Introdu o adresă de email validă.',
  },
  footer: {
    tagline: 'Marketing și conținut pentru afacerea ta.',
    sub: 'Agenție de marketing și producție video.',
    rights: 'Toate drepturile rezervate.',
    contact: 'Contact',
  },
};

const en: Dictionary = {
  meta: {
    title: 'EVIO Production | Marketing Agency & Video Production',
    description:
      'Communication strategy, video and photo content, social media management, and ad campaigns for your business.',
  },
  nav: {
    services: 'Services',
    work: 'Portfolio',
    about: 'About us',
    process: 'How we work',
    cta: 'Talk to us',
    toggle: 'Open menu',
    toggleClose: 'Close menu',
    langLabel: 'Site language',
  },
  hero: {
    eyebrow: 'Marketing agency · Video production',
    titleLine: 'Marketing and content',
    titleItalic: 'for your business.',
    sub: 'We create video and photo content, manage your social media, and run promotional campaigns, starting from your business goals.',
    primary: 'View projects',
    secondary: 'Talk to us',
    scroll: 'Explore more',
    reel: ['MARKETING', 'CONTENT', 'PRODUCTION', 'SOCIAL MEDIA', 'CAMPAIGNS', 'BRAND'],
    reelLabel: 'From our recent work',
    play: 'Play video',
  },
  services: {
    label: 'Services',
    titleLine: 'How we',
    titleItalic: 'can help.',
    intro:
      'We can take over all of your business communication or just the part you need right now. Every collaboration starts from your goals.',
    items: {
      strategy: {
        title: 'Strategy & communication',
        description:
          'Together we define goals, audience, and messages, then turn them into a communication plan we follow month by month.',
      },
      production: {
        title: 'Video & photo production',
        description:
          'Reels, company presentations, products, events, and ads. We handle the concept, filming, photography, and editing.',
      },
      social: {
        title: 'Social media management',
        description:
          'We plan posts, write the copy, publish, and manage your accounts so your online presence stays consistent.',
      },
      ads: {
        title: 'Ad campaigns',
        description:
          'We set up and manage paid campaigns, test message and creative variations, and report clearly on what they delivered.',
      },
      design: {
        title: 'Graphic design',
        description:
          'Materials for online and offline communication: posts, banners, posters, flyers, and other visual identity elements.',
      },
      web: {
        title: 'Websites',
        description:
          'Presentation websites and campaign landing pages, easy to use on a phone and connected to the rest of your communication.',
      },
    },
    cta: 'Talk to us about your business',
  },
  work: {
    label: 'Projects',
    titleLine: 'Clients and',
    titleItalic: 'projects.',
    intro:
      'Some of the businesses we work with. Open a collaboration to see what we did and some of the work.',
    cardButton: 'View collaboration',
    viewAll: 'View all projects',
    backHome: 'Back to home',
    pageTitle: 'Clients and projects | EVIO Production',
    pageDescription:
      'The businesses EVIO Production works with and the work created for them: video and photo content, social media, and campaigns.',
    need: 'What the client needed',
    did: 'What EVIO did',
    materials: 'Work',
    result: 'Results',
    period: 'Period',
    screenshots: 'Meta Business Suite screenshots',
    playlistLink: 'Watch the full selection on YouTube',
    play: 'Play',
    close: 'Close',
  },
  results: {
    label: 'Results',
    titleLine: 'Results from',
    titleItalic: 'our collaborations.',
    intro: 'Four examples of organic content and paid promotion, with figures from our clients’ accounts.',
    cardButton: 'View project',
    proof: 'Proof: Meta Business Suite screenshots',
    note: 'Figures are account-level views reported by Meta for the stated period, not unique people or sales. Percentages compare with the previous period of the same length.',
  },
  about: {
    label: 'About us',
    titleLine: 'Your brand',
    titleItalic: 'deserves to matter.',
    body: [
      'EVIO Production is a marketing agency with its own video and photo production team. We work with businesses that want to communicate consistently online and need a partner to handle the whole process, from planning to publishing and promotion.',
      'Because filming, editing, and communication management happen in the same team, content goes live faster and campaigns start from material made specifically for them.',
    ],
    pillars: [
      { title: 'Strategy', text: 'A communication plan built on your goals.' },
      { title: 'Production', text: 'Our own filming, photography, and editing team.' },
      { title: 'Promotion', text: 'Social media and campaigns managed by us.' },
    ],
    button: 'Talk to us',
  },
  process: {
    label: 'How we work',
    titleLine: 'How we',
    titleItalic: 'work together.',
    intro: 'A marketing collaboration has five stages, which we repeat every month.',
    steps: [
      {
        title: 'Planning',
        description:
          'We talk about your business, audience, and goals. We agree on channels, messages, and a content calendar for the coming period.',
      },
      {
        title: 'Production',
        description:
          'We film, photograph, and design the materials according to the plan, then prepare each version for the platform it will appear on.',
      },
      {
        title: 'Publishing',
        description:
          'We schedule posts, write the copy, and reply to your community so your accounts stay active.',
      },
      {
        title: 'Promotion',
        description:
          'We launch paid campaigns to the right audience, test messages and creatives, and move the budget toward what works.',
      },
      {
        title: 'Reviewing results',
        description:
          'We walk you through the key numbers for the period and decide together what to keep and what to change next.',
      },
    ],
  },
  contact: {
    label: 'Contact',
    titleLine: 'Let’s talk about',
    titleItalic: 'your business.',
    intro:
      'Tell us briefly what your business does and what you need. We’ll come back with a collaboration proposal or a few questions to help us prepare one.',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    whatsappLabel: 'WhatsApp',
    fields: {
      name: 'Your name',
      email: 'Email address',
      phone: 'Phone number',
      company: 'Company',
      optional: 'optional',
      service: 'How can we help?',
      servicePlaceholder: 'Select a service',
      serviceOther: 'Several services / Not sure yet',
      message: 'About your business',
      messagePlaceholder: 'What would you like to promote, and what is your goal?',
    },
    submit: 'Send message',
    sending: 'Sending…',
    success: 'Thank you! Your message has been sent. We’ll get back to you as soon as possible.',
    error: 'Your message could not be sent. Please try again.',
    required: 'Please complete this field.',
    invalidEmail: 'Please enter a valid email address.',
  },
  footer: {
    tagline: 'Marketing and content for your business.',
    sub: 'Marketing agency and video production.',
    rights: 'All rights reserved.',
    contact: 'Contact',
  },
};

export const dictionaries: Record<Lang, Dictionary> = { ro, en };
