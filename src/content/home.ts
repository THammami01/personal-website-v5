import type { StaticImageData } from 'next/image';
import type { Localized } from '@/i18n/locales';
import apolloBadge from '@/images/badges/apollo-graph-developer.webp';
import awsBadge from '@/images/badges/aws-developer.webp';
import googleCloudBadge from '@/images/badges/google-cloud-engineer.webp';
import mongoDbBadge from '@/images/badges/mongodb-developer.webp';
import upworkBadge from '@/images/badges/upwork-top-rated-plus.svg';
import bankAlMaghrib from '@/images/logos/bank-al-maghrib.webp';
import berexia from '@/images/logos/berexia.webp';
import cegidDataLab from '@/images/logos/cegid-data-lab.webp';
import myUnisoft from '@/images/logos/myunisoft.svg';
import stationF from '@/images/logos/station-f.svg';
import toyotaRacing from '@/images/logos/toyota-racing.svg';
import adrienRaynal from '@/images/testimonials/adrien-raynal.webp';
import alexisDana from '@/images/testimonials/alexis-dana.webp';
import aliMoufakkir from '@/images/testimonials/ali-moufakkir.webp';
import amineGhadhab from '@/images/testimonials/amine-ghadhab.webp';
import andreaPersico from '@/images/testimonials/andrea-persico.webp';
import annaBurdanova from '@/images/testimonials/anna-burdanova.webp';
import arbiJouini from '@/images/testimonials/arbi-jouini.webp';
import josephGiordano from '@/images/testimonials/joseph-giordano.webp';
import tahaBoulehmi from '@/images/testimonials/taha-boulehmi.webp';

// Facts from BRIEF.md section 5, Tarek's resume and the testimonials and credentials of v1.
// TODO(tarek): proofread. Every German string in this file is an unreviewed draft.

/** One client of a grouped entry, on its own dated line. */
export interface Client {
  period: string;
  name: string;
  what: string;
}

export interface ExperienceEntry {
  period: string;
  org: string;
  what: string;
  role: string;
  /** Slug of the case study about this role, if there is one. */
  caseStudy?: string;
  clients?: readonly Client[];
}

export interface Degree {
  name: string;
  school: string;
  completed: string;
  /** Text, not a link: the documents carry personal data. */
  proof: string;
}

export interface Certificate {
  name: string;
  issued: string;
  /** Public verification page. */
  verifyUrl: string;
  /** The issuer's own artwork, unaltered. Only Upwork's is our own drawing (see docs/design.md). */
  badge: StaticImageData;
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  photo: StaticImageData;
}

/** The page draws only the shape of the image, in the text colour. */
export interface Logo {
  name: string;
  image: StaticImageData;
  /** Drawn width in px. Set by eye, so that all logos look equally large. */
  width: number;
}

/** Organizations of one engagement, and how they relate. Companies only: roles live in Experience. */
export interface Collaboration {
  logos: readonly Logo[];
  setup: string;
}

export interface SideProject {
  name: string;
  kind: string;
  what: string;
  stack: readonly string[];
  links: readonly { label: string; href: string }[];
}

export interface HomeContent {
  hero: {
    first: string;
    last: string;
    role: string;
    lead: string;
    openTo: string;
    available: string;
  };
  workedWith: readonly Collaboration[];
  sideProject: SideProject;
  howIWork: readonly string[];
  experience: readonly ExperienceEntry[];
  testimonials: readonly Testimonial[];
  degree: Degree;
  certificates: readonly Certificate[];
  facts: {
    openTo: string;
    available: string;
    permit: string;
    languages: string;
    references: string;
  };
}

/**
 * Quoted word for word, in English on both pages. Wide screens show three per row, so quotes of
 * similar length stand together, the ones that fit without "Read more" first.
 */
