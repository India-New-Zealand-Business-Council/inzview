import { NEWS_POSTS } from '@/components/inzbc/news';
import NewsArticlePage from './NewsArticlePage';
import { Image } from '@/components/ui/image';

const post = NEWS_POSTS.find(p => p.slug === 'new-zealand-food-exports-india-nzte-research');

export default function NewZealandFoodExportsPage() {
  if (!post) return null;
  return (
    <>
      <link rel="canonical" href="https://www.inzbc.org/news/new-zealand-food-exports-india-nzte-research" />
      <meta name="description" content={post.seo?.description} />
      <meta property="og:title" content={`${post.seo?.title} | INZBC`} />
      <meta property="og:description" content={post.seo?.description} />
      <meta property="og:image" content={post.cover?.startsWith('http') ? post.cover : `/blog/${post.cover}`} />
      <meta property="og:type" content="article" />
      <meta property="og:locale" content="en_NZ" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={`${post.seo?.title} | INZBC`} />
      <meta name="twitter:description" content={post.seo?.description} />
      <meta name="twitter:image" content={post.cover?.startsWith('http') ? post.cover : `/blog/${post.cover}`} />
      <picture>
        <source media="(max-width: 768px)" srcSet={post.cover?.startsWith('http') ? post.cover : `/blog/${post.cover}`} />
        <Image src={post.cover?.startsWith('http') ? post.cover : `/blog/${post.cover}`} alt={post.alt} />
      </picture>
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          "headline": post.seo?.title,
          "description": post.seo?.description,
          "image": post.cover?.startsWith('http') ? post.cover : `/blog/${post.cover}`,
          "datePublished": post.sortKey,
          "author": {
            "@type": "Organization",
            "name": "INZBC"
          }
        })}
      </script>
      <NewsArticlePage post={post} />
    </>
  );
}
