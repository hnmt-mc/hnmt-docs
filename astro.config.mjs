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
    head: [
      { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
      { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: true } },
      {
        tag: 'link',
        attrs: {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@500;600;700&family=Noto+Sans+JP:wght@400;500;700;800&display=swap',
        },
      },
      {
        tag: 'script',
        content:
          "try{var s=localStorage.getItem('hnmt-docs-font-size');if(s==='small'||s==='medium'||s==='large'||s==='xlarge'){document.documentElement.dataset.fontSize=s;}}catch(e){}",
      },
      {
        tag: 'script',
        content:
          "try{if(!localStorage.getItem('starlight-theme')){localStorage.setItem('starlight-theme','light');document.documentElement.dataset.theme='light';}}catch(e){}",
      },
    ],
    editLink: { baseUrl: 'https://github.com/hnmt-mc/hnmt-docs/edit/main/' },
    social: [
      { icon: 'github', label: 'GitHubでガイドを編集', href: 'https://github.com/hnmt-mc/hnmt-docs' },
      { icon: 'discord', label: 'Discord', href: 'https://discord.gg/Dbs8zzzQak' },
    ],
    components: { Head: './src/components/Head.astro', PageTitle: './src/components/PageTitle.astro', Footer: './src/components/Footer.astro' },
    customCss: ['./src/styles/theme.css', './src/styles/override.css'],
    sidebar: [
      { label: '📖 ガイドの入口', slug: '' },
      { label: 'はじめに', items: [{ autogenerate: { directory: 'start' } }] },
      { label: 'ルール', items: [{ autogenerate: { directory: 'rules' } }] },
      { label: '暮らしの便利機能', items: [{ autogenerate: { directory: 'life' } }] },
      { label: '釣り・米作りと料理', items: [{ autogenerate: { directory: 'fishing' } }] },
      { label: 'お酒と飲料', items: [{ autogenerate: { directory: 'brewing'}}]},
      { label: 'Townyの使い方', items: [{ autogenerate: { directory: 'towny' } }] },
      { label: '⚔️ 戦争', items: [{ autogenerate: { directory: 'war' } }] },
      { label: 'QuickShopの使い方', items: [{ autogenerate: { directory: 'quickshop' } }] },
      { label: '✍️ ガイドの編集', slug: 'contributing' },
      {
        label: 'リンク',
        items: [
          { label: '🌐 日ノ本鯖 本サイト', link: 'https://hnmt.jp/' },
          { label: '💬 Discord', link: 'https://discord.gg/Dbs8zzzQak' },
        ],
      },
    ],
  })],
});
