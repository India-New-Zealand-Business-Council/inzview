import { Image } from '@/components/ui/image';
import { X } from 'lucide-react';
import { useRef, useState } from 'react';
import { Dialog } from './Dialog';
import type { NewsEditorialPhoto, NewsPost } from './news';

const FOCUS =
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-lime';

/** Shared open/close state for whichever card was last activated - one instance per page,
    each rendering its own NewsArticleDialog. */
export function useNewsDialog() {
  const [active, setActive] = useState<{ post: NewsPost; trigger: HTMLElement } | null>(null);
  return {
    active,
    open: (post: NewsPost, trigger: HTMLElement) => setActive({ post, trigger }),
    close: () => setActive(null),
  };
}

/** Turns the data file's `[label](url)` markers into real links without a markdown library
    or dangerouslySetInnerHTML. Source links open in a new tab; mailto: stays in the current
    one like every other mailto: link on this site. */
export function renderInline(text: string): React.ReactNode {
  const pattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  const nodes: React.ReactNode[] = [];
  let last = 0;
  let match: RegExpExecArray | null;
  let i = 0;
  while ((match = pattern.exec(text))) {
    if (match.index > last) nodes.push(text.slice(last, match.index));
    const [, label, href] = match;
    const isMailto = href.startsWith('mailto:');
    nodes.push(
      <a
        key={i++}
        href={href}
        {...(isMailto ? {} : { target: '_blank', rel: 'noopener noreferrer' })}
        className="underline decoration-1 underline-offset-2 hover:text-plum"
      >
        {label}
      </a>
    );
    last = match.index + match[0].length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

function editorialRendition(photo: NewsEditorialPhoto, width: number) {
  const height = Math.round(width * photo.height / photo.width);
  const filename = photo.src.endsWith('.jpeg') ? 'support.jpeg' : 'lead.jpg';
  return `${photo.src}/v1/fit/w_${width},h_${height},q_85/${filename}`;
}

export function NewsEditorialFigure({ photo, lead = false }: { photo: NewsEditorialPhoto; lead?: boolean }) {
  return (
    <figure className={lead ? 'mt-8' : 'my-8'}>
      <Image src={editorialRendition(photo, 960)} srcSet={lead ? undefined : [480, 960, 1440].map(width => `${editorialRendition(photo, width)} ${width}w`).join(', ')} sizes={lead ? undefined : '(max-width: 48rem) calc(100vw - 3rem), 48rem'} width={photo.width} height={photo.height} alt={photo.alt} loading={lead ? 'eager' : 'lazy'} fetchPriority={lead ? 'high' : 'auto'} decoding={lead ? 'sync' : 'async'} className="h-auto w-full rounded-2xl" />
      <figcaption className="mt-3 text-sm leading-relaxed text-foreground/75">{photo.caption}</figcaption>
    </figure>
  );
}

/** The same supplied article copy in the news dialog and its dedicated page. */
export function NewsArticleContent({
  post,
  heading = 'h3',
}: {
  post: NewsPost;
  heading?: 'h2' | 'h3';
}) {
  const Heading = heading;
  return (
    <>
      {post.body.map((block, i) => {
        if (block.type === 'h') {
          return (
            <Heading key={i} className="pt-1 font-heading text-lg text-ink">
              {renderInline(block.text)}
            </Heading>
          );
        }
        if (block.type === 'ul') {
          return (
            <ul key={i} className="list-disc space-y-1.5 pl-5">
              {block.items.map((item, j) => (
                <li key={j}>{renderInline(item)}</li>
              ))}
            </ul>
          );
        }
        if (i === 5 && post.editorial) {
          return <div key={i}><p>{renderInline(block.text)}</p><NewsEditorialFigure photo={post.editorial.support} /></div>;
        }
        return <p key={i}>{renderInline(block.text)}</p>;
      })}
    </>
  );
}

/** The full-article pop-up, shared by the Home "Latest news" cards and the News page's cards.
    Accessibility behaviour (focus trap, Esc/backdrop close, focus-return, scroll lock, AA
    contrast, 320px width, reduced motion) all comes from the shared Dialog component. */
export function NewsArticleDialog({
  post,
  triggerEl,
  onClose,
}: {
  post: NewsPost | null;
  triggerEl: HTMLElement | null;
  onClose: () => void;
}) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const isOpen = post !== null;
  const titleId = post ? `news-dialog-title-${post.slug}` : undefined;

  if (!post) return null;

  return (
    <Dialog
      open={isOpen}
      onClose={onClose}
      triggerEl={triggerEl}
      titleId={titleId}
      initialFocusRef={closeButtonRef}
      widthClassName="w-[min(40rem,calc(100vw-2rem))]"
    >
      {post.cover ? (
        <Image src={post.cover.startsWith('http') ? post.cover : `/blog/${post.cover}`} alt={post.alt} loading="lazy" className="aspect-square w-full" style={{ objectFit: post.coverFit || 'cover' }} />
      ) : null}
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-plum">{post.date}</p>
            <h2 id={titleId} className="mt-1 font-heading text-2xl text-ink">
              {post.title}
            </h2>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={`inline-flex h-11 w-11 flex-none items-center justify-center rounded-full text-ink hover:bg-mist ${FOCUS}`}
          >
            <X aria-hidden="true" size={20} />
          </button>
        </div>
        <div className="mt-5 space-y-4 text-foreground">
          <NewsArticleContent post={post} />
        </div>
        {post.path ? (
          <a href={post.path} className={`mt-6 inline-flex min-h-11 items-center font-medium text-plum underline underline-offset-4 ${FOCUS}`}>
            Open article page
          </a>
        ) : null}
      </div>
    </Dialog>
  );
}
