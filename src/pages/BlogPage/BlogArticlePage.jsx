import { useEffect } from 'react';
import Icon from '../../components/Icon/Icon.jsx';
import { BLOG_POSTS } from '../../data/blogPosts.js';
import styles from './BlogArticlePage.module.css';

export default function BlogArticlePage({ slug, onNavigate, onBook }) {
  const index = BLOG_POSTS.findIndex((p) => p.slug === slug);
  const post = index >= 0 ? BLOG_POSTS[index] : null;
  const prevPost = index > 0 ? BLOG_POSTS[index - 1] : null;
  const nextPost = index >= 0 && index < BLOG_POSTS.length - 1 ? BLOG_POSTS[index + 1] : null;

  // Dynamic SEO metadata + BlogPosting JSON-LD
  useEffect(() => {
    if (!post) return undefined;
    document.title = post.seoTitle;

    let metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';
    if (metaDesc) metaDesc.setAttribute('content', post.seoDescription);

    let canonical = document.querySelector('link[rel="canonical"]');
    const createdCanonical = !canonical;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${window.location.origin}/blog/${post.slug}`);

    const ld = document.createElement('script');
    ld.type = 'application/ld+json';
    ld.id = 'blog-posting-jsonld';
    ld.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      datePublished: post.publishedAt,
      description: post.seoDescription,
      image: post.image ? `${window.location.origin}${post.image}` : undefined,
      author: {
        '@type': 'Organization',
        name: "Dr. Iqbal R. Ansari's German Homeopathy Clinic",
      },
      mainEntityOfPage: `${window.location.origin}/blog/${post.slug}`,
      isBasedOn: post.originalUrl,
    });
    document.head.appendChild(ld);

    return () => {
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
      if (createdCanonical && canonical) canonical.remove();
      document.getElementById('blog-posting-jsonld')?.remove();
    };
  }, [post]);

  if (!post) {
    return (
      <section className={`container ${styles.notFound}`}>
        <h1>Article Not Found</h1>
        <p>The article you are looking for could not be found.</p>
        <button
          type="button"
          className="btn btn-primary"
          onClick={() => onNavigate('blog', '#blog')}
        >
          Back to All Articles
        </button>
      </section>
    );
  }

  return (
    <div className={styles.page}>
      <article className={`container ${styles.article}`}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('home', '#home');
            }}
          >
            <Icon name="home" size={14} strokeWidth={1.8} />
            <span>Home</span>
          </a>
          <Icon name="chevronRight" size={13} strokeWidth={2} className={styles.sep} />
          <a
            href="#blog"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('blog', '#blog');
            }}
          >
            Blog
          </a>
          <Icon name="chevronRight" size={13} strokeWidth={2} className={styles.sep} />
          <span aria-current="page" className={styles.current}>
            {post.category}
          </span>
        </nav>

        <header className={styles.header}>
          <span className={styles.category}>{post.category}</span>
          <h1 className={styles.title}>{post.title}</h1>
          <div className={styles.meta}>
            <span className={styles.metaItem}>
              <Icon name="calendar" size={15} />
              <time dateTime={post.publishedAt}>{post.date}</time>
            </span>
            <span className={styles.metaDot} aria-hidden="true">•</span>
            <span>{post.readTime}</span>
            {post.originalUrl && (
              <>
                <span className={styles.metaDot} aria-hidden="true">•</span>
                <a
                  href={post.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.sourceLink}
                >
                  Original post <Icon name="externalLink" size={12} strokeWidth={2} />
                </a>
              </>
            )}
          </div>
        </header>

        {post.image && (
          <figure className={styles.figure}>
            <img src={post.image} alt={post.title} />
          </figure>
        )}

        <div className={styles.body}>
          {post.contentBlocks.map((block, i) => {
            if (block.tag === 'h2') return <h2 key={i}>{block.text}</h2>;
            if (block.tag === 'h3') return <h3 key={i}>{block.text}</h3>;
            if (block.tag === 'li') {
              return (
                <ul key={i} className={styles.list}>
                  <li>{block.text}</li>
                </ul>
              );
            }
            return <p key={i}>{block.text}</p>;
          })}

          {post.flags?.includes('short_or_title_only_content') && (
            <p className={styles.reviewNotice}>
              This migrated post originally appeared primarily as a featured image or short clinic update on
              the clinic&rsquo;s Grexa page.
            </p>
          )}
        </div>

        {/* Consultation CTA */}
        <aside className={styles.ctaBox}>
          <div>
            <h2>Need Personalised Homeopathic Guidance?</h2>
            <p>
              Speak with Dr. Iqbal R. Ansari for a thorough, individualised consultation tailored to your
              health concern.
            </p>
          </div>
          <button type="button" className="btn btn-primary" onClick={() => onBook(post.category)}>
            <Icon name="calendar" />
            Book a Consultation
          </button>
        </aside>

        {/* Previous / Next navigation */}
        <nav className={styles.postNav} aria-label="Article navigation">
          {prevPost ? (
            <a
              href={`#blog/${prevPost.slug}`}
              className={styles.navCard}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('blog-detail', `#blog/${prevPost.slug}`);
              }}
            >
              <span className={styles.navLabel}>← Previous Article</span>
              <strong>{prevPost.title}</strong>
            </a>
          ) : (
            <span />
          )}

          {nextPost && (
            <a
              href={`#blog/${nextPost.slug}`}
              className={`${styles.navCard} ${styles.navNext}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('blog-detail', `#blog/${nextPost.slug}`);
              }}
            >
              <span className={styles.navLabel}>Next Article →</span>
              <strong>{nextPost.title}</strong>
            </a>
          )}
        </nav>

        <div className={styles.backWrap}>
          <a
            href="#blog"
            className="link-arrow"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('blog', '#blog');
            }}
          >
            ← Back to all articles
          </a>
        </div>
      </article>
    </div>
  );
}