const testimonials: readonly Testimonial[] = [
  {
    quote:
      'Tarek did a very good job. Very available, very accurate. Will work with him in the future!',
    name: 'Alexis Dana',
    title: 'Data Analyst & Project Manager, JPME',
    photo: alexisDana,
  },
  {
    quote:
      'Exceptional quality of work and extremely receptive to all requirements. Tarek was also able to work very well on a tight timeline.',
    name: 'Joseph Giordano',
    title: 'CEO, Nexaura Technologies Inc.',
    photo: josephGiordano,
  },
  {
    quote: 'Excellent collaboration and great work completed within a critical deadline.',
    name: 'Ali Moufakkir',
    title: 'Project Manager, Berexia Digital',
    photo: aliMoufakkir,
  },
  {
    quote:
      'I had the chance to work with Tarek and would definitely recommend it. Tarek is extremely prepared and hard working. He delivered on all projects always adding value and using his own creativity/ideas to improve the outcome. Im looking forward to working with him again in the future!',
    name: 'Andrea Persico',
    title: 'Partner Manager, Freshworks',
    photo: andreaPersico,
  },
  {
    quote:
      'Tarek is a great overall software engineer and brought important skills in our project. He is very conscientious. You can be sure that he will deliver his tasks as described and expected by the project manager. He is also very autonomous and can make some research on his own for technical decision-making.',
    name: 'Adrien Raynal',
    title: 'Product & Project Manager, MyUnisoft',
    photo: adrienRaynal,
  },
  {
    quote:
      'I worked with Tarek on three IT projects, all very different from one another. Despite being a junior developer at the time, Tarek was highly experienced, proactive, dynamic, and above all, extremely meticulous. No detail escaped him—at times, I even felt like I had forgotten to write half of the specifications! Tarek is quick and efficient, and I highly recommend him!',
    name: 'Amine Ghadhab, PMP',
    title: 'CEO, Prominos SAS',
    photo: amineGhadhab,
  },
  {
    quote:
      "Tarek was an integral part of the Bookme project as a solo software engineer. His technical expertise and dedication were instrumental in building and improving key features. His ability to collaborate effectively and deliver high-quality work consistently contributed significantly to the project's success. It was a pleasure working with him, and I highly recommend him for any future endeavors.",
    name: 'Taha Boulehmi',
    title: 'CEO, Bookme.fans',
    photo: tahaBoulehmi,
  },
  {
    quote:
      "I recommend Tarek, an exceptionally talented software developer. Throughout his time on our team, he demonstrated not only impressive technical skills but also a deep dedication to delivering outstanding results... It's been a pleasure to work with him, and I know he'll make a powerful impact wherever he goes next. I highly recommend Tarek to any organization looking for a skilled software developer.",
    name: 'Arbi Jouini',
    title: 'CEO, Hortensia',
    photo: arbiJouini,
  },
  {
    quote:
      'I had the privilege of collaborating with Tarek on a freelance project, and I wholeheartedly recommend him as an outstanding web developer and an exceptional team player. During our time working together, Tarek showcased an unparalleled commitment to excellence in his role as a web developer and was always many steps ahead of the team in his perfect technical expertise and had a kind heart to help others...',
    name: 'Anna Burdanova',
    title: 'Freelance Developer',
    photo: annaBurdanova,
  },
];

// Next.js types SVG imports as `any`, hence the assertions.
const logos = {
  toyota: [{ name: 'Toyota Racing', image: toyotaRacing as StaticImageData, width: 210 }],
  stationF: [
    { name: 'MyUnisoft', image: myUnisoft as StaticImageData, width: 110 },
    { name: 'Cegid Data Lab', image: cegidDataLab, width: 120 },
    { name: 'Station F', image: stationF as StaticImageData, width: 98 },
  ],
  centralBank: [
    { name: 'Bank Al-Maghrib', image: bankAlMaghrib, width: 100 },
    { name: 'Berexia', image: berexia, width: 88 },
  ],
} satisfies Record<string, readonly Logo[]>;

