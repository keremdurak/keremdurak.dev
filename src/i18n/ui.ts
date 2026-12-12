export const languages = ['tr', 'en'] as const;
export type Lang = (typeof languages)[number];

export const languageNames: Record<Lang, string> = { tr: 'Türkçe', en: 'English' };

export const ui = {
  tr: {
    skipToContent: 'İçeriğe geç',
    mainMenu: 'Ana menü',
    blog: 'Blog',
    focusAreas: 'Odak alanları',
    latestPosts: 'Son yazılar',
    allPosts: 'Tüm yazılar',
    noPosts:
      "Henüz yayınlanmış yazı yok. Hazırlanan yazı, bu blogun AI agent'larıyla nasıl kurulduğunu anlatıyor.",
    blogDescription:
      'AI-native yazılım geliştirme, AI güvenliği ve kritik altyapıda yazılım mühendisliği üzerine yazılar.',
    filterByTag: 'Etikete göre filtrele',
    taggedPosts: (tag: string) => `“${tag}” etiketli yazılar`,
    tags: 'Etiketler',
    draft: 'Taslak',
    readingTime: (minutes: number) => `${minutes} dk okuma`,
    contents: 'İçindekiler',
    readInOtherLanguage: 'Read this post in English',
    copy: 'Kopyala',
    copied: 'Kopyalandı',
    copyFailed: 'Kopyalanamadı',
    subscribeHeading: 'E-posta aboneliği',
    subscribeText: 'Yeni yazılar yayınlandığında e-posta al.',
    emailLabel: 'E-posta adresi',
    subscribeButton: 'Abone ol',
    home: 'Ana sayfa',
    about: 'Hakkımda',
    aboutDescription: 'Kerem Durak hakkında.',
    contact: 'İletişim',
    projects: 'Projeler',
    projectsDescription: "Kerem Durak'ın projeleri.",
    noProjects: 'Henüz eklenmiş proje yok.',
    notFound: 'Sayfa bulunamadı',
    notFoundText: 'Bu adreste bir sayfa yok. Bağlantı eski olabilir ya da adres yanlış yazılmış olabilir.',
  },
  en: {
    skipToContent: 'Skip to content',
    mainMenu: 'Main menu',
    blog: 'Blog',
    focusAreas: 'Focus areas',
    latestPosts: 'Latest posts',
    allPosts: 'All posts',
    noPosts:
      'No posts published yet. The one in progress describes how this blog was built with AI agents.',
    blogDescription:
      'Posts on AI-native software development, AI security, and software engineering for critical infrastructure.',
    filterByTag: 'Filter by tag',
    taggedPosts: (tag: string) => `Posts tagged “${tag}”`,
    tags: 'Tags',
    draft: 'Draft',
    readingTime: (minutes: number) => `${minutes} min read`,
    contents: 'Contents',
    readInOtherLanguage: 'Bu yazıyı Türkçe oku',
    copy: 'Copy',
    copied: 'Copied',
    copyFailed: 'Copy failed',
    subscribeHeading: 'Email subscription',
    subscribeText: 'Get an email when a new post is published.',
    emailLabel: 'Email address',
    subscribeButton: 'Subscribe',
    home: 'Home',
    about: 'About',
    aboutDescription: 'About Kerem Durak.',
    contact: 'Contact',
    projects: 'Projects',
    projectsDescription: 'Projects by Kerem Durak.',
    noProjects: 'No projects added yet.',
    notFound: 'Page not found',
    notFoundText: 'There is no page at this address. The link may be old, or the address may be mistyped.',
  },
} satisfies Record<Lang, unknown>;

/** Pages whose URL differs per language; used by the menu, the language link and the sitemap. */
export const pagePaths = {
  projects: { tr: '/tr/projeler/', en: '/en/projects/' },
  about: { tr: '/tr/hakkimda/', en: '/en/about/' },
} satisfies Record<string, Record<Lang, string>>;

export const otherLang = (lang: Lang): Lang => (lang === 'tr' ? 'en' : 'tr');

export const languagePaths = () => languages.map((lang) => ({ params: { lang }, props: { lang } }));

export const formatDate = (date: Date, lang: Lang) =>
  new Intl.DateTimeFormat(lang === 'tr' ? 'tr-TR' : 'en-GB', {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(date);
