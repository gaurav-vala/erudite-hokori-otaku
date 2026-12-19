import type { IconMap, SocialLink, Site } from '@/types'

export const SITE: Site = {
  title: 'Hokori Otaku',
  description:
    'Welcome to my world. I’m passionate about anime, manga, movies, music, and books. I love all kinds of pop culture and share my interests on Instagram. Join me if you’re interested!',
  href: 'https://hokoriotaku.vercel.app',
  author: 'Gaurav',
  locale: 'en-US',
  featuredPostCount: 4,
  postsPerPage: 8,
}

export const NAV_LINKS: SocialLink[] = [
  {
    href: '/blog',
    label: 'Posts',
  },
  {
    href: '/tags/anime',
    label: 'Anime',
  },
  {
    href: '/tags/manga',
    label: 'Manga',
  },
  {
    href: '/tags',
    label: 'Topics',
  },
  {
    href: '/about',
    label: 'About',
  },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    href: 'https://x.com/hokoriOtaku',
    label: 'Twitter',
  },
  {
    href: 'https://www.instagram.com/hokori.otaku/',
    label: 'Instagram',
  },
  {
    href: '/rss.xml',
    label: 'RSS',
  },
]

export const ICON_MAP: IconMap = {
  Website: 'hugeicons:globe-02',
  GitHub: 'hugeicons:github',
  LinkedIn: 'hugeicons:linkedin-01',
  Twitter: 'hugeicons:new-twitter',
  Email: 'hugeicons:mail-01',
  RSS: 'hugeicons:rss',
}

export const INSTAGRAM_REELS: string[] = [
  'https://www.instagram.com/p/Df6pEmuI_Vl/',
  'https://www.instagram.com/p/DdrEXxwhlKg/',
  'https://www.instagram.com/p/DZ9Cw3KsL9_/',
  'https://www.instagram.com/p/DZFqr7Bo7ER/',
]