const certificates: readonly Certificate[] = [
  {
    name: 'AWS Certified Developer, Associate',
    issued: '10.11.2025',
    verifyUrl: 'https://www.credly.com/badges/d9d8277f-b5e4-4c9a-b8be-82fac5a0632a',
    badge: awsBadge,
  },
  {
    name: 'Apollo Graph Developer, Associate',
    issued: '18.07.2025',
    verifyUrl:
      'https://www.apollographql.com/tutorials/certifications/bc645d98-2545-4703-9878-a4d81338c929',
    badge: apolloBadge,
  },
  {
    name: 'MongoDB Associate Developer',
    issued: '10.04.2023',
    verifyUrl: 'https://www.credly.com/badges/613e7219-d4ee-4676-a83a-b98171372bb3',
    badge: mongoDbBadge,
  },
  {
    name: 'Google Cloud Associate Cloud Engineer',
    issued: '31.01.2023',
    verifyUrl: 'https://www.credly.com/badges/4422f618-09ad-41d2-a3d6-e3eabfaa716e',
    badge: googleCloudBadge,
  },
];

/** A status, not an exam: it stands last, and the public profile is its proof. */
const upwork = {
  issued: '01/2025',
  verifyUrl: 'https://www.upwork.com/freelancers/~011cd3aa552968151f',
  badge: upworkBadge as StaticImageData,
};

const interline = {
  name: 'Interline',
  website: 'https://builtby.tarekhammami.com/interline',
  stack: ['TypeScript', 'React', 'WXT', 'Supabase'],
  store: 'https://chromewebstore.google.com/detail/interline/fonnmlgnmdaffddpeckmbfpcehhhhbpm',
  source: 'https://github.com/THammami01/interline-captions',
};

