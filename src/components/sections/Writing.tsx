import { motion } from 'framer-motion';
import { articles, MEDIUM_PROFILE_URL } from '../../data';
import { usePortfolio } from '../../context/PortfolioContext';

const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

export function Writing() {
  const { sectionVariants, setActiveProjectId } = usePortfolio();

  return (
    <motion.section
      className="writing-section"
      id="writing"
      variants={sectionVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      <div className="writing-header">
        <div>
          <span className="section-eyebrow" style={{ display: 'block', marginBottom: '8px' }}>
            // 05 &bull; TECHNICAL WRITING
          </span>
          <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '8px' }}>
            Technical Writing &amp; Architecture Notes
          </h2>
          <div className="section-accent-bar" style={{ margin: '6px 0 12px 0' }}></div>
          <p className="section-subtitle" style={{ textAlign: 'left', margin: 0, maxWidth: '620px' }}>
            Write-ups on the design decisions behind my projects, published on Medium.
          </p>
        </div>
        <a href={MEDIUM_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          <i className="fa-brands fa-medium"></i> All articles on Medium
        </a>
      </div>

      <div className="writing-grid">
        {articles.map(article => (
          <article key={article.id} className="article-card">
            <a href={article.url} target="_blank" rel="noopener noreferrer" className="article-thumb" aria-hidden="true" tabIndex={-1}>
              <img
                src={article.thumbnail}
                alt={article.thumbnailAlt}
                loading="lazy"
                onError={e => {
                  const img = e.currentTarget;
                  if (!img.src.endsWith(article.fallbackThumbnail)) img.src = article.fallbackThumbnail;
                }}
              />
            </a>
            <div className="article-body">
              <div className="article-meta mono">
                <span><i className="fa-brands fa-medium"></i> Medium</span>
                <span>{formatDate(article.published)}</span>
                <span>{article.readTime}</span>
              </div>
              <h3 className="article-title">
                <a href={article.url} target="_blank" rel="noopener noreferrer">{article.title}</a>
              </h3>
              <p className="article-summary">{article.summary}</p>
              <ul className="article-tags">
                {article.tags.map(tag => <li key={tag}>{tag}</li>)}
              </ul>
              <div className="article-actions">
                <a href={article.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                  Read on Medium <i className="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
                {article.relatedProjectId && (
                  <button type="button" className="btn btn-secondary" onClick={() => setActiveProjectId(article.relatedProjectId!)}>
                    View the project
                  </button>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </motion.section>
  );
}
