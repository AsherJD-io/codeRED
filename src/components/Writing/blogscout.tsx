import { useSubstackFeed } from "../../hooks/useSubstackFeed";
import Helmet from "../Utils/SEO/helmet";
import {
  readingMinutesFor,
  SUBSTACK_PUBLICATION_URL,
} from "../../lib/substack";
import "./blogscout.scss";

/* ==========================================================================
   Blogs — the homepage writing section.

   An image-led grid of real Substack articles: a consistent cover ratio, the
   verbatim title, the real excerpt and the publication date, with a centred
   "View all articles" link below. No selector rail, no carousel, no featured
   panel. One column on mobile.
   ========================================================================== */

/**
 * How many articles the grid shows before the "view all" link. The three newest
 * featured posts, newest first — so the slot fills with the most recent of the
 * chosen posts rather than whichever was listed first.
 */
const GRID_COUNT = 3;

export default function BlogScout() {
  const { posts, loading, error, stale } = useSubstackFeed();
  const hasPosts = posts.length > 0;

  if (!hasPosts) {
    return (
      <div className="blogs blogs--empty reveal">
        {loading && <p className="blogs__status">Loading posts&hellip;</p>}
        {error && (
          <p className="blogs__status">Could not load posts: {error}</p>
        )}
        {stale && (
          <p className="blogs__status blogs__status--stale">
            Last known posts shown while Substack is unreachable.
          </p>
        )}
        <p className="blogs__status">
          Writing is published on{" "}
          <a
            href={SUBSTACK_PUBLICATION_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Substack
          </a>
          .
        </p>
      </div>
    );
  }

  const shown = posts.slice(0, GRID_COUNT);

  return (
    <section className="blogs" aria-labelledby="blogs-heading">
      <Helmet
        title="Blogs"
        name="Delebayo Asher Blogs"
        content="Latest writing by Delebayo Asher on data engineering, systems and building in the open."
      />

      <div className="blogs__grid">
        {shown.map((post, index) => (
          <article
            className={`blogs__card reveal reveal--stagger-${index % 3}`}
            key={post.id}
          >
            <a
              className="blogs__media"
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={post.title}
            >
              {post.image ? (
                <img
                  src={post.image}
                  alt=""
                  loading="lazy"
                  width={1200}
                  height={675}
                />
              ) : (
                <span className="blogs__media-fallback" aria-hidden="true">
                  23
                </span>
              )}
            </a>

            <div className="blogs__body">
              <p className="blogs__meta">
                {readingMinutesFor(post) ? (
                  <span className="blogs__readtime">
                    <i className="far fa-clock" aria-hidden="true" />
                    {readingMinutesFor(post)} min read
                  </span>
                ) : null}
                {post.featured && (
                  <span className="blogs__badge">Featured</span>
                )}
              </p>

              <h3 className="blogs__title">
                <a href={post.url} target="_blank" rel="noopener noreferrer">
                  {post.title}
                </a>
              </h3>

              {post.excerpt && <p className="blogs__excerpt">{post.excerpt}</p>}
            </div>
          </article>
        ))}
      </div>

      <div className="blogs__all reveal">
        <a
          className="blogs__all-link"
          href={SUBSTACK_PUBLICATION_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          View all articles
          <i className="fas fa-arrow-right" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