export const home: Localized<HomeContent> = {
  en: {
    hero: {
      first: 'Tarek',
      last: 'Hammami',
      role: 'Full-stack engineer in Berlin.',
      lead: "I build data-heavy web platforms with TypeScript, Python and AWS. Most recently: simulation tools for the race engineers at Toyota Racing. Before that: founding engineer at a Station F fintech (Paris, acquired in 2024), and a central bank's sustainability platform.",
      openTo: 'Open to full-time roles in Germany',
      available: 'Available within a month',
    },
    workedWith: [
      { logos: logos.toyota, setup: 'Toyota Racing, via Reventador GmbH' },
      { logos: logos.centralBank, setup: 'Central Bank of Morocco, via Berexia Digital' },
      { logos: logos.stationF, setup: 'MyUnisoft Predict, at Cegid Data Lab / Station F' },
    ],
    sideProject: {
      name: interline.name,
      kind: 'Chrome extension',
      what: "I'm learning German, so I built an extension that shows YouTube captions in up to five languages at once, one line per language. It is free and has been in the Chrome Web Store since 20.12.2026.",
      stack: interline.stack,
      links: [
        { label: 'Website', href: interline.website },
        { label: 'Chrome Web Store', href: interline.store },
        { label: 'Source code', href: interline.source },
      ],
    },
    howIWork: [
      'I document as I build: onboarding guides, migration notes, incident write-ups.',
      'I take test reliability seriously: at Toyota Racing I stabilized the end-to-end test suite.',
      'I own features end to end, from the Python model to the UI.',
    ],
    experience: [
      {
        period: '01/2026 to present',
        org: 'Reventador GmbH, placed at Toyota Racing, Cologne',
        what: 'Setup and simulation tools for the race engineers.',
        role: 'Software Engineer, hybrid',
        caseStudy: 'race-engineering-tools',
      },
      {
        period: '12/2024 to 07/2025',
        org: 'JPME (Eco Smart Invest)',
        what: 'Automated contract flows, recurring data checks and integrations with grid operators for a French renewable electricity provider.',
        role: 'Software Engineer, remote',
      },
      {
        period: '11/2024 to 12/2024',
        org: 'Berexia Digital',
        what: 'Data collection, greenhouse gas measurement and CSR reporting for a sustainability platform built for the Central Bank of Morocco (Bank Al-Maghrib).',
        role: 'Software Engineer, freelance, remote',
      },
      {
        period: '08/2023 to 10/2024',
        org: 'Emersio (now MyUnisoft Predict), Station F, Paris',
        what: 'Forecasting software for accountants and business leaders: accounting data import, KPI dashboards, usage-based billing. Acquired by MyUnisoft in 2024.',
        role: 'Founding engineer, on site',
        caseStudy: 'founding-engineer',
      },
      {
        period: '02/2023 to 02/2026',
        org: 'Freelance',
        what: 'Selected clients, all remote.',
        role: 'Top Rated Plus on Upwork (top 3%)',
        clients: [
          {
            period: '08/2025 to 02/2026',
            name: 'Elevate A/B Testing, US',
            what: 'Billing flows, a ClickHouse ingestion pipeline and a product analytics dashboard for a Shopify A/B testing app.',
          },
          {
            period: '08/2024 to 09/2024',
            name: 'Nexaura Technologies, Canada',
            what: 'An LLM-based tutor for a student platform, with file uploads and video transcripts as context.',
          },
          {
            period: '06/2023 to 05/2024',
            name: 'Microverse, US',
            what: 'Code reviewer: more than 150,000 lines of code reviewed, 50+ developers mentored.',
          },
          {
            period: '02/2023 to 06/2023',
            name: 'Bookme, Sweden',
            what: 'Sole developer of a booking platform for content creators: 1,000+ bookings within a month.',
          },
        ],
      },
      {
        period: '11/2022 to 03/2023',
        org: 'Wecraft, Tunisia',
        what: 'Features and APIs for three projects with 10+ microservices, and a migration from Angular to React.',
        role: 'Full-stack developer, on site',
      },
      {
        period: '08/2021 to 10/2022',
        org: 'Hortensia, Tunisia',
        what: 'Tools for invoicing, project planning and document analysis, plus server administration and mentoring interns.',
        role: 'Software developer',
      },
    ],
    testimonials,
    degree: {
      name: "Master's degree in Open Source Software Engineering",
      school: 'Higher Institute of Computer Science, University of Tunis El Manar',
      completed: '06/2024',
      proof: 'Certificate and ZAB statement on request',
    },
    certificates: [...certificates, { name: 'Upwork Top Rated Plus (top 3%)', ...upwork }],
    facts: {
      openTo: 'Full-time roles in Germany',
      available: 'Within a month',
      permit: 'EU Blue Card, no sponsorship needed',
      languages: 'German B1+ (working towards C1), English C1 (IELTS, 07/2025), French, Arabic',
      references: 'Available on request',
    },
  },
  de: {
    hero: {
      first: 'Tarek',
      last: 'Hammami',
      role: 'Full-Stack-Entwickler in Berlin.',
      lead: 'Ich entwickle datenintensive Webplattformen mit TypeScript, Python und AWS. Zuletzt: Simulationstools für die Renningenieure von Toyota Racing. Davor: Founding Engineer bei einem Fintech in der Station F (Paris, 2024 übernommen) und die Nachhaltigkeitsplattform einer Zentralbank.',
      openTo: 'Offen für eine Festanstellung in Deutschland',
      available: 'Innerhalb eines Monats verfügbar',
    },
    workedWith: [
      { logos: logos.toyota, setup: 'Toyota Racing, über Reventador GmbH' },
      { logos: logos.centralBank, setup: 'Marokkanische Zentralbank, über Berexia Digital' },
      { logos: logos.stationF, setup: 'MyUnisoft Predict, bei Cegid Data Lab / Station F' },
    ],
    sideProject: {
      name: interline.name,
      kind: 'Chrome-Erweiterung',
      what: 'Ich lerne Deutsch und habe deshalb eine Erweiterung entwickelt, die YouTube-Untertitel in bis zu fünf Sprachen gleichzeitig zeigt, eine Zeile pro Sprache. Sie ist kostenlos und seit dem 20.12.2026 im Chrome Web Store.',
      stack: interline.stack,
      links: [
        { label: 'Website', href: interline.website },
        { label: 'Chrome Web Store', href: interline.store },
        { label: 'Quellcode', href: interline.source },
      ],
    },
    howIWork: [
      'Ich dokumentiere während der Entwicklung: Onboarding-Leitfäden, Migrationsnotizen, Störungsberichte.',
      'Ich nehme verlässliche Tests ernst: Bei Toyota Racing habe ich die End-to-End-Testsuite stabilisiert.',
      'Ich verantworte Funktionen durchgängig, vom Python-Modell bis zur Oberfläche.',
    ],
    experience: [
      {
        period: 'seit 01/2026',
        org: 'Reventador GmbH, eingesetzt bei Toyota Racing, Köln',
        what: 'Setup- und Simulationstools für die Renningenieure.',
        role: 'Software Engineer, hybrid',
        caseStudy: 'race-engineering-tools',
      },
      {
        period: '12/2024 bis 07/2025',
        org: 'JPME (Eco Smart Invest)',
        what: 'Automatisierte Vertragsabläufe, regelmäßige Datenprüfungen und Schnittstellen zu Netzbetreibern für einen französischen Ökostromanbieter.',
        role: 'Software Engineer, remote',
      },
      {
        period: '11/2024 bis 12/2024',
        org: 'Berexia Digital',
        what: 'Datenerfassung, Messung von Treibhausgasen und CSR-Berichte für eine Nachhaltigkeitsplattform der marokkanischen Zentralbank (Bank Al-Maghrib).',
        role: 'Software Engineer, freiberuflich, remote',
      },
      {
        period: '08/2023 bis 10/2024',
        org: 'Emersio (heute MyUnisoft Predict), Station F, Paris',
        what: 'Prognosesoftware für Buchhaltung und Geschäftsführung: Import von Buchhaltungsdaten, KPI-Dashboards, nutzungsbasierte Abrechnung. 2024 von MyUnisoft übernommen.',
        role: 'Founding Engineer, vor Ort',
        caseStudy: 'founding-engineer',
      },
      {
        period: '02/2023 bis 02/2026',
        org: 'Freiberuflich',
        what: 'Ausgewählte Kunden, alle remote.',
        role: 'Top Rated Plus auf Upwork (Top 3 %)',
        clients: [
          {
            period: '08/2025 bis 02/2026',
            name: 'Elevate A/B Testing, USA',
            what: 'Abrechnung, eine ClickHouse-Datenpipeline und ein Dashboard für Produktanalysen in einer Shopify-App für A/B-Tests.',
          },
          {
            period: '08/2024 bis 09/2024',
            name: 'Nexaura Technologies, Kanada',
            what: 'Ein LLM-basierter Tutor für eine Studierendenplattform, mit Datei-Uploads und Videotranskripten als Kontext.',
          },
          {
            period: '06/2023 bis 05/2024',
            name: 'Microverse, USA',
            what: 'Code-Reviewer: mehr als 150.000 Zeilen Code geprüft, 50+ Entwickler als Mentor begleitet.',
          },
          {
            period: '02/2023 bis 06/2023',
            name: 'Bookme, Schweden',
            what: 'Alleiniger Entwickler einer Buchungsplattform für Content Creator: 1.000+ Buchungen innerhalb eines Monats.',
          },
        ],
      },
      {
        period: '11/2022 bis 03/2023',
        org: 'Wecraft, Tunesien',
        what: 'Funktionen und APIs für drei Projekte mit 10+ Microservices, dazu eine Migration von Angular zu React.',
        role: 'Full-Stack-Entwickler, vor Ort',
      },
      {
        period: '08/2021 bis 10/2022',
        org: 'Hortensia, Tunesien',
        what: 'Werkzeuge für Rechnungen, Projektplanung und Dokumentenanalyse, dazu Serveradministration und die Betreuung von Praktikanten.',
        role: 'Softwareentwickler',
      },
    ],
    testimonials,
    degree: {
      name: 'Master in Open Source Software Engineering',
      school: 'Hochschulinstitut für Informatik, Universität Tunis El Manar',
      completed: '06/2024',
      proof: 'Nachweis und ZAB-Zeugnisbewertung auf Anfrage',
    },
    certificates: [...certificates, { name: 'Upwork Top Rated Plus (Top 3 %)', ...upwork }],
    facts: {
      openTo: 'Festanstellung in Deutschland',
      available: 'Innerhalb eines Monats',
      permit: 'Blaue Karte EU, kein Visumsponsoring nötig',
      languages:
        'Deutsch B1+ (auf dem Weg zu C1), Englisch C1 (IELTS, 07/2025), Französisch, Arabisch',
      references: 'Auf Anfrage',
    },
  },
};
