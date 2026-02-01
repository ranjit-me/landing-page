import { getPermalink, getBlogPermalink, getAsset } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Homes',
      links: [
        {
          text: 'SaaS',
          href: getPermalink('/homes/saas'),
        },
        {
          text: 'Startup',
          href: getPermalink('/homes/startup'),
        },
        {
          text: 'Mobile App',
          href: getPermalink('/homes/mobile-app'),
        },
        {
          text: 'Personal',
          href: getPermalink('/homes/personal'),
        },
      ],
    },
    {
      text: 'Pages',
      links: [
        {
          text: 'Features (Anchor Link)',
          href: getPermalink('/#features'),
        },
        {
          text: 'Services',
          href: getPermalink('/services'),
        },
        {
          text: 'Pricing',
          href: getPermalink('/pricing'),
        },
        {
          text: 'About us',
          href: getPermalink('/about'),
        },
        {
          text: 'Contact',
          href: getPermalink('/contact'),
        },
        {
          text: 'Terms',
          href: getPermalink('/terms'),
        },
        {
          text: 'Privacy policy',
          href: getPermalink('/privacy'),
        },
      ],
    },
    {
      text: 'Landing',
      links: [
        {
          text: 'Lead Generation',
          href: getPermalink('/landing/lead-generation'),
        },
        {
          text: 'Long-form Sales',
          href: getPermalink('/landing/sales'),
        },
        {
          text: 'Click-Through',
          href: getPermalink('/landing/click-through'),
        },
        {
          text: 'Product Details (or Services)',
          href: getPermalink('/landing/product'),
        },
        {
          text: 'Coming Soon or Pre-Launch',
          href: getPermalink('/landing/pre-launch'),
        },
        {
          text: 'Subscription',
          href: getPermalink('/landing/subscription'),
        },
      ],
    },
    {
      text: 'Blog',
      links: [
        {
          text: 'Blog List',
          href: getBlogPermalink(),
        },
        {
          text: 'Article',
          href: getPermalink('get-started-website-with-astro-tailwind-css', 'post'),
        },
        {
          text: 'Article (with MDX)',
          href: getPermalink('markdown-elements-demo-post', 'post'),
        },
        {
          text: 'Category Page',
          href: getPermalink('tutorials', 'category'),
        },
        {
          text: 'Tag Page',
          href: getPermalink('astro', 'tag'),
        },
      ],
    },
    {
      text: 'Widgets',
      href: 'https://github.com/ranjit-me/landing-page.git',
    },
  ],
  actions: [{ text: 'Download', href: 'https://github.com/ranjit-me/landing-page.git', target: '_blank' }],
};

export const footerData = {
  links: [
    {
      title: 'Product',
      links: [
        { text: 'Features', href: 'https://github.com/ranjit-me/landing-page.git' },
        { text: 'Security', href: 'https://github.com/ranjit-me/landing-page.git' },
        { text: 'Team', href: 'https://github.com/ranjit-me/landing-page.git' },
        { text: 'Enterprise', href: 'https://github.com/ranjit-me/landing-page.git' },
        { text: 'Customer stories', href: 'https://github.com/ranjit-me/landing-page.git' },
        { text: 'Pricing', href: 'https://github.com/ranjit-me/landing-page.git' },
        { text: 'Resources', href: 'https://github.com/ranjit-me/landing-page.git' },
      ],
    },
    {
      title: 'Platform',
      links: [
        { text: 'Developer API', href: 'https://github.com/ranjit-me/landing-page.git' },
        { text: 'Partners', href: 'https://github.com/ranjit-me/landing-page.git' },
        { text: 'Atom', href: 'https://github.com/ranjit-me/landing-page.git' },
        { text: 'Electron', href: 'https://github.com/ranjit-me/landing-page.git' },
        { text: 'TemplateHub Desktop', href: 'https://github.com/ranjit-me/landing-page.git' },
      ],
    },
    {
      title: 'Support',
      links: [
        { text: 'Docs', href: 'https://github.com/ranjit-me/landing-page.git' },
        { text: 'Community Forum', href: 'https://github.com/ranjit-me/landing-page.git' },
        { text: 'Professional Services', href: 'https://github.com/ranjit-me/landing-page.git' },
        { text: 'Skills', href: 'https://github.com/ranjit-me/landing-page.git' },
        { text: 'Status', href: 'https://github.com/ranjit-me/landing-page.git' },
      ],
    },
    {
      title: 'Company',
      links: [
        { text: 'About', href: 'https://github.com/ranjit-me/landing-page.git' },
        { text: 'Blog', href: 'https://github.com/ranjit-me/landing-page.git' },
        { text: 'Careers', href: 'https://github.com/ranjit-me/landing-page.git' },
        { text: 'Press', href: 'https://github.com/ranjit-me/landing-page.git' },
        { text: 'Inclusion', href: 'https://github.com/ranjit-me/landing-page.git' },
        { text: 'Social Impact', href: 'https://github.com/ranjit-me/landing-page.git' },
        { text: 'Shop', href: 'https://github.com/ranjit-me/landing-page.git' },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Terms', href: getPermalink('/terms') },
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
  ],
  socialLinks: [
    { ariaLabel: 'X', icon: 'tabler:brand-x', href: 'https://github.com/ranjit-me/landing-page.git' },
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: 'https://github.com/ranjit-me/landing-page.git' },
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: 'https://github.com/ranjit-me/landing-page.git' },
    { ariaLabel: 'RSS', icon: 'tabler:rss', href: getAsset('/rss.xml') },
    { ariaLabel: 'Github', icon: 'tabler:brand-github', href: 'https://github.com/ranjit-me/landing-page.git' },
  ],
  footNote: `
    Made by <a class="text-blue-600 underline dark:text-muted" href="https://github.com/ranjit-me/landing-page.git"> Ranjit</a> · All rights reserved.
  `,
};
