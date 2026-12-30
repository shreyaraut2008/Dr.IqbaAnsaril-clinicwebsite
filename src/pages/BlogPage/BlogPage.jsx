import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import Icon from '../../components/Icon/Icon.jsx';
import { BlogGridSkeleton } from '../../components/Skeleton/Skeleton.jsx';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../../data/blogPosts.js';
import styles from './BlogPage.module.css';

const POSTS_PER_PAGE = 9;

function LeafBranch({ className }) {
  return (
    <svg viewBox="0 0 180 120" className={className} aria-hidden="true" focusable="false">
      <g fill="currentColor">
        <path d="M12 108C40 72 86 38 158 18c-22 38-64 68-126 90Z" opacity="0.55" />
        <path d="M46 74C38 50 42 26 62 12c10 22 6 46-16 62Z" opacity="0.65" />
        <path d="M84 56c18-10 40-10 60-2-18 14-40 16-60 2Z" opacity="0.5" />
        <path d="M58 88c24-2 48 4 68 20-26 6-50 0-68-20Z" opacity="0.45" />
      </g>
      <path
        d="M12 108C52 72 100 42 158 18"
        fill="none"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function BlogPage({ onNavigate, onBook }) {
  const [activeCategory, setActiveCategory] = useState('All Posts');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [isLoading, setIsLoading] = useState(true);
  const searchInputRef = useRef(null);
  const filtersRef = useRef(null);
  const gliderRef = useRef(null);
  const pillRefs = useRef({});

  const filteredPosts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCat = activeCategory === 'All Posts' || post.category === activeCategory;
      const matchesSearch = !q || post.title.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));

  const visiblePosts = useMemo(() => {
    const safePage = Math.min(currentPage, totalPages);
    const start = (safePage - 1) * POSTS_PER_PAGE;
    return filteredPosts.slice(start, start + POSTS_PER_PAGE);
  }, [filteredPosts, currentPage, totalPages]);

  useEffect(() => {
    setCurrentPage(1);
  }, [activeCategory, searchQuery]);

  // Auto-focus when expanding search
  useEffect(() => {
    if (searchOpen) {
      const t = setTimeout(() => searchInputRef.current?.focus(), 180);
      return () => clearTimeout(t);
    }
    return undefined;
  }, [searchOpen]);

  // Smooth GSAP tab pill glide
  useEffect(() => {
    const moveGlider = () => {
      const activeEl = pillRefs.current[activeCategory];
      const glider = gliderRef.current;
      const container = filtersRef.current;
      if (!activeEl || !glider || !container) return;

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const props = {
        x: activeEl.offsetLeft,
        y: activeEl.offsetTop,
        width: activeEl.offsetWidth,
        height: activeEl.offsetHeight,
      };
      if (reduced) {
        gsap.set(glider, props);
      } else {
        gsap.to(glider, { ...props, duration: 0.3, ease: 'power3.out' });
      }
      activeEl.scrollIntoView({ behavior: 'smooth', inline: 'nearest', block: 'nearest' });
    };

    moveGlider();
    window.addEventListener('resize', moveGlider);
    return () => window.removeEventListener('resize', moveGlider);
  }, [activeCategory]);

  // Brief skeleton shimmer when entering blog or switching category/page
  useEffect(() => {
    setIsLoading(true);
    const t = setTimeout(() => setIsLoading(false), 260);
    return () => clearTimeout(t);
  }, [activeCategory, currentPage]);

  const goPage = (p) => {
    const clamped = Math.min(Math.max(1, p), totalPages);
    setCurrentPage(clamped);
    document.getElementById('blog-grid-top')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const openArticle = (slug, e) => {
    if (e) e.preventDefault();
    onNavigate('blog-detail', `#blog/${slug}`);
  };

  return (
    <div className={styles.page}>
      {/* Hero Banner */}
      <section className={styles.hero} aria-labelledby="blog-title">
        <div className={styles.heroMedia} aria-hidden="true" />
        <div className={styles.heroScrim} aria-hidden="true" />

        <div className={`container ${styles.heroInner}`}>
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <a
              href="#home"
              className={styles.crumbLink}
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home', '#home');
              }}
            >
              <Icon name="home" size={14} strokeWidth={1.8} />
              <span>Home</span>
            </a>
            <Icon name="chevronRight" size={13} strokeWidth={2} className={styles.crumbSep} />
            <span aria-current="page" className={styles.crumbCurrent}>
              Blogs &amp; Articles
            </span>
          </nav>

          <h1 id="blog-title" className={styles.heroTitle}>
            Blogs &amp; Articles
          </h1>
          <p className={styles.heroLead}>
            Expert insights, health tips and treatment awareness on various health conditions with German
            Homeopathy.
          </p>
        </div>
      </section>

      {/* Search + Filters + Grid */}
      <section id="blog-grid-top" className={styles.contentSection} aria-label="Blog articles">
        <div className="container">
          <div className={styles.toolbar}>
            <div className={`${styles.searchExpand} ${searchOpen ? styles.searchExpanded : ''}`}>
              <button
                type="button"
                className={styles.searchToggle}
                aria-label={searchOpen ? 'Search articles' : 'Open search'}
                aria-expanded={searchOpen}
                onClick={() => {
                  if (!searchOpen) setSearchOpen(true);
                  else searchInputRef.current?.focus();
                }}
              >
                <Icon name="search" size={18} strokeWidth={2} />
              </button>

              <input
                ref={searchInputRef}
                type="search"
                className={styles.searchInput}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Escape') {
                    setSearchQuery('');
                    setSearchOpen(false);
                  }
                }}
                placeholder="Search articles by title…"
                aria-label="Search articles by title"
                tabIndex={searchOpen ? 0 : -1}
              />

              {searchOpen && (
                <button
                  type="button"
                  className={styles.clearBtn}
                  onClick={() => {
                    setSearchQuery('');
                    setSearchOpen(false);
                  }}
                  aria-label="Close and clear search"
                >
                  <Icon name="close" size={16} strokeWidth={2} />
                </button>
              )}
            </div>

            <p className={styles.resultCount} role="status">
              Showing <strong>{visiblePosts.length}</strong> of <strong>{filteredPosts.length}</strong>{' '}
              {filteredPosts.length === 1 ? 'article' : 'articles'}
            </p>
          </div>

          <div className={styles.filters} ref={filtersRef} role="tablist" aria-label="Filter blog posts by category">
            <span ref={gliderRef} className={styles.pillGlider} aria-hidden="true" />
            {BLOG_CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  ref={(el) => {
                    pillRefs.current[cat] = el;
                  }}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`${styles.pill} ${isActive ? styles.pillActive : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {isLoading ? (
            <BlogGridSkeleton count={Math.min(POSTS_PER_PAGE, Math.max(3, filteredPosts.length || 6))} />
          ) : visiblePosts.length === 0 ? (
            <div className={styles.emptyState}>
              <Icon name="leaf" size={32} className={styles.emptyIcon} />
              <h2>No matching articles found</h2>
              <p>Try a different search keyword or reset your category filter.</p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setActiveCategory('All Posts');
                  setSearchQuery('');
                }}
              >
                Show All Posts
              </button>
            </div>
          ) : (
            <ul className={styles.grid}>
              {visiblePosts.map((post) => (
                <li key={post.id}>
                  <a
                    href={`#blog/${post.slug}`}
                    className={styles.cardLink}
                    onClick={(e) => openArticle(post.slug, e)}
                  >
                    <article className={styles.card}>
                      <div className={styles.thumbWrap}>
                        {post.image ? (
                          <img
                            src={post.image}
                            alt={post.title}
                            loading="lazy"
                            width="400"
                            height="250"
                          />
                        ) : (
                          <div className={styles.noImagePlaceholder}>
                            <Icon name="leaf" size={32} strokeWidth={1.4} />
                            <span>No source image available</span>
                          </div>
                        )}
                        <span className={styles.badge}>{post.category}</span>
                      </div>

                      <div className={styles.cardBody}>
                        <h2 className={styles.cardTitle}>{post.title}</h2>

                        <div className={styles.cardFoot}>
                          <span className={styles.date}>
                            <Icon name="calendar" size={14} strokeWidth={1.7} />
                            <time dateTime={post.publishedAt}>{post.date}</time>
                          </span>

                          <span className={styles.readMore}>
                            Read More
                            <Icon name="arrowRight" size={14} strokeWidth={2} />
                          </span>
                        </div>
                      </div>
                    </article>
                  </a>
                </li>
              ))}
            </ul>
          )}

          {/* Database-style dynamic pagination (9 per page) */}
          {totalPages > 1 && (
            <nav className={styles.pagination} aria-label="Blog pagination">
              <button
                type="button"
                className={styles.pageBtn}
                aria-label="Previous page"
                disabled={currentPage <= 1}
                onClick={() => goPage(currentPage - 1)}
              >
                <span style={{ transform: 'rotate(180deg)', display: 'inline-flex' }}>
                  <Icon name="arrowRight" size={15} strokeWidth={2} />
                </span>
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  aria-current={currentPage === pageNum ? 'page' : undefined}
                  className={`${styles.pageBtn} ${currentPage === pageNum ? styles.pageBtnActive : ''}`}
                  onClick={() => goPage(pageNum)}
                >
                  {pageNum}
                </button>
              ))}

              <button
                type="button"
                className={styles.pageBtn}
                aria-label="Next page"
                disabled={currentPage >= totalPages}
                onClick={() => goPage(currentPage + 1)}
              >
                <Icon name="arrowRight" size={15} strokeWidth={2} />
              </button>
            </nav>
          )}
        </div>
      </section>

      {/* Pre-Footer CTA Banner */}
      <section className={styles.ctaWrap} aria-labelledby="blog-cta-title">
        <div className="container">
          <div className={styles.ctaCard}>
            <div className={styles.ctaLeft} aria-hidden="true">
              <LeafBranch className={styles.ctaLeaf} />
            </div>

            <div className={styles.ctaCopy}>
              <h2 id="blog-cta-title" className={styles.ctaTitle}>
                Have a Health Concern?
              </h2>
              <p className={styles.ctaText}>
                Book a consultation with Dr. Iqbal R. Ansari for personalised homeopathic treatment.
              </p>
            </div>

            <div className={styles.ctaDivider} aria-hidden="true" />

            <button type="button" className={styles.ctaBtn} onClick={() => onBook()}>
              <Icon name="calendar" size={18} />
              <span>Book a Consultation</span>
              <Icon name="arrowRight" size={16} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
