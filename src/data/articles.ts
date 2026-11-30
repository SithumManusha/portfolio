// Technical articles published on Medium (https://medium.com/@sithummanusha).
// Titles, links, dates and tags come from the author's public Medium RSS feed.
// Read times are estimates from article word count (~230 wpm).

export interface ArticleItem {
  id: string;
  title: string;
  url: string;
  published: string;      // ISO date
  readTime: string;
  summary: string;
  tags: string[];
  thumbnail: string;          // cover image from the Medium post
  fallbackThumbnail: string;  // local image used if Medium's CDN is unreachable
  thumbnailAlt: string;
  relatedProjectId?: string;
}

export const MEDIUM_PROFILE_URL = 'https://medium.com/@sithummanusha';

export const articles: ArticleItem[] = [
  {
    id: 'offline-first-pos',
    title: 'Zero Downtime at Checkout: Offline-First with Next.js, IndexedDB & PostgreSQL',
    url: 'https://medium.com/@sithummanusha/zero-downtime-at-checkout-offline-first-with-next-js-indexeddb-postgresql-5c2c75225a66',
    published: '2026-10-10',
    readTime: '4 min read',
    summary: 'How an offline-first POS checkout keeps selling through network drops: sales are written to IndexedDB first, then reconciled to PostgreSQL on reconnect using client-generated UUID idempotency keys, a UNIQUE constraint and atomic stock decrements.',
    tags: ['Offline-First', 'IndexedDB', 'Next.js', 'PostgreSQL', 'Architecture'],
    thumbnail: 'https://cdn-images-1.medium.com/max/1024/1*KpQazVBC2l-dgVM-cGcm7w.png',
    fallbackThumbnail: '/ryzera_real_showcase.png?v=3d',
    thumbnailAlt: 'Super POS offline-first retail system',
    relatedProjectId: 'ryzera',
  },
  {
    id: 'cloud-architecture-lessons',
    title: 'Beyond “It Works on My Machine”: 3 Things Cloud Architecture Taught Me About Writing Real Code',
    url: 'https://medium.com/@sithummanusha/beyond-it-works-on-my-machine-3-things-cloud-architecture-taught-me-about-writing-real-code-ccf86fbf0822',
    published: '2026-10-10',
    readTime: '3 min read',
    summary: 'Three lessons from designing an AWS 3-tier architecture: write stateless services (JWT, S3 presigned uploads), assume the network will drop (timeouts and exponential backoff), and respect database connection limits (pooling, no N+1 queries).',
    tags: ['AWS', 'Cloud', '3-Tier Architecture', 'DevOps'],
    thumbnail: 'https://cdn-images-1.medium.com/max/1024/1*UZvDrcnzO-Mp7DWQ0GIc2A.png',
    fallbackThumbnail: '/assets/images/aws_diagram.png',
    thumbnailAlt: 'AWS 3-tier cloud architecture diagram',
  },
];
