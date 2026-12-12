import type { Lang } from './ui';

interface Profile {
  /** Short introduction on the home page. */
  intro: string;
  /** Biography on the about page, one string per paragraph. */
  bio: string[];
  /** Shown on both the home page and the about page. */
  focusAreas: { title: string; description: string }[];
  projectsIntro: string;
}

// TODO: placeholder copy. Kerem writes these texts; do not generate them.
export const profile: Record<Lang, Profile> = {
  tr: {
    intro: 'Kısa tanıtım metni buraya gelecek.',
    bio: ['Biyografi metni buraya gelecek.'],
    focusAreas: [
      { title: 'Odak alanı 1', description: 'Açıklama buraya gelecek.' },
      { title: 'Odak alanı 2', description: 'Açıklama buraya gelecek.' },
      { title: 'Odak alanı 3', description: 'Açıklama buraya gelecek.' },
    ],
    projectsIntro: 'Projeler sayfasının tanıtım metni buraya gelecek.',
  },
  en: {
    intro: 'Short introduction goes here.',
    bio: ['Biography goes here.'],
    focusAreas: [
      { title: 'Focus area 1', description: 'Description goes here.' },
      { title: 'Focus area 2', description: 'Description goes here.' },
      { title: 'Focus area 3', description: 'Description goes here.' },
    ],
    projectsIntro: 'Introduction to the projects page goes here.',
  },
};
