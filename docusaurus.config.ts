import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'PetCareHub',
  tagline: 'Your ultimate guide to happy and healthy pets',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://your-docusaurus-site.example.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'PetCareOrg', // Usually your GitHub org/user name.
  projectName: 'petcarehub', // Usually your repo name.

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/PetCareOrg/petcarehub/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/PetCareOrg/petcarehub/tree/main/packages/create-docusaurus/templates/shared/',
          // Useful options to enforce blogging best practices
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'PetCareHub',
      logo: {
        alt: 'PetCareHub Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Guides',
        },
        {to: '/blog', label: 'Blog', position: 'left'},
        {
          type: 'dropdown',
          label: 'Pet Services',
          position: 'left',
          items: [
            {
              label: 'Groomers',
              to: '/docs/groomers',
            },
            {
              label: 'Veterinarians',
              to: '/docs/vets',
            },
            {
              label: 'Boarding',
              to: '/docs/boarding',
            },
          ],
        },
        {to: '/docs/adoption', label: 'Adoption', position: 'left'},
        {to: '/docs/breeds', label: 'Breeds', position: 'left'},
        {
          href: 'https://github.com/PetCareOrg/petcarehub',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Learn',
          items: [
            {
              label: 'Pet Guides',
              to: '/docs/intro',
            },
            {
              label: 'Breeds',
              to: '/docs/breeds',
            },
            {
              label: 'Adoption',
              to: '/docs/adoption',
            },
          ],
        },
        {
          title: 'Pet Services',
          items: [
            {
              label: 'Groomers',
              to: '/docs/groomers',
            },
            {
              label: 'Veterinarians',
              to: '/docs/vets',
            },
            {
              label: 'Boarding',
              to: '/docs/boarding',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Stack Overflow',
              href: 'https://stackoverflow.com/questions/tagged/docusaurus',
            },
            {
              label: 'Discord',
              href: 'https://discordapp.com/invite/docusaurus',
            },
            {
              label: 'X',
              href: 'https://x.com/docusaurus',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'About',
              to: '/docs/about',
            },
            {
              label: 'Contact Us',
              to: '/docs/contact',
            },
            {
              label: 'GitHub',
              href: 'https://github.com/PetCareOrg/petcarehub',
            },
          ],
        },
        {
          title: 'Legal',
          items: [
            {
              label: 'Privacy Policy',
              to: '/docs/privacy',
            },
            {
              label: 'Terms of Service',
              to: '/docs/terms',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} PetCareHub. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
