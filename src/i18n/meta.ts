import type { Localized } from './locales';

// TODO(tarek): proofread. Every German string in this file is an unreviewed draft.

export const meta: Localized<{
  home: { title: string; description: string };
  cv: { title: string; description: string };
  privacy: { title: string; description: string };
  notFound: { title: string };
}> = {
  en: {
    home: {
      title: 'Tarek Hammami, full-stack engineer in Berlin',
      description:
        'Full-stack engineer in Berlin. I build data-heavy web platforms, most recently setup and simulation tools for the race engineers at Toyota Racing.',
    },
    cv: {
      title: 'CV, Tarek Hammami',
      description: 'The CV of Tarek Hammami as a PDF, in English and German.',
    },
    privacy: {
      title: 'Privacy, Tarek Hammami',
      description: 'Privacy policy of tarekhammami.com.',
    },
    notFound: { title: 'Page not found' },
  },
  de: {
    home: {
      title: 'Tarek Hammami, Full-Stack-Entwickler in Berlin',
      description:
        'Full-Stack-Entwickler in Berlin. Ich entwickle datenintensive Webplattformen, zuletzt Setup- und Simulationstools für die Renningenieure von Toyota Racing.',
    },
    cv: {
      title: 'Lebenslauf, Tarek Hammami',
      description: 'Der Lebenslauf von Tarek Hammami als PDF, auf Deutsch und Englisch.',
    },
    privacy: {
      title: 'Datenschutz, Tarek Hammami',
      description: 'Datenschutzerklärung von tarekhammami.com.',
    },
    notFound: { title: 'Seite nicht gefunden' },
  },
};
