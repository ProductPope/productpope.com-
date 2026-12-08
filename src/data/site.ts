// Everything on the home page that is a fact, not prose, lives here.
// Edit this file to update talks, roles and press mentions.

export const site = {
  name: 'Marcin Woźny',
  title: 'Marcin Woźny — AI & Agentic Commerce',
  description:
    'Marcin Woźny — AI and Agentic Commerce expert, Product Discovery Director at Autopay, PhD researcher and conference speaker.',
  url: 'https://productpope.com',
  linkedin: 'https://www.linkedin.com/in/marcinwozny/',
  // Cloudflare Web Analytics token (cookie-free). Leave empty to disable.
  cfAnalyticsToken: 'fa4ae0f18f564623975e182c7e175c14',
};

export const roles = ['Product Discovery Director at Autopay', 'PhD researcher', 'Speaker'];

// Event names only, newest/most relevant first.
export const speaking = [
  'WaysConf',
  'FinTechBrew',
  'Kongres Bankowości Detalicznej',
  'Commerce Engine',
  'Product Pro Summit',
  'Product Cafe',
  'Guest lectures at universities',
];

export const community: { role: string; name: string; url?: string; note?: string }[] = [
  { role: 'Programme Council', name: 'Product Pro Summit', url: 'https://productprosummit.pl/en' },
  { role: 'Programme Council', name: 'Commerce Engine' },
  { role: 'Initiator', name: 'zielonagora.IT', url: 'https://www.zielonagora.it/' },
  { role: 'Co-founder', name: 'Greenfield Conference', note: '2019–2021' },
];

export const press = ['PAP', 'Cashless.pl', 'ITReseller'];
