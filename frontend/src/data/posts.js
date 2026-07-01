export const POSTS = [
  {
    slug: 'modern-living-room-ideas',
    title: '10 Modern Living Room Ideas That Still Feel Warm',
    excerpt: 'Modern doesn\u2019t have to mean cold. Here\u2019s how to keep clean lines without losing comfort.',
    cover: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900',
    tag: 'Modern',
    readTime: '5 min read',
  },
  {
    slug: 'small-bedroom-scandinavian',
    title: 'Making a Small Bedroom Feel Bigger, Scandinavian-Style',
    excerpt: 'Light woods, soft textiles, and a few smart layout tricks go a long way in tight spaces.',
    cover: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=900',
    tag: 'Scandinavian',
    readTime: '4 min read',
  },
  {
    slug: 'boho-on-a-budget',
    title: 'Boho Decor on a Budget: What\u2019s Actually Worth Buying',
    excerpt: 'Not every boho piece needs to be a vintage find. Here\u2019s where to spend and where to save.',
    cover: 'https://images.unsplash.com/photo-1522444195799-478538b28823?w=900',
    tag: 'Boho',
    readTime: '6 min read',
  },
  {
    slug: 'staging-with-ai',
    title: 'How Agents Are Using AI to Stage Listings Faster',
    excerpt: 'Virtual staging used to take days. Here\u2019s how that timeline collapsed to minutes.',
    cover: 'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=900',
    tag: 'Real Estate',
    readTime: '5 min read',
  },
  {
    slug: 'industrial-without-cold',
    title: 'Industrial Style Without the Cold, Empty Feeling',
    excerpt: 'Exposed brick and steel can still feel inviting \u2014 if you balance them right.',
    cover: 'https://images.unsplash.com/photo-1505873242700-f289a29e1e0f?w=900',
    tag: 'Industrial',
    readTime: '4 min read',
  },
  {
    slug: 'choosing-a-palette',
    title: 'How to Choose a Color Palette You Won\u2019t Regret',
    excerpt: 'A simple framework for picking colors that still feel right two years from now.',
    cover: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=900',
    tag: 'Guide',
    readTime: '7 min read',
  },
];

export function getPostBySlug(slug) {
  return POSTS.find((p) => p.slug === slug);
}
