import * as path from 'node:path';
import { defineConfig } from '@rspress/core';
import pluginMermaid from 'rspress-plugin-mermaid';
import { pluginRss } from '@rspress/plugin-rss';

const SITE_URL = 'https://<your-username>.github.io/<repo-name>'; // Update to your custom domain when ready

export default defineConfig({
  root: path.join(__dirname, 'docs'),
  base: '/<repo-name>/', // Set to '/' if using a custom domain or <username>.github.io repo
  lang: 'en',
  title: 'Chris Waddington — Systems & Platform Engineering',
  description: 'Notes on distributed systems, micro-frontends, build tooling, and AI-assisted developer workflows.',
  icon: '/icon.png',
  logoText: 'Chris Waddington',
  llms: true,
  route: {
    cleanUrls: true,
  },
  markdown: {
    showLineNumbers: true,
    defaultWrapCode: false,
  },
  plugins: [
    pluginMermaid(),
    pluginRss({
      siteUrl: SITE_URL,
      feed: [
        {
          id: 'rss',
          test: '/blog/',
          title: 'Chris Waddington — Engineering Blog',
          language: 'en',
          output: {
            type: 'rss',
            filename: 'rss.xml',
          },
        },
      ],
    }),
  ],
  themeConfig: {
    nav: [
      { text: 'Writing', link: '/blog/' },
      { text: 'About', link: '/about' },
    ],
    socialLinks: [
      {
        icon: 'github',
        mode: 'link',
        content: 'https://github.com/<your-username>',
      },
      {
        icon: 'linkedin',
        mode: 'link',
        content: 'https://www.linkedin.com/in/<your-handle>',
      },
    ],
    footer: {
      message: 'Opinions are my own. Built with Rspress.',
    },
    lastUpdated: true,
    outlineTitle: 'On This Page',
  },
});