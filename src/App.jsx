import { useMemo, useState } from 'react';
import { categories, posts, siteData } from './data/posts';

function App() {
  const [theme, setTheme] = useState('light');
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPostId, setSelectedPostId] = useState(null);

  const selectedPost = posts.find((post) => post.id === selectedPostId) ?? null;

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const categoryMatch = activeCategory === 'All' || post.category === activeCategory;
      const searchMatch = `${post.title} ${post.excerpt} ${post.category}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [activeCategory, searchTerm]);

  const countsByCategory = useMemo(() => {
    return posts.reduce((acc, post) => {
      acc[post.category] = (acc[post.category] ?? 0) + 1;
      return acc;
    }, {});
  }, []);

  const today = new Date().toLocaleDateString('en-GB', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  const tickerItems = [
    'The Exhaustion is the Point — new essay',
    'Re:Zero review now up',
    'German B2→C1 in progress',
    'The Second Sex · 63%',
    'On learning a new language at twenty',
    'Feminism · Socialism · Capitalism · Light Novels'
  ];

  return (
    <div className={`app ${theme}`}>
      <div className="topbar">
        <div className="wrap topbar-inner">
          <div className="topbar-left">
            <span className="topbar-tag">{siteData.topbar.featuredLabel}</span>
            {siteData.topbar.items.map((item) => (
              <span className="topbar-item" key={item.label}>
                <strong>{item.label}</strong> · {item.value}
              </span>
            ))}
          </div>

          <button
            className="theme-btn"
            onClick={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
          >
            {theme === 'light' ? '● Dark mode' : '○ Light mode'}
          </button>
        </div>
      </div>

      <header className="masthead">
        <div className="wrap">
          <div className="mast-top">
            <div className="mast-meta">
              Essays · Novel Reviews
              <br />
              Personal Writing
              <br />
              <strong>{siteData.established}</strong>
            </div>

            <div className="mast-title-wrap">
              <button className="mast-title" onClick={() => { setSelectedPostId(null); setActiveCategory('All'); }}>
                {siteData.siteName.split(' ')[0]} <em>{siteData.siteAccent}</em>
              </button>
              <span className="mast-sub">{siteData.subtitle}</span>
            </div>

            <div className="mast-right">{today}</div>
          </div>

          <div className="ticker-wrap">
            <div className="ticker-inner">
              {[...tickerItems, ...tickerItems].map((item, index) => (
                <span className="ticker-item" key={`${item}-${index}`}>
                  <b>Latest</b>
                  <span className="dot">◆</span>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <nav className="nav-strip">
            {categories.map((category) => {
              const value = category === 'All' ? 'All' : category;
              return (
                <button
                  key={category}
                  className={activeCategory === value ? 'active' : ''}
                  onClick={() => {
                    setSelectedPostId(null);
                    setSearchTerm('');
                    setActiveCategory(value);
                  }}
                >
                  {category === 'All' ? 'All Posts' : category}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <div className="wrap">
        <div className="page-body">
          <main>
            {!selectedPost && (
              <>
                <section className="hero">
                  <div className="hero-left">
                    <div className="hero-kicker">{siteData.hero.kicker}</div>
                    <h1 className="hero-hed">The Exhaustion is the <em>Point.</em></h1>
                    <p className="hero-dek">{siteData.hero.dek}</p>
                    <div className="hero-byline">
                      <strong>{siteData.siteName}</strong> · 14 March 2025 · 8 min read ·{' '}
                      <button className="inline-link" onClick={() => setSelectedPostId(siteData.hero.postId)}>
                        Read full essay →
                      </button>
                    </div>
                  </div>

                  <div className="hero-divider" />

                  <div className="hero-right">
                    <div className="about-label">{siteData.about.label}</div>
                    <div className="about-hed">{siteData.about.heading}</div>
                    <p className="about-body">{siteData.about.body}</p>
                    <div className="about-tags">
                      {siteData.about.tags.map((tag) => (
                        <span className="atag" key={tag}>{tag}</span>
                      ))}
                    </div>
                  </div>
                </section>

                <div className="toolbar">
                  <div className="search-box">
                    <span className="search-ico">⌕</span>
                    <input
                      type="text"
                      placeholder="Search posts…"
                      value={searchTerm}
                      onChange={(event) => setSearchTerm(event.target.value)}
                    />
                  </div>

                  <div className="filters">
                    {categories.map((category) => {
                      const value = category === 'All' ? 'All' : category;
                      return (
                        <button
                          key={category}
                          className={`fbtn ${activeCategory === value ? 'active' : ''}`}
                          onClick={() => setActiveCategory(value)}
                        >
                          {category === 'Novel Reviews' ? 'Reviews' : category}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="sec-label">{activeCategory === 'All' ? 'Latest Posts' : activeCategory}</div>

                <div className="post-list">
                  {filteredPosts.length > 0 ? (
                    filteredPosts.map((post) => (
                      <article className="post-card" key={post.id} onClick={() => setSelectedPostId(post.id)}>
                        <div className="post-card-inner">
                          <div className="p-meta">
                            <span className="p-tag">{post.typeLabel}</span>
                            <span className="p-sep">/</span>
                            <span className="p-date">{post.dateShort}</span>
                            <span className="p-sep">/</span>
                            <span className="p-rt">{post.readTime}</span>
                          </div>
                          <h2 className="p-title">{post.title}</h2>
                          <p className="p-excerpt">{post.excerpt}</p>
                          <div className="p-cta">Read {post.typeLabel.toLowerCase()}</div>
                        </div>
                        <div className="post-accent-bar" />
                      </article>
                    ))
                  ) : (
                    <p className="no-results-visible">— nothing found —</p>
                  )}
                </div>
              </>
            )}

            {selectedPost && (
              <article className="post-full on">
                <button className="back-btn" onClick={() => setSelectedPostId(null)}>
                  ← Back to posts
                </button>
                <div className="fp-kicker">{selectedPost.category}</div>
                <h1 className="fp-title">{selectedPost.title}</h1>
                <div className="fp-meta">
                  <span>{selectedPost.dateLong}</span>
                  <span className="sep">·</span>
                  <span>{selectedPost.readTime}</span>
                </div>
                <div className="post-body">
                  {selectedPost.body.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                  ))}
                </div>
              </article>
            )}
          </main>

          <aside className="sidebar">
            <div className="sb-sec">
              <div className="sb-label">Reading</div>
              <div className="sb-book-title">{siteData.sidebar.reading.title}</div>
              <div className="sb-author">{siteData.sidebar.reading.author}</div>
              <div className="pg-row">
                <span>Progress</span>
                <span>{siteData.sidebar.reading.progress}%</span>
              </div>
              <div className="pg-track">
                <div className="pg-fill" style={{ width: `${siteData.sidebar.reading.progress}%` }} />
              </div>
            </div>

            <div className="sb-sec">
              <div className="sb-label">Learning</div>
              <div className="learn-row">
                <span className="learn-flag">{siteData.sidebar.learning.flag}</span>
                <div>
                  <div className="learn-name">{siteData.sidebar.learning.name}</div>
                  <div className="learn-level">{siteData.sidebar.learning.level}</div>
                </div>
              </div>
            </div>

            <div className="sb-sec">
              <div className="sb-label">Browse</div>
              {categories.filter((category) => category !== 'All').map((category) => (
                <button
                  className="sb-cat"
                  key={category}
                  onClick={() => {
                    setSelectedPostId(null);
                    setActiveCategory(category);
                  }}
                >
                  <span className="sb-cat-name">{category}</span>
                  <span className="sb-cat-n">{countsByCategory[category] ?? 0}</span>
                </button>
              ))}
            </div>

            <div className="sb-sec">
              <div className="sb-label">On the wall</div>
              <div className="sb-q">“{siteData.sidebar.quote.text}”</div>
              <div className="sb-by">— {siteData.sidebar.quote.by}</div>
            </div>
          </aside>
        </div>
      </div>

      <footer>
        <div className="wrap ft">
          <div className="ft-name">
            {siteData.siteName.split(' ')[0]} <em>{siteData.siteAccent}</em>
          </div>
          <div className="ft-copy">memory · knowledge · a point of view.</div>
          <div className="ft-copy">© 2025</div>
        </div>
      </footer>
    </div>
  );
}

export default App;
