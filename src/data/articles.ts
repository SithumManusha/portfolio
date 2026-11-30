// Technical articles published on Medium (https://medium.com/@sithummanusha).
// Titles, links, dates and tags come from the author's public Medium RSS feed.
// Read times are estimates from article word count (~230 wpm).
// Images are the author's original diagrams, self-hosted in /public so they load
// fast and never depend on Medium's CDN. Thumbnails are 1600px WebP copies;
// `diagramFull` is the original high-resolution PNG.

export interface ArticleItem {
  id: string;
  title: string;
  url: string;
  published: string;      // ISO date
  readTime: string;
  summary: string;
  tags: string[];
  thumbnail: string;     // 1600px WebP of the article's architecture diagram
  diagramFull: string;   // original high-resolution diagram (PNG)
  coverImage?: string;   // article cover banner, if one exists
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
    thumbnail: '/assets/articles/pos-offline-sync-diagram-1600.webp',
    diagramFull: '/article_pos_diagram.png',
    coverImage: '/article_pos_cover.png',
    thumbnailAlt: 'Offline-first retail POS sync architecture: Next.js cashier terminal with IndexedDB queue, network bridge with idempotent batch sync, and NestJS + PostgreSQL cloud backend with conflict resolution',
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
    thumbnail: '/assets/articles/aws-3tier-diagram-1600.webp',
    diagramFull: '/article_aws_3tier_diagram.png',
    thumbnailAlt: 'Production 3-tier AWS architecture: Route 53, CloudFront and S3, a VPC with an Application Load Balancer, multi-AZ backend containers, and RDS PostgreSQL primary and standby',
  },
];
