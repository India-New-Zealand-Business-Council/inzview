import { ART, LINKS } from '@/components/inzbc/content';
import Footer from '@/components/inzbc/Footer';
import { ScrollProgress, StickyHeader } from '@/components/inzbc/motion';
import { NewsArticleContent, NewsEditorialFigure } from '@/components/inzbc/News';
import type { NewsPost } from '@/components/inzbc/news';
import { NAV } from '@/components/inzbc/pages';
import { Image } from '@/components/ui/image';
import { Link } from 'react-router-dom';

const FOCUS =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum';

/** A shareable destination for articles supplied with their own URL and SEO settings. */
export default function NewsArticlePage({ post }: { post: NewsPost }) {
  const editorial = post.editorial;
  const isAnnualAddress = post.slug === 'inzbc-annual-address-2026-nz-india-fta';
  return (
    <div className="min-h-screen bg-white font-paragraph text-foreground">
      <ScrollProgress />
      <StickyHeader logo={ART.logo} links={NAV} cta={{ label: 'Join INZBC', href: LINKS.join }} />
      <main className="px-6 pb-24 pt-32 sm:pt-40">
        <article className="mx-auto max-w-4xl" aria-labelledby="article-title">
          <nav aria-label="Article navigation" className="mb-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-plum">
            <Link to="/fta" className={`inline-flex min-h-11 items-center underline underline-offset-4 ${FOCUS}`}>
              FTA Centre
            </Link>
            <Link to="/news" className={`inline-flex min-h-11 items-center underline underline-offset-4 ${FOCUS}`}>
              All news
            </Link>
          </nav>
          <header>
            {editorial && !isAnnualAddress && <p className="text-sm font-medium text-plum">{editorial.section}</p>}
            {!editorial?.draft && !isAnnualAddress && <time dateTime={post.sortKey} className="text-sm font-medium text-plum">{post.date}</time>}
            <h1 id="article-title" className="mt-3 font-heading text-3xl font-semibold leading-tight tracking-tight text-ink sm:text-5xl">
              {post.title}
            </h1>
            {editorial ? (
              <>
                <p className="mt-5 max-w-3xl text-xl leading-relaxed">{editorial.standfirst}</p>
                <p className="mt-4 text-sm font-medium text-plum">{editorial.author}{isAnnualAddress || post.slug === 'university-of-waikato-hyderabad-campus' ? <> · <time dateTime={post.sortKey}>{post.date}</time></> : !editorial.draft && <> · <time dateTime={post.sortKey}>{post.date}</time></>}</p>
                <NewsEditorialFigure photo={editorial.lead} lead />
              </>
            ) : post.cover ? (
              <Image
                src={post.cover.startsWith('http') ? post.cover : `/blog/${post.cover}`}
                alt={post.alt}
                loading="eager"
                fetchPriority="high"
                className="mt-8 h-auto w-full rounded-2xl"
                style={{ objectFit: post.coverFit }}
              />
            ) : null}
          </header>
          <div className="mx-auto mt-10 max-w-3xl space-y-5 leading-relaxed [&_a]:break-words [&_h2]:pt-6 [&_h2]:text-2xl">
            <NewsArticleContent post={post} heading="h2" />
            {editorial && (
              <aside className="mt-10 border-t border-foreground/15 pt-5">
                <h2 className="font-heading text-xl text-ink">Related INZBC resources</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5">
                  {editorial.related.map(({ href, label }) => <li key={href}><a href={href} className={`text-plum underline underline-offset-4 ${FOCUS}`}>{label}</a></li>)}
                </ul>
              </aside>
            )}
          </div>
        </article>
      </main>
      <Footer />
    </div>
  );
}
