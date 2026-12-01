import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const base = process.env.SITE_BASE || '/docs/';
export default defineConfig({
  site: process.env.SITE_URL || 'https://hnmt.jp',
  base,
  trailingSlash: 'always',
  integrations: [starlight({
    title: '日ノ本鯖 ガイド',
    favicon: '/assets/hinomoto.png',
    description: '日ノ本鯖の暮らし・町づくり・取引を案内するガイド',
    defaultLocale: 'root',
    locales: { root: { label: '日本語', lang: 'ja' } },
    logo: { src: './public/assets/hinomoto.png', alt: '日ノ本鯖' },
    editLink: { baseUrl: 'https://github.com/hnmt-mc/hnmt-docs/edit/main/' },
    social: [{ icon: 'github', label: 'GitHubでガイドを編集', href: 'https://github.com/hnmt-mc/hnmt-docs' }],
    customCss: ['./src/styles/theme.css'],
    sidebar: [
      { label: '📖 ガイドの入口', slug: '' },
      { label: 'はじめに', items: [{ autogenerate: { directory: 'start' } }] },
      { label: 'ルール', items: [{ autogenerate: { directory: 'rules' } }] },
      { label: '暮らしの便利機能', items: [{ autogenerate: { directory: 'life' } }] },
      { label: '釣りと料理', items: [{ autogenerate: { directory: 'fishing' } }] },
      { label: 'お酒と飲料', items: [{ autogenerate: { directory: 'brewing'}}]},
      { label: 'Townyの使い方', items: [{ autogenerate: { directory: 'towny' } }] },
      { label: '⚔️ 戦争', items: [{ autogenerate: { directory: 'war' } }] },
      { label: 'QuickShopの使い方', items: [
        { label: '🛒 お店で取引する', slug: 'town/shops' },
        { autogenerate: { directory: 'quickshop' } },
      ] },
      { label: 'チャット', items: [{ slug: 'town/chat' }] },
      { label: '✍️ ガイドの編集', slug: 'contributing' },
    ],
  })],
});
