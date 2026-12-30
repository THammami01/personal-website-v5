import type { Localized } from './locales';

// TODO(tarek): proofread. Every German string in this file is an unreviewed draft.

export interface Ui {
  languageName: string;
  skip: string;
  nav: { label: string; work: string; experience: string; contact: string };
  prefs: { language: string; darkTheme: string };
  copy: { label: string; done: string; announce: string };
  externalLink: string;
  hero: { portrait: string; cv: string; email: string };
  inProgress: string;
  sections: {
    workedWith: string;
    work: string;
    howIWork: string;
    experience: string;
    volunteering: string;
    testimonials: string;
    credentials: string;
    contact: string;
  };
  caseStudy: {
    sector: string;
    role: string;
    period: string;
    setup: string;
    client: string;
    stack: string;
    outcomes: string;
    read: string;
    back: string;
    minutes: (n: number) => string;
    tldr: string;
    sideProjects: string;
  };
  experience: { caseStudy: string };
  testimonials: {
    sources: string;
    more: (n: number) => string;
    readMore: string;
    readLess: string;
  };
  credentials: { completed: string; issued: string; verify: string };
  contact: { call: string; callVia: string; cvEn: string; cvDe: string };
  facts: {
    based: string;
    openTo: string;
    available: string;
    permit: string;
    languages: string;
    references: string;
  };
  footer: { privacy: string; noTracking: string; switchTo: string };
  cv: { title: string; intro: string; en: string; de: string; pdf: string; download: string };
  legal: { privacy: string };
}

export const ui: Localized<Ui> = {
  en: {
    languageName: 'English',
    skip: 'Skip to content',
    nav: { label: 'Main', work: 'Work', experience: 'Experience', contact: 'Contact' },
    prefs: { language: 'Language', darkTheme: 'Dark theme' },
    copy: { label: 'Copy address', done: 'Copied', announce: 'Email address copied' },
    externalLink: 'external link',
    hero: { portrait: 'Portrait of Tarek Hammami', cv: 'Download CV', email: 'Email me' },
    inProgress: 'In progress',
    sections: {
      workedWith: 'Worked with',
      work: 'Selected work',
      howIWork: 'How I work',
      experience: 'Experience',
      volunteering: 'Volunteering',
      testimonials: 'Testimonials',
      credentials: 'Education and credentials',
      contact: 'Contact',
    },
    caseStudy: {
      sector: 'Sector',
      role: 'Role',
      period: 'Period',
      setup: 'Setup',
      client: 'Client',
      stack: 'Stack',
      outcomes: 'Outcomes',
      read: 'Read case study',
      back: 'Selected work',
      minutes: (n) => `${n} min read`,
      tldr: 'TL;DR',
      sideProjects: 'Personal projects',
    },
    experience: { caseStudy: 'Case study' },
    testimonials: {
      sources: 'Sources include LinkedIn, Upwork and formal written references',
      more: (n) => `${n} more testimonials`,
      readMore: 'Read more',
      readLess: 'Read less',
    },
    credentials: {
      completed: 'Completed',
      issued: 'Issued',
      verify: 'Verify',
    },
    contact: {
      call: 'Schedule a call',
      callVia: 'on Cal.com',
      cvEn: 'CV, English (PDF)',
      cvDe: 'CV, German (PDF)',
    },
    facts: {
      based: 'Based in',
      openTo: 'Open to',
      available: 'Available',
      permit: 'Work permit',
      languages: 'Languages',
      references: 'Employment references',
    },
    footer: {
      privacy: 'Privacy',
      noTracking: 'No cookies, no trackers',
      switchTo: 'Deutsch',
    },
    cv: {
      title: 'CV',
      intro: 'Both versions have the same content: the English CV and the German Lebenslauf.',
      en: 'CV, English',
      de: 'Lebenslauf, German',
      pdf: 'PDF',
      download: 'Download',
    },
    legal: { privacy: 'Privacy' },
  },
  de: {
    languageName: 'Deutsch',
    skip: 'Zum Inhalt springen',
    nav: {
      label: 'Hauptnavigation',
      work: 'Projekte',
      experience: 'Werdegang',
      contact: 'Kontakt',
    },
    prefs: { language: 'Sprache', darkTheme: 'Dunkles Design' },
    copy: { label: 'Adresse kopieren', done: 'Kopiert', announce: 'E-Mail-Adresse kopiert' },
    externalLink: 'externer Link',
    hero: {
      portrait: 'Porträt von Tarek Hammami',
      cv: 'Lebenslauf herunterladen',
      email: 'E-Mail schreiben',
    },
    inProgress: 'In Arbeit',
    sections: {
      workedWith: 'Zusammengearbeitet mit',
      work: 'Ausgewählte Projekte',
      howIWork: 'Wie ich arbeite',
      experience: 'Werdegang',
      volunteering: 'Ehrenamt',
      testimonials: 'Referenzen',
      credentials: 'Studium und Zertifikate',
      contact: 'Kontakt',
    },
    caseStudy: {
      sector: 'Branche',
      role: 'Rolle',
      period: 'Zeitraum',
      setup: 'Einsatz',
      client: 'Kunde',
      stack: 'Technologien',
      outcomes: 'Ergebnisse',
      read: 'Fallstudie lesen',
      back: 'Ausgewählte Projekte',
      minutes: (n) => `${n} Min. Lesezeit`,
      tldr: 'Kurzfassung',
      sideProjects: 'Nebenprojekte',
    },
    experience: { caseStudy: 'Fallstudie' },
    testimonials: {
      sources: 'Quellen sind unter anderem LinkedIn, Upwork und formelle Referenzschreiben',
      more: (n) => `${n} weitere Referenzen`,
      readMore: 'Mehr anzeigen',
      readLess: 'Weniger anzeigen',
    },
    credentials: {
      completed: 'Abschluss',
      issued: 'Ausgestellt',
      verify: 'Prüfen',
    },
    contact: {
      call: 'Gespräch vereinbaren',
      callVia: 'über Cal.com',
      cvEn: 'Lebenslauf, Englisch (PDF)',
      cvDe: 'Lebenslauf, Deutsch (PDF)',
    },
    facts: {
      based: 'Standort',
      openTo: 'Offen für',
      available: 'Verfügbar',
      permit: 'Arbeitserlaubnis',
      languages: 'Sprachen',
      references: 'Arbeitszeugnisse',
    },
    footer: {
      privacy: 'Datenschutz',
      noTracking: 'Keine Cookies, kein Tracking',
      switchTo: 'English',
    },
    cv: {
      title: 'Lebenslauf',
      intro:
        'Beide Fassungen haben denselben Inhalt: der deutsche Lebenslauf und der englische CV.',
      en: 'CV, Englisch',
      de: 'Lebenslauf, Deutsch',
      pdf: 'PDF',
      download: 'Herunterladen',
    },
    legal: { privacy: 'Datenschutz' },
  },
};
