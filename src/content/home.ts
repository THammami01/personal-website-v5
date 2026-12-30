import type { StaticImageData } from 'next/image';
import type { Localized } from '@/i18n/locales';
import type { Fact } from './placeholder';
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
  place?: string;
  org: string;
  role: string;
  what?: string;
  bullets?: readonly string[];
  /** Technologies, the same in both languages. */
  stack?: string;
  /** Slug of the case study about this role, if there is one. */
  caseStudy?: string;
  clients?: readonly Client[];
}

/** One line of the CV's volunteering section. */
export interface VolunteeringEntry {
  period: string;
  place: string;
  org: string;
  role: string;
  what: string;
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

/** The projects have a website of their own, so the card needs only a text and one link. */
export interface SideProjects {
  title: string;
  kind: string;
  what: string;
  /** The title also says "selling software", so the card has to say what was sold. */
  sold: Fact;
}

interface WorkPart {
  name: string;
  text: string;
}

type FourParts = readonly [WorkPart, WorkPart, WorkPart, WorkPart];

/** A rule from racing, drawn as a graph, the four steps along it, and how AI agents fit in. */
export interface WayOfWorking {
  rule: string;
  why: string;
  /** Labels in the graph: the axis, the grey line and the dotted line. */
  graph: { speed: string; late: string; ai: string };
  /** One step at each point of the graph. */
  steps: FourParts;
  /** One part below each step. */
  ai: { title: string; parts: FourParts };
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
  sideProjects: SideProjects;
  howIWork: WayOfWorking;
  experience: readonly ExperienceEntry[];
  volunteering: readonly VolunteeringEntry[];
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

const stack = {
  toyota:
    'TypeScript, Angular, React, Nx, Plotly.js, Python, Oracle, AWS (Lambda, EKS, CDK), Docker, Cypress',
  elevate:
    'TypeScript, React, Next.js, Node.js, Python, FastAPI, MySQL, ClickHouse, GraphQL, AWS, Docker',
  jpme: 'TypeScript, React, Next.js, Node.js, Prisma, PostgreSQL, Python, Docker, GitHub Actions',
  berexia: 'TypeScript, Angular, Python, Django REST, MongoDB, Docker, Azure',
  emersio:
    'TypeScript, Angular, Python, Django REST, PostgreSQL, Redis, Celery, Docker, AWS, Stripe',
  wecraft:
    'Java (Quarkus), TypeScript, React, Angular, PostgreSQL, Kubernetes, GitLab CI, Google Cloud',
  hortensia: 'TypeScript, React, Node.js, Python, Django REST, MongoDB, Neo4j, Electron',
};

/** A status, not an exam: it stands last, and the public profile is its proof. */
const upwork = {
  issued: '01/2025',
  verifyUrl: 'https://www.upwork.com/freelancers/~011cd3aa552968151f',
  badge: upworkBadge as StaticImageData,
};

export const home: Localized<HomeContent> = {
  en: {
    hero: {
      first: 'Tarek',
      last: 'Hammami',
      role: 'Full-stack engineer in Berlin.',
      lead: 'I build data-heavy web platforms with TypeScript, Python and AWS. Most recently: setup and simulation tools for the race engineers at Toyota Racing. Before that: founding engineer at a Station F fintech (Paris, acquired in 2024), and a sustainability platform for a central bank.',
      openTo: 'Open to full-time roles in Germany',
      available: 'Available within a month',
    },
    workedWith: [
      { logos: logos.toyota, setup: 'Toyota Racing, via Reventador GmbH' },
      { logos: logos.centralBank, setup: 'Central Bank of Morocco, via Berexia Digital' },
      { logos: logos.stationF, setup: 'MyUnisoft Predict, at Cegid Data Lab / Station F' },
    ],
    sideProjects: {
      title: 'Building side projects and selling software',
      kind: 'Extensions for Chrome and VS Code',
      what: "I build tools for problems that keep coming up in software I use often. I'm learning German, so one of them shows YouTube captions in several languages at once.",
      sold: { placeholder: 'one sentence on the software I sold' },
    },
    howIWork: {
      rule: 'Brake early, accelerate early.',
      why: "In racing, that makes you faster on the straight. In software, changes are cheapest before the code exists. That's where I take my time. After that I ship often.",
      graph: { speed: 'Speed', late: 'Brake late', ai: 'With AI' },
      steps: [
        {
          name: 'Scope',
          text: 'What does the user need, and what can we leave out?',
        },
        {
          name: 'Decide',
          text: 'I settle the trade-offs before I write code.',
        },
        {
          name: 'Ship',
          text: 'I take responsibility beyond my own code, up to the servers and the releases.',
        },
        {
          name: 'Hand over',
          text: 'No project should depend on me alone, so I document and mentor.',
        },
      ],
      ai: {
        title: 'AI agents make me faster. The responsibility stays with me.',
        parts: [
          {
            name: 'Explain',
            text: 'I give the agent the full context: the goal, the limits, and the standards in a preset configuration.',
          },
          {
            name: 'Plan and iterate',
            text: 'I approve the plan before an agent writes code, then iterate until the goal is reached.',
          },
          {
            name: 'Automate',
            text: 'I automate most of the work and edit by hand where it makes sense.',
          },
          {
            name: 'Review',
            text: "I check the result against the team's coding standards, so peers can review and accept it without hassle.",
          },
        ],
      },
    },
    experience: [
      {
        period: '01/2026 to present',
        place: 'Hybrid, Germany',
        org: 'Reventador GmbH, placed at Toyota Racing',
        role: 'Software Engineer',
        what: 'Web platform where race engineers configure setups and run simulations.',
        bullets: [
          'Built the laptime KPI pipeline end to end: Parquet export from the Python models, aggregation on AWS, linked tables and plots (scatter matrix, parallel coordinates).',
          'Built the McLaren ATLAS (SSN2) export: a CLI converter run for every simulation task.',
          'Integrated HH Data Management and rebuilt setup selection for scale: paginated, sortable API, run-filtered picker, ballast-sheet PDFs per run.',
          'Modernized the setup editor and data visualizer: dual Y-axes, multi-channel plots, setup comparison, virtual scrolling that ended UI freezes.',
          'Traced export failures in CloudWatch, extended the Cypress end-to-end tests, and took releases from dev through QA to prod.',
        ],
        stack: stack.toyota,
        caseStudy: 'race-engineering-tools',
      },
      {
        period: '08/2025 to 02/2026',
        place: 'Remote, US',
        org: 'Elevate A/B Testing',
        role: 'Software Engineer',
        what: 'Shopify app that lets merchants run A/B tests.',
        bullets: [
          'Built a ClickHouse ingestion pipeline (events, orders, line items) with schema validation and batch inserts, and a dashboard for product analytics.',
          'Reworked billing: trials, promo codes, plan upgrades and downgrades.',
          'Added a pause function and theme duplication, so that experiments survive an app reinstall, and a preview bar that shows the live variants.',
        ],
        stack: stack.elevate,
      },
      {
        period: '12/2024 to 07/2025',
        place: 'Remote, France',
        org: 'JPME (Eco Smart Invest)',
        role: 'Software Engineer',
        what: 'Platform of a French renewable electricity provider.',
        bullets: [
          'Automated B2B and B2C contract flows: quotations, payments, scheduling.',
          'Integrated REST and SOAP APIs (Enedis, Haulogy, DocuSign, Pennylane, Creditsafe) and the SFTP data exchange with three grid operators.',
          'Set up recurring data checks with database updates and Slack alerts.',
          'Built partner APIs and OCR-based document tools.',
          'Improved dashboards, KPIs, monitoring, search and CRUD modules.',
          'Secured sensitive data with encryption, optimized caching and database structure.',
          'Led code reviews, bug fixes and workflow improvements.',
        ],
        stack: stack.jpme,
      },
      {
        period: '11/2024 to 12/2024',
        place: 'Remote, France',
        org: 'Berexia Digital, for the Central Bank of Morocco',
        role: 'Software Engineer',
        what: "Platform that monitors the bank's environmental impact.",
        bullets: [
          'Joined the team to help meet a tight deadline after project delays.',
          'Built modules for data collection and greenhouse gas measurement, and customizable CSR reports aligned with GRI and CSRD.',
        ],
        stack: stack.berexia,
      },
      {
        period: '08/2023 to 10/2024',
        place: 'On site, France',
        org: 'Emersio (now MyUnisoft Predict), Station F',
        role: 'Founding Engineer',
        what: 'Forecasting software for accountants, acquired by MyUnisoft in 2024.',
        bullets: [
          'Built the import, mapping and storage of French accounting files (FEC).',
          'Built KPI dashboards, simulations and forecasts with custom AI models (UbiOps).',
          'Rebuilt the front end in Angular and automated the releases (GitHub Actions).',
          'Led the AWS migration to an auto-scaling setup: better uptime, lower latency.',
          'Integrated usage-based billing (Stripe), including free and trial plans.',
          'Set up the onboarding process and wrote the internal documentation.',
        ],
        stack: stack.emersio,
        caseStudy: 'founding-engineer',
      },
      {
        period: '05/2022 to 09/2024',
        org: 'Freelance clients',
        role: 'Upwork Top Rated Plus (top 3%)',
        clients: [
          {
            period: '08/2024 to 09/2024',
            name: 'Nexaura Technologies, Canada',
            what: 'LLM-based tutor for a student platform, with file uploads and video transcripts as context.',
          },
          {
            period: '06/2023 to 05/2024',
            name: 'Microverse, US',
            what: 'Code reviewer: 150,000+ lines reviewed, 50+ developers mentored.',
          },
          {
            period: '02/2023 to 06/2023',
            name: 'Bookme, Sweden',
            what: 'Sole developer of a booking platform for content creators: 1,000+ bookings within a month.',
          },
          {
            period: '05/2022 to 06/2022',
            name: 'ShopiApps OÜ, Estonia',
            what: 'Chrome extension developer: mainly PriceHero, which lets shoppers buy dropshipped products from the original seller, about 20% cheaper.',
          },
        ],
      },
      {
        period: '11/2022 to 03/2023',
        place: 'On site, Tunisia',
        org: 'Wecraft',
        role: 'Full-Stack Developer',
        what: 'Features and APIs for three projects (10+ microservices), Angular to React migration, messaging with Kafka, schema migration scripts, TDD with 80%+ coverage.',
        stack: stack.wecraft,
      },
      {
        period: '08/2021 to 10/2022',
        place: 'Hybrid, Tunisia',
        org: 'Hortensia',
        role: 'Software Developer',
        what: 'Tools for invoicing, project planning and document analysis, including a desktop app that maps medical data as a graph, plus server administration and mentoring interns.',
        stack: stack.hortensia,
      },
    ],
    volunteering: [
      {
        period: '2023 to 2024',
        place: 'Remote, Switzerland',
        org: 'Open Source Economy',
        role: 'Open Source Contributor',
        what: 'Built developer tools (chatbots, server automation), reported bugs, helped newcomers.',
      },
      {
        period: '05/2023 to 06/2023',
        place: 'Remote, Nigeria',
        org: 'DevNet (formerly MyTechDev)',
        role: 'MongoDB Technical Instructor',
        what: 'Non-profit partner of MongoDB. Prepared students in West Africa for the DBA and developer certifications: training, Q&A, code examples in Python, Java and Node.js.',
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
      lead: 'Ich entwickle datenintensive Webplattformen mit TypeScript, Python und AWS. Zuletzt: Setup- und Simulationstools für die Renningenieure von Toyota Racing. Davor: Founding Engineer bei einem Fintech in der Station F (Paris, 2024 übernommen) und eine Nachhaltigkeitsplattform für eine Zentralbank.',
      openTo: 'Offen für eine Festanstellung in Deutschland',
      available: 'Innerhalb eines Monats verfügbar',
    },
    workedWith: [
      { logos: logos.toyota, setup: 'Toyota Racing, über Reventador GmbH' },
      { logos: logos.centralBank, setup: 'Marokkanische Zentralbank, über Berexia Digital' },
      { logos: logos.stationF, setup: 'MyUnisoft Predict, bei Cegid Data Lab / Station F' },
    ],
    sideProjects: {
      title: 'Eigene Projekte entwickeln und Software verkaufen',
      kind: 'Erweiterungen für Chrome und VS Code',
      what: 'Ich entwickle Werkzeuge für Probleme, die mir in häufig genutzter Software immer wieder begegnen. Ich lerne Deutsch, deshalb zeigt eines davon YouTube-Untertitel in mehreren Sprachen gleichzeitig.',
      sold: { placeholder: 'ein Satz zur verkauften Software' },
    },
    howIWork: {
      rule: 'Früh bremsen, früh beschleunigen.',
      why: 'Im Rennsport ist man so auf der Geraden schneller. Bei Software sind Änderungen am billigsten, bevor es Code gibt. Hier nehme ich mir Zeit, danach liefere ich oft aus.',
      graph: { speed: 'Tempo', late: 'Spät bremsen', ai: 'Mit KI' },
      steps: [
        {
          name: 'Klären',
          text: 'Was brauchen die Nutzer, und was können wir weglassen?',
        },
        {
          name: 'Entscheiden',
          text: 'Ich wäge Vor- und Nachteile ab, bevor ich Code schreibe.',
        },
        {
          name: 'Ausliefern',
          text: 'Ich übernehme Verantwortung über meinen eigenen Code hinaus, bis zu Servern und Releases.',
        },
        {
          name: 'Übergeben',
          text: 'Kein Projekt sollte nur von mir abhängen, deshalb dokumentiere ich und gebe Wissen weiter.',
        },
      ],
      ai: {
        title: 'KI-Agenten machen mich schneller. Die Verantwortung bleibt bei mir.',
        parts: [
          {
            name: 'Erklären',
            text: 'Ich gebe dem Agenten den vollen Kontext: Ziel, Grenzen und die Standards in einer vorbereiteten Konfiguration.',
          },
          {
            name: 'Planen und verbessern',
            text: 'Ich gebe den Plan frei, bevor ein Agent Code schreibt, und verbessere dann weiter, bis das Ziel erreicht ist.',
          },
          {
            name: 'Automatisieren',
            text: 'Ich automatisiere den Großteil der Arbeit und ändere von Hand, wo es sinnvoll ist.',
          },
          {
            name: 'Prüfen',
            text: 'Ich prüfe das Ergebnis nach den Coding-Standards des Teams, damit Review und Abnahme reibungslos laufen.',
          },
        ],
      },
    },
    experience: [
      {
        period: 'seit 01/2026',
        place: 'Hybrid, Deutschland',
        org: 'Reventador GmbH, eingesetzt bei Toyota Racing',
        role: 'Software Engineer',
        what: 'Webplattform, mit der Renningenieure Setups erstellen und Simulationen starten.',
        bullets: [
          'Rundenzeit-KPIs durchgängig entwickelt: Parquet-Export aus den Python-Modellen, Aggregation auf AWS, verknüpfte Tabellen und Diagramme (z. B. Scatter-Matrix).',
          'Export für McLaren ATLAS (SSN2) entwickelt: CLI-Konverter für jede Simulation.',
          'HH Data Management integriert und die Setup-Auswahl für große Datenmengen neu entwickelt: paginierte API, nach Fahrten gefilterte Auswahl, Ballast-PDFs.',
          'Setup-Editor und Datenvisualisierung modernisiert: zwei Y-Achsen, Mehrkanal-Diagramme, Setup-Vergleich, virtuelles Scrollen gegen das Einfrieren der UI.',
          'Exportfehler in CloudWatch analysiert, Cypress-End-to-End-Tests erweitert und Releases von Dev über QA bis in die Produktion gebracht.',
        ],
        stack: stack.toyota,
        caseStudy: 'race-engineering-tools',
      },
      {
        period: '08/2025 bis 02/2026',
        place: 'Remote, USA',
        org: 'Elevate A/B Testing',
        role: 'Software Engineer',
        what: 'Shopify-App, mit der Händler A/B-Tests durchführen.',
        bullets: [
          'ClickHouse-Datenpipeline (Events, Bestellungen) mit Schemavalidierung und Batch-Inserts entwickelt, dazu ein Dashboard für Produktanalysen.',
          'Abrechnung überarbeitet: Testphasen, Rabattcodes, Tarifwechsel.',
          'Pausenfunktion und Theme-Duplizierung ergänzt, damit Experimente eine Neuinstallation überstehen, dazu eine Vorschau der aktiven Varianten.',
        ],
        stack: stack.elevate,
      },
      {
        period: '12/2024 bis 07/2025',
        place: 'Remote, Frankreich',
        org: 'JPME (Eco Smart Invest)',
        role: 'Software Engineer',
        what: 'Plattform eines französischen Ökostromanbieters.',
        bullets: [
          'Vertragsabläufe (B2B, B2C) automatisiert: Angebote, Zahlungen, Termine.',
          'REST- und SOAP-Schnittstellen (Enedis, Haulogy, DocuSign, Pennylane, Creditsafe) und den SFTP-Datenaustausch mit drei Netzbetreibern angebunden.',
          'Regelmäßige Datenprüfungen mit DB-Updates und Slack-Alarmen eingerichtet.',
          'Partner-APIs und OCR-Dokumententools entwickelt.',
          'Dashboards, KPIs, Monitoring, Suche und CRUD-Module verbessert.',
          'Sensible Daten verschlüsselt, Caching und Datenbankstruktur optimiert.',
          'Code-Reviews, Fehlerbehebung und Prozessverbesserungen geleitet.',
        ],
        stack: stack.jpme,
      },
      {
        period: '11/2024 bis 12/2024',
        place: 'Remote, Frankreich',
        org: 'Berexia Digital, für die marokkanische Zentralbank',
        role: 'Software Engineer',
        what: 'Plattform, mit der die Bank ihre Umweltauswirkungen überwacht.',
        bullets: [
          'Das Team verstärkt, um nach Verzögerungen einen engen Termin zu halten.',
          'Module für Datenerfassung und Messung von Treibhausgasen entwickelt, dazu anpassbare CSR-Berichte nach GRI und CSRD.',
        ],
        stack: stack.berexia,
      },
      {
        period: '08/2023 bis 10/2024',
        place: 'Vor Ort, Frankreich',
        org: 'Emersio (heute MyUnisoft Predict), Station F',
        role: 'Founding Engineer',
        what: 'Prognosesoftware für die Buchhaltung, 2024 von MyUnisoft übernommen.',
        bullets: [
          'Import und Zuordnung französischer Buchhaltungsdateien (FEC) entwickelt.',
          'KPI-Dashboards, Simulationen, Prognosen mit eigener KI (UbiOps) entwickelt.',
          'Frontend in Angular neu gebaut und Releases automatisiert (GitHub Actions).',
          'AWS-Migration mit Auto Scaling geleitet: höhere Verfügbarkeit, geringere Latenz.',
          'Nutzungsbasierte Abrechnung (Stripe) mit Gratistarif und Testphase integriert.',
          'Onboarding-Prozess aufgebaut, interne Dokumentation geschrieben.',
        ],
        stack: stack.emersio,
        caseStudy: 'founding-engineer',
      },
      {
        period: '05/2022 bis 09/2024',
        org: 'Freiberufliche Kundenprojekte',
        role: 'Upwork Top Rated Plus (Top 3 %)',
        clients: [
          {
            period: '08/2024 bis 09/2024',
            name: 'Nexaura Technologies, Kanada',
            what: 'LLM-basierter Tutor für eine Studierendenplattform, mit Datei-Uploads und Videotranskripten als Kontext.',
          },
          {
            period: '06/2023 bis 05/2024',
            name: 'Microverse, USA',
            what: 'Code-Reviewer: 150.000+ Zeilen geprüft, Mentor für 50+ Entwickler.',
          },
          {
            period: '02/2023 bis 06/2023',
            name: 'Bookme, Schweden',
            what: 'Alleiniger Entwickler einer Buchungsplattform für Content Creator: 1.000+ Buchungen innerhalb eines Monats.',
          },
          {
            period: '05/2022 bis 06/2022',
            name: 'ShopiApps OÜ, Estland',
            what: 'Entwickler von Chrome-Erweiterungen, vor allem PriceHero: Kunden kaufen Dropshipping-Produkte rund 20 % günstiger beim Originalhändler.',
          },
        ],
      },
      {
        period: '11/2022 bis 03/2023',
        place: 'Vor Ort, Tunesien',
        org: 'Wecraft',
        role: 'Full-Stack-Entwickler',
        what: 'Features und APIs für drei Projekte (10+ Microservices), Umstieg von Angular auf React, Messaging mit Kafka, Schemamigrationen, TDD mit mindestens 80 % Abdeckung.',
        stack: stack.wecraft,
      },
      {
        period: '08/2021 bis 10/2022',
        place: 'Hybrid, Tunesien',
        org: 'Hortensia',
        role: 'Softwareentwickler',
        what: 'Tools für Rechnungen, Projektplanung und Dokumentenanalyse (Desktop-App, die medizinische Daten als Graph zeigt), Serveradministration, Betreuung von Praktikanten.',
        stack: stack.hortensia,
      },
    ],
    volunteering: [
      {
        period: '2023 bis 2024',
        place: 'Remote, Schweiz',
        org: 'Open Source Economy',
        role: 'Open Source Contributor',
        what: 'Entwicklertools (Chatbots, Serverautomatisierung), Fehlerberichte, Hilfe für Einsteiger.',
      },
      {
        period: '05/2023 bis 06/2023',
        place: 'Remote, Nigeria',
        org: 'DevNet (früher MyTechDev)',
        role: 'MongoDB Technical Instructor',
        what: 'Gemeinnütziger Partner von MongoDB. Lernende in Westafrika auf die Zertifizierungen (DBA, Developer) vorbereitet: Training, Q&A, Codebeispiele (Python, Java, Node.js).',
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
